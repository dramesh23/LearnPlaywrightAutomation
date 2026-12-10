import{test,  expect , Locator} from '@playwright/test';

test('Verify Make Appointment is present on new page', async ({page}) => {

    await page.goto("https://katalon-demo-cura.herokuapp.com/",{
        referer: "https://google.com",
        waitUntil: "load"
    });

    let make_appointment_button: Locator = page.locator('//a[@id="btn-make-appointment"]');

    make_appointment_button.click();

    let username_input: Locator = page.locator('//input[@id="txt-username"]');

    username_input.fill("John Doe");

    let password_input: Locator = page.locator('//input[@id="txt-password"]');

    password_input.fill("ThisIsNotAPassword");

    let login_button: Locator = page.locator('//button[@id="btn-login"]');

    login_button.click();

    await page.waitForLoadState('load');

    let make_appointment_page_header: Locator = page.locator('//h2');

    // let header_text = await make_appointment_page_header.textContent();

    await expect(make_appointment_page_header).toHaveText("Make Appointment");

    });