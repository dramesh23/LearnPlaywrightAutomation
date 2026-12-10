import{test,expect, Locator } from '@playwright/test';

test('Verify free Trial page or wingfiy', async ({page}) => {

    let email  = "abc@gmail.com";
    await page.goto("https://wingify.com/free-trial/",{
        referer: "https://google.com",
        waitUntil: "load"
    });
        let emailInput: Locator = page.locator('#free-trial-step1-email');
        await emailInput.fill(email);

        let domain = email.split('@')[1];

        console.log(domain);

        let checkbox_for_receivecommunication: Locator = page.locator('#free-trial-step1-gdpr-consent-checkboxcu-marketing-consent-checkbox');
        await checkbox_for_receivecommunication.check();

        let checkbox_for_policy_and_terms: Locator = page.locator('#free-trial-step1-gdpr-consent-checkboxcu-gdpr-consent-checkbox');
        await checkbox_for_policy_and_terms.check();


        let submit_button: Locator = page.locator('//span[contains(.,"Create a Free Trial Account")]');
        await submit_button.click();

         let error_message = await page.locator('//form[@name="free-trial-step1"]//div[contains(@class, "invalid-reason")]').innerText();

         console.log(error_message);
        expect(error_message).toContain(domain + " doesn't look like a business domain. Please use your business email.");



})

