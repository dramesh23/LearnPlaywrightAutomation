import {chromium} from 'playwright';

async function multiUserTest() {
    let browser = await chromium.launch({headless: false});
    let adminContext = await browser.newContext();
    let page = await adminContext.newPage();
    await page.goto('https://app.vwocom/logn');
    console.log('Admin logged in');


    let viewerContext = await browser.newContext();
    let viewerPage = await viewerContext.newPage();
    await viewerPage.goto('https://app.vwocom/logn');
    console.log('Viewer logged in');


}
multiUserTest();