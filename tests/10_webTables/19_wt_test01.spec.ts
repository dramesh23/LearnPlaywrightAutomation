import{test,expect} from '@playwright/test';

test('validate vweb tables and verify the data',async({page})=>{
    await page.goto('https://awesomeqa.com/webtable1.html',{waitUntil:'domcontentloaded'
        , referer:'https://awesomeqa.com/webtable1.html'});

        const rows =  await page.locator('table[smmary="Sample Table"] tbody tr');

        const rowCount = await rows.count();
        
        for(let i=0;i<rowCount;i++){
            const rowData = await rows.nth(i).locator('td').allInnerTexts();

            console.log(`Row ${i+1}: ${rowData}`);
    };

})