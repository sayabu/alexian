export interface Citation {
  id: number;
  title: string;
  authors: string;
  year: string;
  publication: string;
  type: string;
  method: string;
  url?: string;
  limitation: string;
  claims: string[];
}
export const research: Citation[] = [
  {
    id: 1,
    title: "Hybrid worker connectivity survey",
    authors: "Censuswide / Cellnex UK",
    year: "2024",
    publication: "Cellnex UK",
    type: "Industry survey",
    method: "2,000 UK hybrid workers; April–May 2024; self-reported responses.",
    limitation:
      "UK office workers; explains the behavior, not used in the estimate.",
    claims: [
      "60% reported leaving the building to make a call",
      "72% reported increased stress",
    ],
  },
  {
    id: 2,
    title: "The Extended iSelf",
    authors: "Russell B. Clayton, Glenn Leshner, Anthony Almond",
    year: "2015",
    publication: "Journal of Computer-Mediated Communication",
    type: "Peer-reviewed study",
    method:
      "40 iPhone users; US study; word-search tasks with and without access to a ringing phone.",
    url: "https://academic.oup.com/jcmc/article/20/2/119/4067530",
    limitation:
      "Laboratory study; explains the mechanism, not used in the estimate.",
    claims: [
      "Being unable to answer a ringing phone was associated with greater anxiety and lower task performance",
    ],
  },
  {
    id: 3,
    title: "The cost of interrupted work: more speed and stress",
    authors: "Gloria Mark, Daniela Gudith, Ulrich Klocke",
    year: "2008",
    publication: "ACM CHI",
    type: "Peer-reviewed study",
    method: "Controlled task-interruption experiment.",
    url: "https://ics.uci.edu/~gmark/chi08-mark.pdf",
    limitation:
      "Laboratory study; explains the mechanism, not used in the estimate.",
    claims: [
      "Interrupted participants reported greater stress, frustration, effort and time pressure",
    ],
  },
  {
    id: 4,
    title: "In-Building Mobile Connectivity Report",
    authors: "Coleman Parkes Research for SignalBoosters.com",
    year: "2019",
    publication: "SignalBoosters.com",
    type: "Industry survey",
    method:
      "500 managers across five sectors, including healthcare, reported that the average US employee loses up to 44 hours a year to poor cellular coverage.",
    url: "https://www.signalboosters.com/resources/whitepapers/in-building-mobile-connectivity-report/",
    limitation: "Manager estimates; used as the model’s time-lost input.",
    claims: ["44 direct hours per fully affected employee per year"],
  },
  {
    id: 5,
    title: "Quarterly Census of Employment and Wages (QCEW)",
    authors: "U.S. Bureau of Labor Statistics",
    year: "2025 data",
    publication: "U.S. Department of Labor",
    type: "Federal data",
    method:
      "Annual average pay for hospitals by county, divided by 2,080 working hours.",
    url: "https://www.bls.gov/cew/",
    limitation:
      "Wages only; benefits are not included.",
    claims: ["Hourly wage input"],
  },
  {
    id: 6,
    title: "Commercial Buildings Energy Consumption Survey, Table B1",
    authors: "U.S. Energy Information Administration",
    year: "2018; revised 2022",
    publication: "U.S. Department of Energy",
    type: "Federal data",
    method:
      "Published floor space per main-shift worker; 628 sq ft per worker for inpatient health care.",
    url: "https://www.eia.gov/consumption/commercial/",
    limitation:
      "Used when the hospital’s own staff count is not available.",
    claims: ["Workforce input when no staff count is supplied"],
  },
  {
    id: 7,
    title: "Quiet Financial Loss Calculator, methodology v2.0",
    authors: "MCA",
    year: "2026",
    publication: "losscalculator.vercel.app",
    type: "Model method",
    method:
      "Staff × share of space without usable signal × 44 hours × hourly wage, calculated building by building. An optional 1% attention allowance (20.8 hours) gives a higher scenario of 64.8 hours.",
    url: "https://losscalculator.vercel.app/methodology",
    limitation:
      "Five-year figures assume conditions stay the same, with no inflation or discounting.",
    claims: ["The equation behind the estimate"],
  },
  {
    id: 8,
    title: "Hospital occupancy under building codes",
    authors: "MCA analysis of IBC and ASHRAE 90.1 occupant load factors",
    year: "2025",
    publication: "Loss (in $) from Dead Coverage Zones",
    type: "Building standards",
    method:
      "Occupant load factors from the International Building Code and ASHRAE 90.1 give 3,800 to 6,200 occupants per million square feet of hospital space.",
    limitation:
      "Counts all occupants, not only staff; shown for comparison, not used in the estimate.",
    claims: ["Building codes assume far more people than the staffing benchmark"],
  },
];
