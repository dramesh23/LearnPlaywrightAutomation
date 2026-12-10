import{test,expect}from'@playwright/test';
import * as allure from 'allure-js-commons';



test('Verify TTA Cart Locked out user',async({page})=>{
    await allure.epic("TTA Cart Epic");
    await allure.severity('critical');



    await page.goto('https://app.thetestingacademy.com/playwright/ttacart/');

    let username =  await page.getByRole('textbox',{name:'Username',exact:true});
    // let username = page.getByPlaceholder('Username',{exact:true});
    await username.fill('locked_out_user');
    let password = page.getByPlaceholder('Password',{exact:true});
    await password.fill('tta_secret');


    let login_button = page.getByRole('button',{name:'Login'});
    await login_button.click();


    let error_msg = await page.getByRole("alert").textContent();
            console.log(error_msg);

            expect(error_msg).toEqual('Epic sadface: Sorry, this user has been locked out.');

            await allure.attachment('page-html',await page.content(),'text/html');

            // await allure.attachment('screenshot',await page.screenshot({path:'screenshot.png'}),'image/png');
});