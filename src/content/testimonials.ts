// Homepage customer testimonials, from the client's content sheet ("Customer Testimonial"). Entries the sheet repeats
// for the same client and vessel are merged into one; wording is the client's, with spelling and capitalisation
// tidied. The fullest testimonials come first: the scroll shows the first three, the arrows the rest.
export type Testimonial = {
  quote: string;
  /** Client company; when the sheet names none, the vessel is shown in its place. */
  client?: string;
  vessel: string;
  location?: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Dear Diving Team, your vessel hull cleaning performance was really satisfactory and highly appreciated, and the best feedback is that we intend to award the same job for our other vessel, MV D Angels, to your good firm in two weeks' time.",
    client: "Doris Shipping and Forwarding LLC",
    vessel: "D Queen",
  },
  {
    quote:
      "LMA Shipping expressed strong satisfaction with Nereus Subsea's underwater diving services for the vessel Aghia Sofia at Singapore, rating our performance “Excellent” across Health & Safety, Quality Assurance, Understanding of Customer Requirements, Job Execution, Personnel Competency and Meeting Delivery Timelines.",
    client: "LMA Shipping",
    vessel: "Aghia Sofia",
    location: "Singapore",
  },
  {
    quote:
      "Thanks for the good support and efforts to complete as much as possible in the given time frame.",
    client: "Hafnia",
    vessel: "Hafnia Precision",
    location: "Singapore",
  },
  {
    quote: "We are satisfied with everything and look forward to the next co-operation. Thank you.",
    client: "Sumec Ocean Transportation",
    vessel: "CL Hayang",
    location: "Singapore",
  },
  {
    quote: "Dear all, excellent job again. Thank you very much for the support.",
    client: "Bahri",
    vessel: "Bayraq",
  },
  {
    quote:
      "D'Amico rated Nereus Subsea “Good” across all key areas, including HSE, quality, understanding of customer requirements, job execution, personnel competency and delivery.",
    client: "D'Amico",
    vessel: "Cielo di Rotterdam",
  },
  {
    quote:
      "Thank you so much. Appreciate your swift assistance and deployment. Much appreciated the timely attendance and completion.",
    client: "Synergy Maritime",
    vessel: "Dee 4 Larch",
  },
  {
    quote:
      "Job completed on site. Our team is compiling and verifying dive records and photos; the final report will be issued within 48 hours. Great job. Thank you again.",
    client: "Azratech",
    vessel: "Bardonex",
    location: "Singapore",
  },
  {
    quote: "Thanks dear Mia, we highly appreciate the professional job you did for both of our vessels.",
    client: "Doris Shipping",
    vessel: "D Angels",
  },
  {
    quote: "Very good progress – timely completion.",
    client: "Western Shipping",
    vessel: "Zenovia Lady",
    location: "UAE",
  },
  {
    quote: "Thanks to all for your support.",
    client: "Great Eastern Shipping",
    vessel: "Jag Priyanka",
  },
  {
    quote: "Thanks for the work done.",
    client: "Great Eastern Shipping",
    vessel: "Jag Ridhi",
  },
  {
    quote: "Many thanks to all.",
    client: "SG Capital Axis Maritime",
    vessel: "Attikos",
    location: "Singapore",
  },
  {
    quote: "Thanks to all Nereus staff for this operation.",
    client: "Dalnave Navigation",
    vessel: "MV Atlas",
  },
  {
    quote: "You did a good job, thank you very much.",
    vessel: "Morning Cloud",
  },
  {
    quote: "Thank you all for your good support and updates. Appreciated.",
    vessel: "Sriwangi V",
  },
];
