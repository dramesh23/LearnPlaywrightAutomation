//task- https://app.winigfiy.com/, enter the username and password and click on login button, 
// verify error message is displayed for invalid credentials 

import { test, expect, Locator } from '@playwright/test';

test('Verify the error message in wingify project', async ({ page }) => {
    await page.goto('https://app.wingify.com/#/login');
    let usernameInput: Locator = page.locator('#login-username');

    await usernameInput.fill('abc@gmail.com');

    //css selector -> id -> #value

    let passwordInput: Locator = page.locator('#login-password');
    await passwordInput.fill('abc123');

    // await page.pause();

    let loginButton: Locator = page.locator('#js-login-btn');
    await loginButton.click();

        await page.waitForTimeout(3000);
        
    let errorMessage = await page.locator('#js-notification-box-msg').innerText();

   

     expect(errorMessage).toContain('Your email, password, IP address or location did not match');


})