import {test, expect} from '@playwright/test';

test('validate dropdown and verify the data',async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/dropdown',
        {waitUntil:'domcontentloaded'
        , referer:'https://google.com/'});
        
        await page.locator('#dropdown').click();
await page.selectOption('#dropdown', 'Option 2');



        
})