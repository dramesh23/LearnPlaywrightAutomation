import {chromium,Browser, BrowserContext, Page} from 'playwright';
async function run() {
    let browser: Browser = await chromium.launch({headless: false});
    let adminContext: BrowserContext = await browser.newContext();
    let adminPage: Page = await adminContext.newPage();
    await adminPage.goto('https://app.vwocom/logn');
    console.log('Admin logged in');
// cleanup in reverses order of creation
    await adminPage.close();
    await adminContext.close();
    await browser.close();
}
run();