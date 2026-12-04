import type { FormValues, StepField } from "./types";

export const roles = [
  "Founder",
  "Engineer",
  "Designer",
  "Product",
  "Marketing",
  "Other",
];

export const plans = [
  { value: "free", label: "Free", hint: "1 project" },
  { value: "pro", label: "Pro", hint: "10 projects" },
  { value: "team", label: "Team", hint: "Unlimited" },
] as const;

export const initialValues: FormValues = {
  fullName: "",
  email: "",
  password: "",
  confirmPassword: "",
  company: "",
  role: null,
  teamSize: 5,
  plan: "pro",
  newsletter: true,
  terms: false,
};

export const stepFields: StepField[][] = [
  ["fullName", "email", "password", "confirmPassword"],
  ["company", "role", "teamSize"],
  ["plan", "terms"],
];

/** Index of the final review step (the three entries above are validated). */
export const lastStep = stepFields.length;
