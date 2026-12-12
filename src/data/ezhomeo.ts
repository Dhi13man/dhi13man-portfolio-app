import { payingUsersText } from "./metrics";

const doctorMetric = "2,000+ registered homeopaths";
const consultationMetric = "5,000+ consultations";

export const ezHomeo = {
  name: "EzHomeo",
  link: "https://ezhomeo.com",
  learn: {
    name: "EzHomeo Learn",
    link: "https://learn.ezhomeo.com",
    description:
      "Read 26 classic materia medica books for free and browse 467 catalogued editions.",
  },
  role: { title: "Co-Founder", startDate: "Nov 2025", endDate: "Present" },
  description:
    "EzHomeo turns recorded consultations into editable case notes, even when the doctor and patient switch languages.",
  doctorMetric,
  consultationMetric,
  adoption: `${doctorMetric} and ${consultationMetric}.`,
  images: {
    primary: "/assets/ventures/ezhomeo-ccrh.webp",
    alt: "EzHomeo on screen during a demonstration at CCRH",
  },
  traction: `4,900+ patients recorded and ${payingUsersText}.`,
  review:
    "Doctors can edit suggested rubrics, compare remedies and export a PDF case report.",
  demos: "We demonstrated EzHomeo at CCRH, JPES College and LMCH.",
  techStack: [
    "React",
    "Node.js",
    "Express",
    "TypeScript",
    "PostgreSQL",
    "Google Gemini",
    "Supabase",
    "Google Compute Engine",
    "Pulumi",
  ],
};
