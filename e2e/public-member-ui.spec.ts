import { test, expect } from "@playwright/test"

test("inbox announcements, faq answers, and password save", async ({ page }) => {
  await page.goto("/inbox")
  await expect(page.getByRole("link", { name: "Programs" })).toBeVisible()
  await expect(page.getByRole("button", { name: "Log In" })).toBeVisible()
  await page.getByRole("tab", { name: "Announcements" }).click()
  await expect(page.getByRole("heading", { name: "Class announcements" })).toBeVisible()
  await expect(page.getByText("No content yet.").first()).toBeVisible()
  await expect(page.getByText("Emily Chan")).toHaveCount(0)

  await page.goto("/faqs?audience=centre")
  await expect(page.getByRole("heading", { name: "Questions from learning centres" })).toBeVisible()
  await page.getByRole("button", { name: "Does ClassZ charge centres?" }).click()
  await expect(page.getByText("Free to list")).toBeVisible()

  await page.goto("/change-password")
  await page.getByPlaceholder("Enter current password").fill("old-password")
  await page.getByPlaceholder("At least 8 characters").fill("new-password")
  await page.getByPlaceholder("Enter the same password").fill("new-password")
  await page.getByRole("button", { name: "Save password" }).click()
  await expect(page).toHaveURL(/\/account\/settings/)
  await expect(page.getByText("Emily Chan")).toHaveCount(0)
  await expect(page.getByRole("link", { name: "Help centre" })).toHaveAttribute("href", "/faqs")

  await page.goto("/account/requests/new")
  await page.getByPlaceholder("e.g. Help with my booking").fill("Help with my booking")
  await page.getByPlaceholder("e.g. I need to change a lesson date.").fill("I need to change a lesson date.")
  await page.getByRole("button", { name: "Submit request" }).click()
  await expect(page).toHaveURL(/\/account\/requests$/)
  await expect(page.getByText("No content yet.")).toBeVisible()
  await expect(page.getByText("CZ-CS-1048")).toHaveCount(0)
})
