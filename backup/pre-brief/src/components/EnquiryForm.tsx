import { useEffect, useState, type SyntheticEvent } from "react";
import { SITE } from "../data/site";

// the five business divisions; AHP is split so enquiries reach the right team
const BUSINESS_OPTIONS = [
  "SERICARE – Sericulture",
  "AWD – Animal Welfare",
  "AHP – Poultry",
  "AHP – Large Animal",
  "Agriculture & Horticulture",
  "Aquaculture",
];
const REQUIREMENT_OPTIONS = [
  "Product enquiry",
  "Request quotation",
  "Technical support",
  "Dealership",
  "Distributorship",
  "Institutional / Business",
  "Partnership enquiry",
];

type Values = Record<"name" | "organisation" | "mobile" | "email" | "location" | "business" | "requirement" | "message", string>;

const EMPTY: Values = { name: "", organisation: "", mobile: "", email: "", location: "", business: "", requirement: "", message: "" };

// each rule returns true, or an error message
const VALIDATORS: Partial<Record<keyof Values, (v: string) => true | string>> = {
  name: (v) => v.trim().length > 1 || "Enter your name",
  mobile: (v) => /^[6-9]\d{9}$/.test(v) || "Enter a 10-digit mobile number",
  email: (v) => !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || "Enter a valid email or leave it blank",
  location: (v) => v.trim().length > 1 || "Enter your city or district",
  business: (v) => !!v || "Choose a business area",
  requirement: (v) => !!v || "Choose what you need",
};

// map a product/area label onto one of the form's "business" options
function businessOption(label: string) {
  if (/seri/i.test(label)) return "SERICARE – Sericulture";
  if (/welfare|AWD/i.test(label)) return "AWD – Animal Welfare";
  if (/agri|horti|crop/i.test(label)) return "Agriculture & Horticulture";
  if (/poultry/i.test(label)) return "AHP – Poultry";
  if (/large|cattle|dairy|AHP|animal/i.test(label)) return "AHP – Large Animal";
  if (/aqua/i.test(label)) return "Aquaculture";
  return "";
}

export default function EnquiryForm() {
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Values, string>>>({});
  const [sent, setSent] = useState(false);

  // pre-fill from links like /contact/?product=VITALIV&area=Poultry&type=Product%20enquiry
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const product = params.get("product");
    const area = params.get("area");
    const type = params.get("type");
    if (!product && !area && !type) return;
    setValues((v) => ({
      ...v,
      business: area ? businessOption(area) : v.business,
      requirement: type && REQUIREMENT_OPTIONS.includes(type) ? type : v.requirement,
      message: product ? `I'd like to know more about ${product}.` : v.message,
    }));
    setTimeout(() => document.getElementById("f-name")?.focus({ preventScroll: true }), 600);
  }, []);

  const validate = (name: keyof Values, value: string) => {
    const rule = VALIDATORS[name];
    const result = rule ? rule(value) : true;
    setErrors((e) => ({ ...e, [name]: result === true ? "" : result }));
    return result === true;
  };

  const field = (name: keyof Values) => ({
    id: `f-${name}`,
    name,
    value: values[name],
    onChange: (e: { target: { value: string } }) => {
      const value = name === "mobile" ? e.target.value.replace(/\D/g, "").slice(0, 10) : e.target.value;
      setValues((v) => ({ ...v, [name]: value }));
    },
    onBlur: () => validate(name, values[name]),
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `f-${name}-err` : undefined,
  });

  const wrap = (name: keyof Values, extra = "") => `fld${extra}${errors[name] ? " bad" : ""}`;
  const err = (name: keyof Values) => (
    <span className="err" id={`f-${name}-err`}>
      {errors[name]}
    </span>
  );

  function onSubmit(e: SyntheticEvent) {
    e.preventDefault();
    const keys = Object.keys(VALIDATORS) as (keyof Values)[];
    const results = keys.map((k) => validate(k, values[k]));
    const firstBad = keys.find((_, i) => !results[i]);
    if (firstBad) {
      document.getElementById(`f-${firstBad}`)?.focus();
      return;
    }

    // no backend yet - open the visitor's email app with the enquiry filled in
    const d = values;
    const subject = `Website enquiry: ${d.requirement}, ${d.business} (${d.name})`;
    const body = [
      `Name: ${d.name}`,
      `Organisation: ${d.organisation || "-"}`,
      `Mobile: +91 ${d.mobile}`,
      `Email: ${d.email || "-"}`,
      `Location: ${d.location}`,
      `Business area: ${d.business}`,
      `Enquiry type: ${d.requirement}`,
      "",
      "Requirement:",
      d.message || "-",
    ].join("\n");

    location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form className="enq-form in" id="enquiry" noValidate onSubmit={onSubmit}>
      <div className="form-head">
        <h3>Send an enquiry</h3>
        <p>
          Fields marked <em style={{ color: "var(--sericare)", fontStyle: "normal" }}>*</em> are required.
        </p>
      </div>
      <div className={wrap("name")}>
        <label htmlFor="f-name">Name <em>*</em></label>
        <input {...field("name")} autoComplete="name" required />
        {err("name")}
      </div>
      <div className={wrap("organisation")}>
        <label htmlFor="f-organisation">Organisation</label>
        <input {...field("organisation")} autoComplete="organization" />
      </div>
      <div className={wrap("mobile")}>
        <label htmlFor="f-mobile">Mobile <em>*</em></label>
        <input {...field("mobile")} type="tel" inputMode="numeric" autoComplete="tel" maxLength={10} required />
        {err("mobile")}
      </div>
      <div className={wrap("email")}>
        <label htmlFor="f-email">Email</label>
        <input {...field("email")} type="email" autoComplete="email" />
        {err("email")}
      </div>
      <div className={wrap("location")}>
        <label htmlFor="f-location">Location <em>*</em></label>
        <input {...field("location")} placeholder="City / district, state" required />
        {err("location")}
      </div>
      <div className={wrap("business")}>
        <label htmlFor="f-business">Business area <em>*</em></label>
        <select {...field("business")} required>
          <option value="">Select division</option>
          {BUSINESS_OPTIONS.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
        {err("business")}
      </div>
      <div className={wrap("requirement")}>
        <label htmlFor="f-requirement">Enquiry type <em>*</em></label>
        <select {...field("requirement")} required>
          <option value="">Select</option>
          {REQUIREMENT_OPTIONS.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
        {err("requirement")}
      </div>
      <div className="fld full">
        <label htmlFor="f-message">Requirement</label>
        <textarea {...field("message")} placeholder="Tell us the product, crop or animal, and what you need" />
      </div>
      <div className={`ok${sent ? " show" : ""}`} role="status">
        {sent && (
          <>
            Your email app should now open with your enquiry filled in. Press <strong>Send</strong> there to reach our{" "}
            {values.business} team. If nothing opened, email <a href={`mailto:${SITE.email}`}>{SITE.email}</a> or call{" "}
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
          We use these details only to respond to your enquiry.
        </small>
        <button type="submit" className="btn btn-solid">
          Send enquiry{" "}
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>
      </div>
    </form>
  );
}
