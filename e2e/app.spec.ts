import { expect, test } from "@playwright/test";

test.describe("Mono Apps", () => {
  test("creates, toggles, edits, and deletes a task", async ({ page }) => {
    await page.goto("/");
    await expect(
      page.getByRole("heading", { name: /two apps/i }),
    ).toBeVisible();

    await page.getByRole("link", { name: "Tasks", exact: true }).click();
    await expect(page).toHaveURL(/\/tasks$/);
    await expect(
      page.getByRole("heading", { name: /get things done/i }),
    ).toBeVisible();

    await page.getByLabel("Task title").fill("Write e2e tests");
    await page.getByRole("button", { name: /add task/i }).click();
    await expect(page.getByText("Write e2e tests")).toBeVisible();

    const checkbox = page.getByRole("checkbox", {
      name: /write e2e tests/i,
    });
    await checkbox.check();
    await expect(checkbox).toBeChecked();

    await page
      .getByRole("button", { name: /edit "write e2e tests"/i })
      .click();
    const editInput = page.getByLabel("Edit task title");
    await editInput.fill("Write better e2e tests");
    await page.getByRole("button", { name: /save changes/i }).click();
    await expect(page.getByText("Write better e2e tests")).toBeVisible();

    await page
      .getByRole("button", { name: /delete "write better e2e tests"/i })
      .click();
    await page
      .getByRole("dialog")
      .getByRole("button", { name: "Delete task" })
      .click();
    await expect(page.getByText("Nothing here yet.")).toBeVisible();
  });

  test("keeps tasks when navigating between routes", async ({ page }) => {
    await page.goto("/tasks");

    await page.getByLabel("Task title").fill("Persist across routes");
    await page.getByRole("button", { name: /add task/i }).click();
    await expect(page.getByText("Persist across routes")).toBeVisible();

    await page.getByRole("link", { name: /mono apps/i }).click();
    await expect(page).toHaveURL(/\/$/);

    await page.getByRole("link", { name: "Tasks", exact: true }).click();
    await expect(page.getByText("Persist across routes")).toBeVisible();
  });

  test("validates and submits the multi-step form", async ({ page }) => {
    await page.goto("/multi-step");

    await page.getByRole("button", { name: "Continue" }).click();
    await expect(page.getByText("Enter your full name")).toBeVisible();
    await expect(page.getByText("Enter a valid email address")).toBeVisible();

    await page.getByLabel("Full name").fill("Ada Lovelace");
    await page.getByLabel("Email").fill("ada@example.com");
    await page.getByLabel("Password", { exact: true }).fill("Password1");
    await page.getByLabel("Confirm password").fill("Password1");
    await page.getByRole("button", { name: "Continue" }).click();

    await page.getByLabel("Company or team").fill("Analytical Engines");
    await page.getByRole("combobox", { name: "Role" }).click();
    await page.getByRole("option", { name: "Engineer" }).click();
    await page.getByRole("button", { name: "Continue" }).click();

    await page
      .getByRole("checkbox", { name: /accept the terms/i })
      .check();
    await page.getByRole("button", { name: "Continue" }).click();

    await expect(page.getByText("Analytical Engines")).toBeVisible();
    await page.getByRole("button", { name: /submit application/i }).click();

    await expect(
      page.getByRole("heading", { name: "Application sent" }),
    ).toBeVisible();
    await expect(page.getByText(/thanks, ada lovelace/i)).toBeVisible();
  });

  test("renders the 404 page for unknown routes", async ({ page }) => {
    await page.goto("/does-not-exist");

    await expect(page.getByText("404")).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /route not found/i }),
    ).toBeVisible();
  });
});
