import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://app.thetestingacademy.com/playwright/multiple_element_filter');
  let studentEmail = await page.locator("#email");
  await studentEmail.fill("deekshithar@gmail.com");

  let studentPassword = await page.locator("#password");
    await studentPassword.fill("lavith123");

    let studentLoginButton = await page.locator("#login-button");
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('lavith123');
  await page.getByTestId('login-button').click();
});