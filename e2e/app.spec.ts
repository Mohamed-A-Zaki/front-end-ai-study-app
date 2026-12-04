import { expect, test } from "@playwright/test";

test.describe("Mono Apps", () => {
  test("creates, toggles, edits, and deletes a task", async ({ page }) => {
    await page.goto("/");
    await expect(
      page.getByRole("heading", { name: /four apps/i }),
    ).toBeVisible();

    await page.getByRole("link", { name: "Tasks", exact: true }).click();
    await expect(page).toHaveURL(/\/tasks$/);
    await expect(
      page.getByRole("heading", { name: /get things done/i }),
    ).toBeVisible();

    await page.getByLabel("Task title").fill("Write e2e tests");
    await page.getByRole("button", { name: /add task/i }).click();
    await expect(page.getByText("Write e2e tests", { exact: true })).toBeVisible();
    await expect(page.getByText("Task added")).toBeVisible();

    const checkbox = page.getByRole("checkbox", {
      name: /write e2e tests/i,
    });
    await checkbox.check();
    await expect(checkbox).toBeChecked();
    await expect(page.getByText("Task completed")).toBeVisible();

    await page
      .getByRole("button", { name: /edit "write e2e tests"/i })
      .click();
    const editInput = page.getByLabel("Edit task title");
    await editInput.fill("Write better e2e tests");
    await page.getByRole("button", { name: /save changes/i }).click();
    await expect(page.getByText("Write better e2e tests", { exact: true })).toBeVisible();
    await expect(page.getByText("Task updated")).toBeVisible();

    await page
      .getByRole("button", { name: /delete "write better e2e tests"/i })
      .click();
    await page
      .getByRole("dialog")
      .getByRole("button", { name: "Delete task" })
      .click();
    await expect(page.getByText("Nothing here yet.")).toBeVisible();
    await expect(page.getByText("Task deleted")).toBeVisible();
  });

  test("keeps tasks when navigating between routes", async ({ page }) => {
    await page.goto("/tasks");

    await page.getByLabel("Task title").fill("Persist across routes");
    await page.getByRole("button", { name: /add task/i }).click();
    await expect(page.getByText("Persist across routes", { exact: true })).toBeVisible();

    await page.getByRole("link", { name: /mono apps/i }).click();
    await expect(page).toHaveURL(/\/$/);

    await page.getByRole("link", { name: "Tasks", exact: true }).click();
    await expect(page.getByText("Persist across routes", { exact: true })).toBeVisible();
  });

  test("creates, searches, pins, edits, and deletes a note", async ({
    page,
  }) => {
    await page.goto("/notes");
    await expect(
      page.getByRole("heading", { name: /keep it noted/i }),
    ).toBeVisible();

    await page.getByRole("button", { name: "New note" }).click();
    await page.getByLabel("Note title").fill("Shopping list");
    await page.getByLabel("Note body").fill("Milk and eggs");
    await page.getByRole("button", { name: "Add note" }).click();
    await expect(page.getByText("Shopping list", { exact: true })).toBeVisible();
    await expect(page.getByText("Note created").first()).toBeVisible();

    await page.getByRole("button", { name: "New note" }).click();
    await page.getByLabel("Note title").fill("Trip plan");
    await page.getByLabel("Note body").fill("Book flights");
    await page.getByRole("button", { name: "Add note" }).click();
    await expect(page.getByText("Trip plan", { exact: true })).toBeVisible();

    await page.getByLabel("Search notes").fill("milk");
    await expect(page.getByText("Shopping list", { exact: true })).toBeVisible();
    await expect(page.getByText("Trip plan", { exact: true })).toHaveCount(0);
    await page.getByRole("button", { name: "Clear search" }).click();

    await page
      .getByRole("button", { name: /pin "shopping list"/i })
      .click();
    await expect(
      page.getByRole("heading", { name: "Pinned" }),
    ).toBeVisible();
    await expect(page.getByText("Note pinned")).toBeVisible();

    await page
      .getByRole("button", { name: /edit "shopping list"/i })
      .click();
    await page.getByLabel("Note title").fill("Groceries");
    await page.getByRole("button", { name: /save changes/i }).click();
    await expect(page.getByText("Groceries", { exact: true })).toBeVisible();
    await expect(page.getByText("Note updated")).toBeVisible();

    await page.getByRole("button", { name: /delete "groceries"/i }).click();
    await page
      .getByRole("dialog")
      .getByRole("button", { name: "Delete note" })
      .click();
    await expect(page.getByText("Groceries", { exact: true })).toHaveCount(0);
    await expect(page.getByText("Trip plan", { exact: true })).toBeVisible();
    await expect(page.getByText("Note deleted")).toBeVisible();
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
    await expect(page.getByText("Application submitted")).toBeVisible();
    await expect(page.getByText(/thanks, ada lovelace/i)).toBeVisible();
  });

  test("renders dashboard charts and loads sample data", async ({ page }) => {
    await page.goto("/dashboard");

    await expect(
      page.getByRole("heading", { name: /see the big picture/i }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /task completion/i }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /note library/i }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /workspace totals/i }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /note activity/i }),
    ).toBeVisible();
    await expect(page.locator("svg.recharts-surface").first()).toBeVisible();

    await page.getByRole("button", { name: /load sample data/i }).click();
    await expect(page.getByText("Sample data loaded")).toBeVisible();
    await expect(
      page.getByRole("button", { name: /load sample data/i }),
    ).toBeDisabled();
  });

  test("filters the full-screen admin tables and loads sample data", async ({
    page,
  }) => {
    await page.goto("/admin");

    await expect(
      page.getByRole("heading", { name: /workspace overview/i }),
    ).toBeVisible();
    await expect(page.getByRole("button", { name: "Tasks" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Tasks" })).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Task completion" }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Workspace details" }),
    ).toBeVisible();
    await expect(page.getByRole("heading", { name: "Members" })).toBeVisible();
    await expect(
      page.getByText("Ada Lovelace", { exact: true }),
    ).toBeVisible();
    await expect(page.getByText("No tasks yet.")).toBeVisible();

    await page.getByRole("button", { name: /load sample data/i }).click();
    await expect(page.getByText("Sample data loaded")).toBeVisible();
    await expect(
      page.getByText("Review dashboard charts", { exact: true }),
    ).toBeVisible();

    await page.getByLabel("Search members").fill("grace");
    await expect(page.getByText("Grace Hopper", { exact: true })).toBeVisible();
    await expect(page.getByText("Ada Lovelace", { exact: true })).toHaveCount(0);
    await page
      .getByRole("button", { name: "Open actions for Grace Hopper" })
      .click();
    await expect(page.getByRole("menuitem", { name: "View tasks" })).toBeVisible();
    await page.keyboard.press("Escape");

    await page.getByRole("button", { name: "Open user menu" }).click();
    await expect(page.getByRole("menuitem", { name: "Dashboard" })).toBeVisible();
    await expect(page.getByRole("menuitem", { name: "Tasks app" })).toBeVisible();
    await page.keyboard.press("Escape");

    await page.getByLabel("Search tasks").fill("release");
    await expect(
      page.getByText("Write release notes", { exact: true }),
    ).toBeVisible();
    await expect(
      page.getByText("Review dashboard charts", { exact: true }),
    ).toHaveCount(0);

    await page.getByRole("button", { name: "Reset" }).first().click();
    await expect(
      page.getByText("Review dashboard charts", { exact: true }),
    ).toBeVisible();

    await page.getByLabel("Search notes").fill("chart");
    await expect(
      page.getByText("Chart ideas", { exact: true }),
    ).toBeVisible();
    await expect(page.getByText("Meeting notes", { exact: true })).toHaveCount(
      0,
    );
  });

  test("renders the 404 page for unknown routes", async ({ page }) => {
    await page.goto("/does-not-exist");

    await expect(page.getByText("404")).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /route not found/i }),
    ).toBeVisible();
  });
});
