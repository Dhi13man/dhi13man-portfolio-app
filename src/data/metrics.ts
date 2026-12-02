import { differenceInYears } from "date-fns";
import { findEarliestWorkExperience } from "@/lib/experience";
import { experiences } from "./experiences";

export interface JourneyMetric {
  value: number;
  suffix: string;
  prefix?: string;
  label: string;
}

const firstFullTimeStart = findEarliestWorkExperience(
  experiences.map((experience) => ({
    ...experience,
    roles: experience.roles.filter((role) => role.fullTime),
  })),
);

export const portfolioMetrics = {
  experience: {
    value: differenceInYears(new Date(), firstFullTimeStart),
    suffix: "+",
    label: "years experience",
  },
  startupUsers: { value: 2000, suffix: "+", label: "users across my startups" },
  payingUsers: { value: 20, suffix: "+", label: "paying users" },
};

export function formatMetricValue({ value, prefix = "", suffix }: JourneyMetric): string {
  return `${prefix}${value.toLocaleString("en-IN")}${suffix}`;
}

export const experienceYears = formatMetricValue(portfolioMetrics.experience);
export const payingUsersText = `${formatMetricValue(portfolioMetrics.payingUsers)} ${portfolioMetrics.payingUsers.label}`;
export const startupTraction = `${formatMetricValue(portfolioMetrics.startupUsers)} users across his startups, including ${payingUsersText}`;

export const heroMetrics: JourneyMetric[] = [
  { value: 300, suffix: "K+", label: "transactions/day" },
  { value: 13, suffix: "M+", label: "users served" },
  portfolioMetrics.experience,
  { value: 1, suffix: "", label: "startup acquired" },
  { value: 6, suffix: "x", label: "1st place wins" },
  portfolioMetrics.payingUsers,
];
