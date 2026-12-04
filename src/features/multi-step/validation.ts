import type { FormRulesRecord } from "@mantine/form";
import type { FormValues } from "./types";

export const validationRules: FormRulesRecord<FormValues> = {
  fullName: (value) =>
    value.trim().length < 2 ? "Enter your full name" : null,
  email: (value) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
      ? null
      : "Enter a valid email address",
  password: (value) => {
    if (value.length < 8) return "Use at least 8 characters";
    if (!/[A-Z]/.test(value)) return "Add at least one uppercase letter";
    if (!/[0-9]/.test(value)) return "Add at least one number";
    return null;
  },
  confirmPassword: (value, values) =>
    value !== values.password ? "Passwords do not match" : null,
  company: (value) =>
    value.trim().length < 2 ? "Enter your company or team name" : null,
  role: (value) => (!value ? "Select your role" : null),
  teamSize: (value) =>
    typeof value !== "number" || value < 1
      ? "Enter a team size of at least 1"
      : null,
  plan: (value) => (!value ? "Choose a plan" : null),
  terms: (value) => (!value ? "You must accept the terms to continue" : null),
};
