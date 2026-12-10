import { useState, type SyntheticEvent } from "react";
import { SITE } from "../data/site";
import { rules, cleanName, cleanMobile, type Rule } from "../lib/validate";
import { sendForm, MAX_UPLOAD } from "../lib/sendForm";

// Careers application form: same look and validation as the enquiry form (EnquiryForm.tsx).
// Sent with the CV attached through public/api/send-mail.php.

export const ROLE_OPTIONS = [
  "Sales & Marketing",
  "Technical & Field Support",
  "Research & Development",
  "Quality Control",
  "Production & Operations",
  "Finance, HR & Administration",
  "Internship",
  "Other",
];
const EXPERIENCE_OPTIONS = ["Fresher", "Less than 2 years", "2–5 years", "5–10 years", "More than 10 years"];

type Values = Record<"name" | "mobile" | "email" | "location" | "role" | "experience" | "qualification" | "message", string>;

const EMPTY: Values = { name: "", mobile: "", email: "", location: "", role: "", experience: "", qualification: "", message: "" };

const VALIDATORS: Record<keyof Values, Rule> = {
  name: rules.name,
  mobile: rules.mobile,
  email: rules.email,
  location: rules.required("Enter your city or district"),
  role: rules.choice("Choose the area you're applying for"),
  experience: rules.choice("Choose your experience"),
  qualification: rules.required("Enter your highest qualification"),
  message: rules.longText("Tell us a little about yourself"),
};

export default function CareerForm() {
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Values, string>>>({});
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState("");
  const [cv, setCv] = useState<File | null>(null);
  const [cvError, setCvError] = useState("");
  const [trap, setTrap] = useState(""); // honeypot: real visitors never see or fill this
  const [formKey, setFormKey] = useState(0); // bumped after sending to clear the file input

  const validate = (name: keyof Values, value: string) => {
    const result = VALIDATORS[name](value);
    setErrors((e) => ({ ...e, [name]: result === true ? "" : result }));
    return result === true;
  };

  const field = (name: keyof Values) => ({
    id: `c-${name}`,
    name,
    value: values[name],
    required: true,
    onChange: (e: { target: { value: string } }) => {
      const raw = e.target.value;
      const value = name === "mobile" ? cleanMobile(raw) : name === "name" ? cleanName(raw) : raw;
      setValues((v) => ({ ...v, [name]: value }));
      if (errors[name]) validate(name, value);
    },
    onBlur: () => validate(name, values[name]),
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `c-${name}-err` : undefined,
  });

  const wrap = (name: keyof Values, extra = "") => `fld${extra}${errors[name] ? " bad" : ""}`;
  const err = (name: keyof Values) => (
    <span className="err" id={`c-${name}-err`}>
      {errors[name]}
    </span>
  );

  const checkCv = (f: File | null) => {
    const msg = !f
      ? "Attach your CV (PDF or Word)"
      : !/\.(pdf|docx?)$/i.test(f.name)
        ? "Your CV must be a PDF or Word file"
        : f.size > MAX_UPLOAD
          ? "Your CV must be smaller than 5 MB"
          : "";
    setCvError(msg);
    return !msg;
  };

  async function onSubmit(e: SyntheticEvent) {
    e.preventDefault();
    const keys = Object.keys(VALIDATORS) as (keyof Values)[];
    const results = keys.map((k) => validate(k, values[k]));
    const firstBad = keys.find((_, i) => !results[i]);
    const cvOk = checkCv(cv);
    if (firstBad) {
      document.getElementById(`c-${firstBad}`)?.focus();
      return;
    }
    if (!cvOk) return document.getElementById("c-cv")?.focus();

    if (sending) return;
    setSending(true);
    setFailed("");
    setSent(false);
    const result = await sendForm("career", { ...values, website: trap }, { cv });
    setSending(false);
    if (!result.ok) return setFailed(result.error);
    setSent(true);
    setValues(EMPTY);
    setCv(null);
    setFormKey((k) => k + 1);
  }

  return (
    <form className="enq-form in" id="apply" noValidate onSubmit={onSubmit}>
      <div className="form-head">
        <h3>Apply now</h3>
        <p>
          All fields marked <em style={{ color: "var(--sericare)", fontStyle: "normal" }}>*</em> are required.
        </p>
      </div>
      <div className={wrap("name")}>
        <label htmlFor="c-name">Full name <em>*</em></label>
        <input {...field("name")} autoComplete="name" />
        {err("name")}
      </div>
      <div className={wrap("mobile")}>
        <label htmlFor="c-mobile">Mobile <em>*</em></label>
        <input {...field("mobile")} type="tel" inputMode="numeric" pattern="[6-9][0-9]{9}" autoComplete="tel-national" maxLength={10} placeholder="10-digit number" />
        {err("mobile")}
      </div>
      <div className={wrap("email")}>
        <label htmlFor="c-email">Email <em>*</em></label>
        <input {...field("email")} type="email" autoComplete="email" placeholder="name@example.com" />
        {err("email")}
      </div>
      <div className={wrap("location")}>
        <label htmlFor="c-location">Current location <em>*</em></label>
        <input {...field("location")} placeholder="City / district, state" />
        {err("location")}
      </div>
      <div className={wrap("role")}>
        <label htmlFor="c-role">Applying for <em>*</em></label>
        <select {...field("role")}>
          <option value="">Select area</option>
          {ROLE_OPTIONS.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
        {err("role")}
      </div>
      <div className={wrap("experience")}>
        <label htmlFor="c-experience">Experience <em>*</em></label>
        <select {...field("experience")}>
          <option value="">Select</option>
          {EXPERIENCE_OPTIONS.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
        {err("experience")}
      </div>
      <div className={wrap("qualification", " full")}>
        <label htmlFor="c-qualification">Highest qualification <em>*</em></label>
        <input {...field("qualification")} placeholder="e.g. B.Sc. Agriculture, B.V.Sc., MBA" />
        {err("qualification")}
      </div>
      <div className={wrap("message", " full")}>
        <label htmlFor="c-message">About you <em>*</em></label>
        <textarea {...field("message")} placeholder="Your current role, key skills and why you'd like to join HLPL" />
        {err("message")}
      </div>
      <div className={`fld full${cvError ? " bad" : ""}`}>
        <label htmlFor="c-cv">Upload your CV (PDF or Word, up to 5 MB) <em>*</em></label>
        <input
          key={formKey}
          id="c-cv"
          name="cv"
          type="file"
          required
          accept=".pdf,.doc,.docx"
          aria-invalid={cvError ? true : undefined}
          aria-describedby={cvError ? "c-cv-err" : undefined}
          onChange={(e) => {
            const f = e.target.files?.[0] || null;
            setCv(f);
            checkCv(f);
          }}
        />
        <span className="err" id="c-cv-err">{cvError}</span>
      </div>
      <div className="hp" aria-hidden="true">
        <label htmlFor="c-website">Website</label>
        <input id="c-website" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} />
      </div>
      <div className={`ok${sent || failed ? " show" : ""}${failed ? " fail" : ""}`} role="status" aria-live="polite">
        {sent && (
          <>
            <strong>Thank you, your application has been sent.</strong> Our HR team will review it and contact you if your profile
            matches an opening.
          </>
        )}
        {failed && (
          <>
            {failed} You can also email your CV to <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
          </>
        )}
      </div>
      <div className="form-foot">
        <small>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="4" y="10" width="16" height="11" rx="2" />
            <path d="M8 10V7a4 4 0 018 0v3" />
          </svg>
          We use these details only to consider your application.
        </small>
        <button type="submit" className="btn btn-solid" disabled={sending} aria-busy={sending}>
          {sending ? "Sending…" : "Submit application"}{" "}
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>
      </div>
    </form>
  );
}
