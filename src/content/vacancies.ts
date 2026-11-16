// Current vacancies shown on /careers, grouped as the page groups them. Add an entry to a group to list it; a group
// with no entries shows "No open positions" instead. `code` is what applicants put in the email subject line.
export type Vacancy = {
  /** Job code, e.g. "NS-DIV-01". */
  code: string;
  title: string;
  location: string;
  /** e.g. "Full time", "Contract". */
  type?: string;
  summary?: string;
};

export const VACANCY_GROUPS: { id: string; title: string; vacancies: Vacancy[] }[] = [
  { id: "technical", title: "Technical Jobs", vacancies: [] },
  { id: "office", title: "Office Jobs", vacancies: [] },
  { id: "diver", title: "Diver Jobs", vacancies: [] },
];

export const JOBS_EMAIL = "jobs@nereussubsea.com";
