import{test, expect} from '@playwright/test';

test('validate web tables and verify the data',async({page})=>{
    await page.goto('https://app.thetestingacademy.com/playwright/webtable',
        
        {waitUntil:'domcontentloaded'
        , referer:'https://google.com/'});

        await page.locator("//td[text()='Rohan.Mehta']/preceding-sibling::td/input").click();

////td[text()='Rohan.Mehta']/preceding-sibling::td/input

     
    })