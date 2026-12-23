import{test,expect} from '@playwright/test';

test('browser stack demo automation' ,async({page})=>{

    await page.goto('https://bstackdemo.com/signin');

    let userName = await page.locator('//div[text() = "Select Username"]');

    await userName.click();

    await page.getByText('demouser',{exact: true}).click();
    
  await page.locator('//div[text()="Select Password"]').click();
  await page.getByText('testingisfun99',{exact: true}).click();
  await page.getByRole('button', { name: 'Log In' }).click();
  await page.locator('[id="1"]').getByText('Add to cart').click();
  await page.getByText('Checkout').click();
  await page.getByRole('textbox', { name: 'First Name' }).fill('deekshitiha demo');
    await page.getByRole('textbox', { name: 'Last Name' }).fill('demo user');
  await page.getByRole('textbox', { name: 'Address' }).fill('197, gkvk, bengaluru');
  await page.getByRole('textbox', { name: 'State/Province' }).fill('karnataka');
  await page.getByRole('textbox', { name: 'Postal Code' }).fill('560064');
  await page.getByRole('button', { name: 'Submit' }).click();

  await page.waitForTimeout(3000);
  await expect(page.locator('[data-test="shipping-address-heading"]')).toBeVisible();


})
