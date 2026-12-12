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

export function formatMetricValue({
  value,
  prefix = "",
  suffix,
}: JourneyMetric): string {
  return `${prefix}${value.toLocaleString("en-IN")}${suffix}`;
}

export const experienceYears = formatMetricValue(portfolioMetrics.experience);
export const payingUsersText = `${formatMetricValue(portfolioMetrics.payingUsers)} ${portfolioMetrics.payingUsers.label}`;
export const startupTraction = `${formatMetricValue(portfolioMetrics.startupUsers)} users across his startups, including ${payingUsersText}`;

export const growwMetrics = {
  payments: {
    value: 300,
    suffix: "K+",
    label: "successful UPI transactions per day at Groww",
  },
  company: { value: 13, suffix: "M+", label: "users at Groww company-wide" },
  marketData: {
    value: 10,
    prefix: "<",
    suffix: " ms",
    label: "Groww market data for price triggers and Option Greeks",
  },
};

export const heroMetrics: JourneyMetric[] = [
  growwMetrics.payments,
  growwMetrics.company,
  portfolioMetrics.experience,
  {
    value: 1,
    suffix: "",
    label: "acquisition after my advisory role at AgriJod",
  },
  { value: 6, suffix: "x", label: "selected first prizes before graduation" },
  portfolioMetrics.payingUsers,
];
