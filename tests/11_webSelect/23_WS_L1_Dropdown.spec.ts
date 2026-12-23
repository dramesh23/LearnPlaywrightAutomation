import {test, expect} from '@playwright/test';

test('validate dropdown and verify the data',async({page})=>{
    await page.goto('https://app.thetestingacademy.com/playwright/tables/dropdowns',
        {waitUntil:'domcontentloaded'
        , referer:'https://google.com/'});
        
        await page.getByTestId('lang-trigger').click();
        await page.getByRole('option', { name: 'JavaScript' , exact: true }).click();

        await page.getByTestId('experience-trigger').click();
        await page.getByRole('option', { name: 'Mid-level (4-6 years)' , exact: true }).click();
        


        
})