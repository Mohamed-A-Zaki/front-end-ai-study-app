import { describe, expect, it } from "vitest";
import { initialValues } from "./constants";
import { validators } from "./validation";

describe("multi-step validators", () => {
  it("requires a full name", () => {
    expect(validators.fullName(" ")).toBe("Enter your full name");
    expect(validators.fullName("Ada")).toBeNull();
  });

  it("requires a valid email", () => {
    expect(validators.email("not-an-email")).toBe(
      "Enter a valid email address",
    );
    expect(validators.email("ada@example.com")).toBeNull();
  });

  it("enforces password strength", () => {
    expect(validators.password("short")).toBe("Use at least 8 characters");
    expect(validators.password("lowercase1")).toBe(
      "Add at least one uppercase letter",
    );
    expect(validators.password("Uppercase")).toBe("Add at least one number");
    expect(validators.password("Password1")).toBeNull();
  });

  it("checks password confirmation", () => {
    const values = { ...initialValues, password: "Password1" };

    expect(validators.confirmPassword("Password2", values)).toBe(
      "Passwords do not match",
    );
    expect(validators.confirmPassword("Password1", values)).toBeNull();
  });

  it("requires workspace details", () => {
    expect(validators.company(" ")).toBe("Enter your company or team name");
    expect(validators.role(null)).toBe("Select your role");
    expect(validators.teamSize(0)).toBe(
      "Enter a team size of at least 1",
    );
    expect(validators.teamSize("5")).toBe(
      "Enter a team size of at least 1",
    );
    expect(validators.teamSize(5)).toBeNull();
  });

  it("requires a plan and accepted terms", () => {
    expect(validators.plan("")).toBe("Choose a plan");
    expect(validators.terms(false)).toBe(
      "You must accept the terms to continue",
    );
    expect(validators.terms(true)).toBeNull();
  });
});
