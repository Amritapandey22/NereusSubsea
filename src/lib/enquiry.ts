// The enquiry form's fields and rules, shared by the form (components/layout/EnquiryDialog) and the server
// (app/api/enquiry). Field names match the form's input names.
export const ENQUIRY_SERVICES = [
  "Underwater Maintenance",
  "Underwater Repair",
  "Underwater Survey & Inspection",
  "Salvage & Recovery",
  "Specialist Services",
  "Fleet Performance Contract",
] as const;

export type Enquiry = {
  fullname: string;
  company: string;
  phone: string;
  email: string;
  interest: (typeof ENQUIRY_SERVICES)[number];
  message: string;
};
export type EnquiryField = keyof Enquiry;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");

const RULES: Record<EnquiryField, (value: string) => boolean> = {
  fullname: (v) => v.length > 0 && v.length <= 120,
  company: (v) => v.length > 0 && v.length <= 160,
  phone: (v) => v.length > 0 && v.length <= 40,
  email: (v) => v.length <= 254 && EMAIL.test(v),
  interest: (v) => (ENQUIRY_SERVICES as readonly string[]).includes(v),
  message: (v) => v.length <= 5000,
};

export type ParsedEnquiry = { ok: true; enquiry: Enquiry } | { ok: false; fields: EnquiryField[] };

/** Trims and checks untrusted input. On failure, lists the fields that were rejected. */
export function parseEnquiry(input: unknown): ParsedEnquiry {
  const source = (typeof input === "object" && input !== null ? input : {}) as Record<string, unknown>;
  const values = Object.fromEntries((Object.keys(RULES) as EnquiryField[]).map((field) => [field, text(source[field])]));
  const fields = (Object.keys(RULES) as EnquiryField[]).filter((field) => !RULES[field](values[field]));
  return fields.length ? { ok: false, fields } : { ok: true, enquiry: values as Enquiry };
}
