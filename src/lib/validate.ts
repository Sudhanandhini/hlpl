// Shared field rules for every form on the site, so all forms validate the same way.
// Each rule returns true, or the error message to show.

export type Rule = (v: string) => true | string;

const NAME_CHARS = /[^A-Za-z\s.'-]/g; // letters, spaces and . ' - only

// input filters: applied as the visitor types, so wrong characters never appear
export const cleanName = (v: string) => v.replace(NAME_CHARS, "").replace(/\s{2,}/g, " ");
export const cleanMobile = (v: string) => v.replace(/\D/g, "").slice(0, 10);

export const rules = {
  name: ((v) => (/^[A-Za-z][A-Za-z\s.'-]*[A-Za-z.]$/.test(v.trim()) ? true : "Enter your name using letters only")) as Rule,
  mobile: ((v) => (/^[6-9]\d{9}$/.test(v) ? true : "Enter a valid 10-digit mobile number")) as Rule,
  email: ((v) => (/^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/.test(v.trim()) ? true : "Enter a valid email address")) as Rule,
  required: (msg: string): Rule => (v) => (v.trim().length > 1 ? true : msg),
  choice: (msg: string): Rule => (v) => (v ? true : msg),
  longText: (msg: string): Rule => (v) => (v.trim().length > 9 ? true : msg),
};
