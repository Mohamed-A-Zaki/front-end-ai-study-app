import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { renderWithRouter } from "../../test/render";
import { MultiStepFormPage } from "./MultiStepFormPage";

type User = ReturnType<typeof userEvent.setup>;

async function fillAccountStep(user: User) {
  await user.type(screen.getByLabelText("Full name"), "Ada Lovelace");
  await user.type(screen.getByLabelText("Email"), "ada@example.com");
  await user.type(
    screen.getByLabelText("Password", { exact: true }),
    "Password1",
  );
  await user.type(screen.getByLabelText("Confirm password"), "Password1");
}

describe("MultiStepFormPage", () => {
  it("blocks the first step until its fields are valid", async () => {
    const user = userEvent.setup();
    renderWithRouter(<MultiStepFormPage />);

    await user.click(screen.getByRole("button", { name: "Continue" }));

    expect(await screen.findByText("Enter your full name")).toBeInTheDocument();
    expect(
      screen.getByText("Enter a valid email address"),
    ).toBeInTheDocument();
    expect(screen.getByText("Use at least 8 characters")).toBeInTheDocument();
    expect(screen.getByLabelText("Full name")).toBeInTheDocument();
  });

  it("completes every step and shows the success panel", async () => {
    const user = userEvent.setup();
    renderWithRouter(<MultiStepFormPage />);

    await fillAccountStep(user);
    await user.click(screen.getByRole("button", { name: "Continue" }));

    await user.type(
      await screen.findByLabelText("Company or team"),
      "Analytical Engines",
    );
    await user.click(screen.getByRole("combobox", { name: "Role" }));
    await user.keyboard("{ArrowDown}{ArrowDown}{Enter}");
    expect(screen.getByRole("combobox", { name: "Role" })).toHaveValue(
      "Engineer",
    );
    await user.click(screen.getByRole("button", { name: "Continue" }));

    await user.click(
      await screen.findByRole("checkbox", { name: /accept the terms/i }),
    );
    await user.click(screen.getByRole("button", { name: "Continue" }));

    expect(await screen.findByText("Analytical Engines")).toBeInTheDocument();
    await user.click(
      screen.getByRole("button", { name: /submit application/i }),
    );

    expect(await screen.findByText("Application sent")).toBeInTheDocument();
    expect(screen.getByText(/thanks, ada lovelace/i)).toBeInTheDocument();
  });
});
