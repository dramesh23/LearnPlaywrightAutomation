import { test, expect, Locator } from '@playwright/test';

test('Basic verify how to handle multiple elements ', async ({ page }) => {

    await page.goto("https://app.thetestingacademy.com/playwright/multiple_element_filter");

    const allLinkssText  = await page.locator('a.list-group-item').allInnerTexts();

    console.log(allLinkssText.length);

    for (const link of allLinkssText) {
        console.log(link);
    }

    for(const linktext of allLinkssText){
        if(linktext == 'Forgotten Password'){
            await page.getByText(linktext).first().click();
        }
    }

    const allLinks = await page.locator('a.list-group-item').all();

    for (const link of allLinks) {
        console.log(await link.getAttribute('href'));
    }

})