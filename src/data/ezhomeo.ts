const consultations = { value: 7000, suffix: "+", label: "consultations" };
const consultationCount = `${consultations.value.toLocaleString("en-IN")}${consultations.suffix}`;
const doctorCount = "1,850+";

export const ezHomeo = {
  name: "EzHomeo",
  link: "https://www.ezhomeo.com",
  role: { title: "Co-Founder", startDate: "Nov 2025", endDate: "Present" },
  description:
    "An AI-assisted workspace for homeopathic practitioners to transcribe consultations, match symptoms to repertory entries, compare remedies, and generate case reports.",
  consultations,
  consultationCount,
  consultationMetric: `${consultationCount} ${consultations.label}`,
  doctorCount,
  doctorMetric: `${doctorCount} doctors`,
  patientMetric: "4,900+ patients",
  customersMetric: "~20 paying customers",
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
