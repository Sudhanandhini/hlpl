<?php
// Website form handler: emails every enquiry / job application / technical question to HLPL
// through Gmail SMTP. Settings (Gmail address, app password, recipient) live in a .env file,
// never in this script. See public/api/.env.example.
//
// The forms post multipart/form-data here with a "form" field: enquiry | career | question.
// Replies are JSON: { "ok": true } or { "ok": false, "error": "message for the visitor" }.

declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

function reply(int $code, array $data): void
{
    http_response_code($code);
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    reply(405, ['ok' => false, 'error' => 'Method not allowed']);
}

// ---------- settings from .env ----------
// Looked for next to this script first, then in the folders above it, so the file can be moved
// above public_html on the server (safest) without changing any code.
function load_env(): array
{
    $dir = __DIR__;
    for ($i = 0; $i < 4; $i++) {
        $file = $dir . DIRECTORY_SEPARATOR . '.env';
        if (is_readable($file)) {
            $env = [];
            foreach (file($file, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) as $line) {
                $line = trim($line);
                if ($line === '' || $line[0] === '#' || strpos($line, '=') === false) continue;
                [$k, $v] = array_map('trim', explode('=', $line, 2));
                $env[$k] = trim($v, "\"'");
            }
            return $env;
        }
        $dir = dirname($dir);
    }
    return [];
}

$env = load_env();
$cfg = [
    'host' => $env['SMTP_HOST'] ?? 'smtp.gmail.com',
    'port' => (int) ($env['SMTP_PORT'] ?? 465),
    'user' => $env['SMTP_USER'] ?? '',
    'pass' => str_replace(' ', '', $env['SMTP_PASS'] ?? ''), // Gmail shows app passwords in groups of 4
    'from' => $env['MAIL_FROM'] ?? ($env['SMTP_USER'] ?? ''),
    'fromName' => $env['MAIL_FROM_NAME'] ?? 'HLPL Website',
    'to' => $env['MAIL_TO'] ?? '',
];
if ($cfg['user'] === '' || $cfg['pass'] === '' || $cfg['to'] === '') {
    error_log('send-mail.php: .env missing or incomplete');
    reply(500, ['ok' => false, 'error' => 'The form is not set up yet. Please email or call us instead.']);
}

// ---------- basic abuse protection ----------
// same-site posts only
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '' && parse_url($origin, PHP_URL_HOST) !== parse_url('http://' . ($_SERVER['HTTP_HOST'] ?? ''), PHP_URL_HOST)) {
    reply(403, ['ok' => false, 'error' => 'Forbidden']);
}
// honeypot: hidden field real visitors never fill
if (trim((string) ($_POST['website'] ?? '')) !== '') {
    reply(200, ['ok' => true]);
}
// at most 5 submissions per IP in 10 minutes
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$rlFile = sys_get_temp_dir() . DIRECTORY_SEPARATOR . 'hlpl_mail_' . md5($ip);
$now = time();
$hits = array_filter(
    is_readable($rlFile) ? (array) json_decode((string) file_get_contents($rlFile), true) : [],
    fn($t) => is_int($t) && $t > $now - 600
);
if (count($hits) >= 5) {
    reply(429, ['ok' => false, 'error' => 'Too many submissions. Please try again in a few minutes.']);
}

// ---------- the three forms ----------
$rx = [
    'name' => "/^[A-Za-z][A-Za-z\\s.'-]*[A-Za-z.]$/",
    'mobile' => '/^[6-9]\d{9}$/',
    'email' => '/^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/',
];
// field => [label, rule]; rule: regex key, 'text' (2+ chars) or 'long' (10+ chars)
$forms = [
    'enquiry' => [
        'title' => 'Website enquiry',
        'subject' => fn($d) => "Website enquiry: {$d['requirement']}, {$d['business']} ({$d['name']})",
        'fields' => [
            'name' => ['Name', 'name'],
            'organisation' => ['Organisation', 'text'],
            'mobile' => ['Mobile', 'mobile'],
            'email' => ['Email', 'email'],
            'location' => ['Location', 'text'],
            'business' => ['Business area', 'text'],
            'requirement' => ['Enquiry type', 'text'],
            'message' => ['Requirement', 'long'],
        ],
        'file' => null,
    ],
    'career' => [
        'title' => 'Job application',
        'subject' => fn($d) => "Job application: {$d['role']} ({$d['name']})",
        'fields' => [
            'name' => ['Full name', 'name'],
            'mobile' => ['Mobile', 'mobile'],
            'email' => ['Email', 'email'],
            'location' => ['Current location', 'text'],
            'role' => ['Applying for', 'text'],
            'experience' => ['Experience', 'text'],
            'qualification' => ['Highest qualification', 'text'],
            'message' => ['About the applicant', 'long'],
        ],
        'file' => ['field' => 'cv', 'label' => 'CV', 'required' => true, 'ext' => ['pdf', 'doc', 'docx']],
    ],
    'question' => [
        'title' => 'Technical question',
        'subject' => fn($d) => "Technical question: {$d['vertical']} ({$d['name']})",
        'fields' => [
            'name' => ['Name', 'name'],
            'organisation' => ['Organisation', 'text'],
            'designation' => ['Designation', 'text'],
            'mobile' => ['Mobile', 'mobile'],
            'email' => ['Email', 'email'],
            'state' => ['State', 'text'],
            'district' => ['District', 'text'],
            'vertical' => ['Business vertical', 'text'],
            'question' => ['Technical question', 'long'],
        ],
        'file' => ['field' => 'file', 'label' => 'Attachment', 'required' => false,
                   'ext' => ['jpg', 'jpeg', 'png', 'gif', 'webp', 'heic', 'pdf', 'doc', 'docx', 'xls', 'xlsx']],
    ],
];

$type = (string) ($_POST['form'] ?? '');
if (!isset($forms[$type])) {
    reply(400, ['ok' => false, 'error' => 'Unknown form']);
}
$form = $forms[$type];

$data = [];
foreach ($form['fields'] as $key => [$label, $rule]) {
    $v = trim(str_replace("\0", '', (string) ($_POST[$key] ?? '')));
    $v = mb_substr($v, 0, $rule === 'long' ? 5000 : 200);
    $valid = $rule === 'text' ? mb_strlen($v) > 1
        : ($rule === 'long' ? mb_strlen($v) > 9 : (bool) preg_match($rx[$rule], $v));
    if (!$valid) {
        reply(422, ['ok' => false, 'error' => "Please check the \"$label\" field."]);
    }
    $data[$key] = $v;
}
if ($type === 'question' && ($_POST['consent'] ?? '') !== 'yes') {
    reply(422, ['ok' => false, 'error' => 'Please confirm your consent to continue.']);
}

// optional / required upload, max 5 MB
$attachment = null;
if ($form['file']) {
    $f = $_FILES[$form['file']['field']] ?? null;
    $has = $f && ($f['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_NO_FILE;
    if (!$has && $form['file']['required']) {
        reply(422, ['ok' => false, 'error' => "Please attach your {$form['file']['label']}."]);
    }
    if ($has) {
        if ($f['error'] !== UPLOAD_ERR_OK || !is_uploaded_file($f['tmp_name'])) {
            reply(422, ['ok' => false, 'error' => 'The file could not be uploaded. Please try a smaller file (up to 5 MB).']);
        }
        if ($f['size'] > 5 * 1024 * 1024) {
            reply(422, ['ok' => false, 'error' => 'The file is larger than 5 MB.']);
        }
        $ext = strtolower(pathinfo((string) $f['name'], PATHINFO_EXTENSION));
        if (!in_array($ext, $form['file']['ext'], true)) {
            reply(422, ['ok' => false, 'error' => 'Allowed file types: ' . strtoupper(implode(', ', $form['file']['ext'])) . '.']);
        }
        $safeName = preg_replace('/[^A-Za-z0-9._-]+/', '_', basename((string) $f['name'])) ?: "attachment.$ext";
        $attachment = [
            'name' => $safeName,
            'type' => (function_exists('mime_content_type') ? mime_content_type($f['tmp_name']) : '') ?: 'application/octet-stream',
            'data' => (string) file_get_contents($f['tmp_name']),
        ];
    }
}

// ---------- build the email ----------
$h = fn($s) => htmlspecialchars((string) $s, ENT_QUOTES, 'UTF-8');
$oneLine = fn($s) => trim(preg_replace('/[\r\n\t]+/', ' ', (string) $s));
$show = fn($k, $v) => $k === 'mobile' ? "+91 $v" : $v;

$subject = $oneLine(($form['subject'])($data));
$when = (new DateTime('now', new DateTimeZone('Asia/Kolkata')))->format('d M Y, h:i A') . ' IST';
$page = $oneLine($_POST['page'] ?? ($_SERVER['HTTP_REFERER'] ?? ''));

$text = $form['title'] . " from the HLPL website\r\n\r\n";
$rows = '';
foreach ($form['fields'] as $key => [$label]) {
    $val = $show($key, $data[$key]);
    $text .= "$label: $val\r\n";
    $rows .= '<tr><th style="text-align:left;vertical-align:top;padding:8px 14px;background:#f2f7ec;color:#1d5c34;'
        . 'font:600 13px Arial,sans-serif;white-space:nowrap;border-bottom:1px solid #e3ebdc">' . $h($label) . '</th>'
        . '<td style="padding:8px 14px;font:14px/1.5 Arial,sans-serif;color:#222;border-bottom:1px solid #e3ebdc">'
        . nl2br($h($val)) . '</td></tr>';
}
if ($attachment) {
    $text .= "{$form['file']['label']}: {$attachment['name']} (attached)\r\n";
}
$text .= "\r\nSubmitted: $when" . ($page ? "\r\nPage: $page" : '') . "\r\nReply to this email to answer {$data['name']} directly.\r\n";

$html = '<div style="max-width:640px;margin:0 auto;font-family:Arial,sans-serif">'
    . '<div style="background:#1d5c34;color:#fff;padding:16px 20px;font:600 18px Arial,sans-serif">' . $h($form['title']) . '</div>'
    . '<table cellspacing="0" cellpadding="0" style="width:100%;border-collapse:collapse;border:1px solid #e3ebdc">' . $rows . '</table>'
    . ($attachment ? '<p style="font:13px Arial,sans-serif;color:#444">' . $h($form['file']['label']) . ': <b>' . $h($attachment['name']) . '</b> (attached)</p>' : '')
    . '<p style="font:12px/1.6 Arial,sans-serif;color:#777;margin-top:16px">Submitted ' . $h($when)
    . ($page ? '<br>Page: ' . $h($page) : '') . '<br>Reply to this email to answer ' . $h($data['name']) . ' directly.</p></div>';

$enc = fn($s) => '=?UTF-8?B?' . base64_encode($s) . '?=';
$b64 = fn($s) => rtrim(chunk_split(base64_encode($s), 76, "\r\n"));
$domain = substr(strrchr($cfg['from'], '@') ?: '@localhost', 1);

$alt = 'alt_' . bin2hex(random_bytes(8));
$body = "--$alt\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n" . $b64($text) . "\r\n"
    . "--$alt\r\nContent-Type: text/html; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n" . $b64($html) . "\r\n"
    . "--$alt--";
$contentType = "multipart/alternative; boundary=\"$alt\"";
if ($attachment) {
    $mix = 'mix_' . bin2hex(random_bytes(8));
    $body = "--$mix\r\nContent-Type: $contentType\r\n\r\n$body\r\n"
        . "--$mix\r\nContent-Type: {$attachment['type']}; name=\"{$attachment['name']}\"\r\n"
        . "Content-Transfer-Encoding: base64\r\nContent-Disposition: attachment; filename=\"{$attachment['name']}\"\r\n\r\n"
        . $b64($attachment['data']) . "\r\n--$mix--";
    $contentType = "multipart/mixed; boundary=\"$mix\"";
}

$headers = [
    'Date: ' . date('r'),
    'From: ' . $enc($cfg['fromName']) . " <{$cfg['from']}>",
    'To: ' . implode(', ', array_map(fn($r) => "<$r>", array_filter(array_map('trim', explode(',', $cfg['to']))))),
    'Reply-To: ' . $enc($oneLine($data['name'])) . " <{$data['email']}>", // email already validated: no CR/LF possible
    'Subject: ' . $enc($subject),
    'Message-ID: <' . bin2hex(random_bytes(12)) . "@$domain>",
    'MIME-Version: 1.0',
    "Content-Type: $contentType",
];
$message = implode("\r\n", $headers) . "\r\n\r\n" . $body;

// ---------- send over SMTP (SSL on 465, or STARTTLS on 587) ----------
function smtp_send(array $cfg, array $rcpts, string $message): void
{
    $remote = ($cfg['port'] === 465 ? 'ssl://' : 'tcp://') . $cfg['host'] . ':' . $cfg['port'];
    $ctx = stream_context_create(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true]]);
    $s = @stream_socket_client($remote, $errno, $errstr, 20, STREAM_CLIENT_CONNECT, $ctx);
    if (!$s) throw new RuntimeException("connect failed: $errstr ($errno)");
    stream_set_timeout($s, 30);

    $read = function () use ($s): string {
        $out = '';
        while (($line = fgets($s, 1024)) !== false) {
            $out .= $line;
            if (strlen($line) < 4 || $line[3] === ' ') break; // last line of a multi-line reply
        }
        return $out;
    };
    $cmd = function (?string $c, array $expect) use ($s, $read): string {
        if ($c !== null) fwrite($s, $c . "\r\n");
        $r = $read();
        if (!in_array((int) substr($r, 0, 3), $expect, true)) {
            $shown = ($c !== null && stripos($c, 'AUTH') !== 0 && strlen($c) < 80) ? $c : '(hidden)';
            throw new RuntimeException("SMTP $shown -> " . trim($r));
        }
        return $r;
    };

    $ehlo = 'EHLO ' . (gethostname() ?: 'localhost');
    $cmd(null, [220]);
    $cmd($ehlo, [250]);
    if ($cfg['port'] !== 465) {
        $cmd('STARTTLS', [220]);
        if (!stream_socket_enable_crypto($s, true, STREAM_CRYPTO_METHOD_TLSv1_2_CLIENT)) throw new RuntimeException('STARTTLS failed');
        $cmd($ehlo, [250]);
    }
    $cmd('AUTH LOGIN', [334]);
    $cmd(base64_encode($cfg['user']), [334]);
    $cmd(base64_encode($cfg['pass']), [235]);
    $cmd("MAIL FROM:<{$cfg['from']}>", [250]);
    foreach ($rcpts as $r) $cmd("RCPT TO:<$r>", [250, 251]);
    $cmd('DATA', [354]);
    // dot-stuffing: a line that starts with "." gets a second one
    $cmd(preg_replace('/^\./m', '..', $message) . "\r\n.", [250]);
    $cmd('QUIT', [221]);
    fclose($s);
}

$recipients = array_filter(array_map('trim', explode(',', $cfg['to'])));
try {
    smtp_send($cfg, $recipients, $message);
} catch (Throwable $e) {
    error_log('send-mail.php: ' . $e->getMessage());
    reply(502, ['ok' => false, 'error' => 'Sorry, we could not send your message right now. Please try again, or email or call us.']);
}

$hits[] = $now;
@file_put_contents($rlFile, json_encode(array_values($hits)), LOCK_EX);
reply(200, ['ok' => true]);
