import "server-only";
import type { Enquiry } from "@/lib/enquiry";
import { createRecord } from "./crm";

// Website enquiry → Zoho CRM Lead. This is the one place that knows the CRM's field names: the keys below are Zoho
// "API names" (CRM → Setup → Developer Hub → APIs → API names). To send the service to its own custom field, add
// e.g. `Service_Required: enquiry.interest` here.
export function enquiryToLead(enquiry: Enquiry) {
  // Zoho needs a Last_Name; everything before the final word of the name becomes First_Name.
  const names = enquiry.fullname.split(/\s+/);
  const lastName = names.pop() as string;
  return {
    First_Name: names.join(" ") || undefined,
    Last_Name: lastName,
    Company: enquiry.company,
    Email: enquiry.email,
    Phone: enquiry.phone,
    Lead_Source: "Website",
    Description: [`Service: ${enquiry.interest}`, enquiry.message].filter(Boolean).join("\n\n"),
  };
}

/** Creates the Lead and returns its Zoho record id. */
export const createLeadFromEnquiry = (enquiry: Enquiry) => createRecord("Leads", enquiryToLead(enquiry));
