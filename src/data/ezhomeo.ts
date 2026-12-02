import { payingUsersText } from "./metrics";

export const ezHomeo = {
  name: "EzHomeo",
  link: "https://www.ezhomeo.com",
  role: { title: "Co-Founder", startDate: "Nov 2025", endDate: "Mar 2026" },
  description:
    "An AI-assisted workspace for homeopathic practitioners to transcribe consultations, match symptoms to repertory entries, edit rubrics interactively, compare remedies, and generate structured PDF case reports.",
  consultationMetric: "7,000+ consultations",
  doctorMetric: "1,850+ doctors",
  patientMetric: "4,900+ patients",
  payingUsersMetric: payingUsersText,
  testsMetric: "14,000+ tests",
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
