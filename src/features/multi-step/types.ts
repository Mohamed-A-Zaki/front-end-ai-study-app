import type { UseFormReturnType } from "@mantine/form";

export type FormValues = {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
  company: string;
  role: string | null;
  teamSize: number | string;
  plan: string;
  newsletter: boolean;
  terms: boolean;
};

export type StepField = keyof FormValues;

export type FormApi = UseFormReturnType<FormValues>;
