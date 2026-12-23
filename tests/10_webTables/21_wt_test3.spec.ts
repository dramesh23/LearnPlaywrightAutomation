import { test, expect, type Page, type Locator } from '@playwright/test';

async function findByName(page: Page, name: string): Promise<Locator> {
     while(true){
                
                const row = await page.locator('#employees-table tr').filter({hasText:name});

                if(await row.count()){
                    return row;
                }

                const next  = page.getByTestId('next-page');

                if(await next.isDisabled()){
                    throw new Error(`Row not found`);

                }

                await next.click();
        }
}

test('validate web tables and verify the data',async({page})=>{
    await page.goto('https://app.thetestingacademy.com/playwright/tables/webtable',
        {waitUntil:'domcontentloaded'
        , referer:'https://google.com/'});

        let name:string = 'Luca Greco';
        
       const row = await findByName(page, name);

        const email = await row.locator('td[data-col="email"]').innerText();
        const country = await row.locator('td[data-col="country"]').innerText();
})