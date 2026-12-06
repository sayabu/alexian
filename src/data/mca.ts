// Company profile content, from "(Healthcare Intro) MCA Profile 5-26-26".

export const mcaStats = [
  { value: "20,000+", label: "Public safety DAS designed and installed" },
  { value: "10,000+", label: "Neutral host DAS designed and installed" },
  { value: "450+", label: "Healthcare DAS projects" },
  { value: "15+", label: "Ascension campuses, and counting" },
  { value: "56", label: "DAS engineers" },
  { value: "24", label: "Project managers" },
  { value: "84", label: "DAS field technicians" },
  { value: "110", label: "Locations nationwide" },
];

export const caseStudies = [
  {
    name: "BJC Campus, St. Louis",
    image: "/images/mca/bjc.webp",
    alt: "Barnes-Jewish Hospital on the BJC campus in St. Louis at dusk",
    headline: "The largest healthcare DAS project in the U.S.",
    facts: ["41 buildings", "13.5 million sq. ft.", "Neutral host, fiber to the edge"],
    text: "Delivered five months ahead of schedule, and built through the pandemic.",
  },
  {
    name: "MoBAP Campus, St. Louis",
    image: "/images/mca/mobap.webp",
    alt: "Main entrance canopy of the MoBAP hospital campus in St. Louis",
    headline: "A full campus in under six months.",
    facts: ["2+ million sq. ft.", "571 remotes", "Everon 6200 platform"],
    text: "Deployed in less than six months.",
  },
];

export const hospitals = [
  ["North Chicago VA Medical Center", "24-building campus, Chicago, IL"],
  ["Vanderbilt University Medical Center", "Nashville, TN"],
  ["Cincinnati Children’s Hospital", "Cincinnati, OH"],
  ["ProMedica Toledo Hospital", "Toledo, OH"],
  ["Aurora St. Luke’s Hospital", "Milwaukee, WI"],
  ["Community Hospital", "Indianapolis, IN"],
  ["Parkview Hospital Randallia", "Fort Wayne, IN"],
  ["Boone Hospital", "Columbia, MO"],
  ["Mercy Memorial Hospital", "Oklahoma"],
  ["Austin State Hospital Brain Health System", "Austin, TX"],
  ["Evans Army Hospital", "Design, Fort Carson, CO"],
] as const;

export const frameworkFeatures = [
  {
    title: "Executive reporting",
    text: "Real-time dashboards give leadership a progress report at any time.",
  },
  {
    title: "Granular visibility",
    text: "Our proprietary Device Level Tracker follows the work down to each cable segment and connector.",
  },
  {
    title: "Velocity tracking",
    text: "Pace analysis shows whether we are on track for the deadline, and what to adjust if not.",
  },
  {
    title: "Risk identification",
    text: "Pre-mortem planning, using Dr. Gary Klein’s framework, finds weak points early.",
  },
];

export const mobileReporting = [
  ["Daily field updates", "Real-time progress reports from the field."],
  ["Issue tracking", "Every issue and its resolution, visible to the team."],
  ["Installation photos", "Photo documentation and records for each install."],
  ["Faster communication", "Shorter feedback loops keep everyone aligned."],
] as const;

export const salesContact = {
  name: "Debra Mercier",
  title: "Director, Business Development",
  team: "In-Building Wireless Solutions · Cellular & ERCES Public Safety",
  phone: "630.631.7889",
  email: "debramercier@callmc.com",
};
