import { useEffect, useState, type SyntheticEvent } from "react";
import { VERTICALS } from "../data/catalog";
import { SITE } from "../data/site";
import { rules, cleanName, cleanMobile, type Rule } from "../lib/validate";

// "Ask Our Experts" technical enquiry form (Knowledge Centre, and the "Speak to Our Experts" popup).
// No backend yet: it opens the visitor's email app addressed to HLPL with the question filled in,
// so the team can route it. Swap onSubmit for a POST to the CMS / CRM endpoint when available
// (that endpoint should also handle the attachment upload and server-side spam checks).

type Key = "name" | "organisation" | "designation" | "mobile" | "email" | "state" | "district" | "vertical" | "question";
type Values = Record<Key, string>;
const EMPTY: Values = { name: "", organisation: "", designation: "", mobile: "", email: "", state: "", district: "", vertical: "", question: "" };

// every field is mandatory; only the attachment is optional
const RULES: Record<Key, Rule> = {
  name: rules.name,
  organisation: rules.required("Enter your organisation"),
  designation: rules.required("Enter your designation"),
  mobile: rules.mobile,
  email: rules.email,
  state: rules.required("Enter your state"),
  district: rules.required("Enter your district"),
  vertical: rules.choice("Choose a business vertical"),
  question: rules.longText("Describe your question in a little more detail"),
};

const LABELS: Record<Key, string> = {
  name: "Name",
  organisation: "Organisation",
  designation: "Designation",
  mobile: "Mobile number",
  email: "Email address",
  state: "State",
  district: "District",
  vertical: "Business vertical",
  question: "Technical question",
};

type Props = {
  /** keeps element ids unique when the form appears twice on one page (inline + popup) */
  idPrefix?: string;
  /** pre-selects the business vertical, by name or id (e.g. "Poultry" or "poultry") */
  vertical?: string;
  /** heading shown above the fields */
  heading?: string;
};

const verticalName = (v?: string) => (v ? VERTICALS.find((x) => x.id === v || x.name === v)?.name || "" : "");

export default function TechQuestionForm({ idPrefix = "q", vertical, heading = "Submit your question" }: Props) {
  const [values, setValues] = useState<Values>({ ...EMPTY, vertical: verticalName(vertical) });
  const [errors, setErrors] = useState<Partial<Record<Key | "consent", string>>>({});
  const [consent, setConsent] = useState(false);
  const [fileName, setFileName] = useState("");
  const [trap, setTrap] = useState(""); // honeypot: real visitors never see or fill this
  const [sent, setSent] = useState(false);
  const id = (k: string) => `${idPrefix}-${k}`;

  // the popup reuses one form, so follow the vertical of whichever button opened it
  useEffect(() => {
    const name = verticalName(vertical);
    if (name) setValues((s) => ({ ...s, vertical: name }));
  }, [vertical]);

  const check = (k: Key, v: string) => {
    const r = RULES[k](v);
    setErrors((e) => ({ ...e, [k]: r === true ? "" : r }));
    return r === true;
  };

  const field = (k: Key) => ({
    id: id(k),
    name: k,
    value: values[k],
    required: true,
    onChange: (e: { target: { value: string } }) => {
      const raw = e.target.value;
      const v = k === "mobile" ? cleanMobile(raw) : k === "name" ? cleanName(raw) : raw;
      setValues((s) => ({ ...s, [k]: v }));
      if (errors[k]) check(k, v); // clear the message as soon as it's fixed
    },
    onBlur: () => check(k, values[k]),
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? id(`${k}-err`) : undefined,
  });

  const box = (k: Key, extra = "") => `fld${extra}${errors[k] ? " bad" : ""}`;
  const label = (k: Key) => (
    <label htmlFor={id(k)}>
      {LABELS[k]} <em>*</em>
    </label>
  );
  const err = (k: Key | "consent") => (
    <span className="err" id={id(`${k}-err`)}>
      {errors[k]}
    </span>
  );

  function onSubmit(e: SyntheticEvent) {
    e.preventDefault();
    if (trap) return; // bot
    const keys = Object.keys(RULES) as Key[];
    const ok = keys.map((k) => check(k, values[k]));
    setErrors((x) => ({ ...x, consent: consent ? "" : "Please confirm your consent to continue" }));
    const firstBad = keys.find((_, i) => !ok[i]);
    if (firstBad) return document.getElementById(id(firstBad))?.focus();
    if (!consent) return document.getElementById(id("consent"))?.focus();

    const d = values;
    const subject = `Technical question: ${d.vertical} (${d.name})`;
    const body = [
      ...(Object.keys(LABELS) as Key[]).filter((k) => k !== "question").map((k) => `${LABELS[k]}: ${k === "mobile" ? "+91 " : ""}${d[k].trim()}`),
      fileName ? `Attachment: ${fileName} (attached to this email)` : "Attachment: none",
      "Consent: agreed to the privacy notice",
      "",
      "Technical question:",
      d.question.trim(),
    ].join("\n");
    location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form className="enq-form ask-form in" noValidate onSubmit={onSubmit}>
      <div className="form-head">
        <h3>{heading}</h3>
        <p>
          All fields marked <em style={{ color: "var(--sericare)", fontStyle: "normal" }}>*</em> are required.
        </p>
      </div>
      <div className={box("name")}>{label("name")}<input {...field("name")} autoComplete="name" />{err("name")}</div>
      <div className={box("organisation")}>{label("organisation")}<input {...field("organisation")} autoComplete="organization" />{err("organisation")}</div>
      <div className={box("designation")}>{label("designation")}<input {...field("designation")} autoComplete="organization-title" />{err("designation")}</div>
      <div className={box("mobile")}>
        {label("mobile")}
        <input {...field("mobile")} type="tel" inputMode="numeric" pattern="[6-9][0-9]{9}" autoComplete="tel-national" maxLength={10} placeholder="10-digit number" />
        {err("mobile")}
      </div>
      <div className={box("email", " full")}>{label("email")}<input {...field("email")} type="email" autoComplete="email" placeholder="name@example.com" />{err("email")}</div>
      <div className={box("state")}>{label("state")}<input {...field("state")} autoComplete="address-level1" />{err("state")}</div>
      <div className={box("district")}>{label("district")}<input {...field("district")} autoComplete="address-level2" />{err("district")}</div>
      <div className={box("vertical", " full")}>
        {label("vertical")}
        <select {...field("vertical")}>
          <option value="">Select business vertical</option>
          {VERTICALS.map((v) => (
            <option key={v.id}>{v.name}</option>
          ))}
        </select>
        {err("vertical")}
      </div>
      <div className={box("question", " full")}>
        {label("question")}
        <textarea {...field("question")} placeholder="Describe your crop, species or farm situation and your question" />
        {err("question")}
      </div>
      <div className="fld full">
        <label htmlFor={id("file")}>Attachment (photo, report or document, optional)</label>
        <input id={id("file")} type="file" accept="image/*,.pdf,.doc,.docx,.xls,.xlsx" onChange={(e) => setFileName(e.target.files?.[0]?.name || "")} />
        {fileName && <span className="ask-hint">Please attach <strong>{fileName}</strong> in your email app before sending.</span>}
      </div>
      <div className="hp" aria-hidden="true">
        <label htmlFor={id("website")}>Website</label>
        <input id={id("website")} tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} />
      </div>
      <div className={`fld full ask-consent${errors.consent ? " bad" : ""}`}>
        <label>
          <input
            id={id("consent")}
            type="checkbox"
            checked={consent}
            onChange={(e) => {
              setConsent(e.target.checked);
              if (e.target.checked) setErrors((x) => ({ ...x, consent: "" }));
            }}
          />
          <span>
            I consent to Healthline Private Limited using these details to respond to my question and contact me about it, in line with
            the applicable privacy policy. <em>*</em>
          </span>
        </label>
        {err("consent")}
      </div>
      <div className={`ok${sent ? " show" : ""}`} role="status">
        {sent && (
          <>
            Your email app should now open with your question filled in. Press <strong>Send</strong> there and it will be routed to our{" "}
            {values.vertical} technical team. If nothing opened, email <a href={`mailto:${SITE.email}`}>{SITE.email}</a> or call{" "}
            <a href={SITE.phoneHref}>{SITE.phone}</a>.
          </>
        )}
      </div>
      <div className="form-foot">
        <small>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="4" y="10" width="16" height="11" rx="2" />
            <path d="M8 10V7a4 4 0 018 0v3" />
          </svg>
          Your details are used only to respond to your question.
        </small>
        <button type="submit" className="btn btn-solid">
          Submit Your Question{" "}
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>
      </div>
    </form>
  );
}
