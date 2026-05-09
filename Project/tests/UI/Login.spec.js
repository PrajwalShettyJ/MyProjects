import { test, expect } from '@playwright/test';
import { getValiduser, validPwd, getInvaliduser, getInvalidpwd } from '../TestData/Datautils.js';

let validUser,invalidUser,invalidPwd;

test.beforeEach(() => {
  validUser = getValiduser();
  invalidUser = getInvaliduser();
  invalidPwd = getInvalidpwd();
});


test('Successful Login', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');

    await page.fill('#user-name', validUser);
    console.log(validUser);
    await page.fill('#password', validPwd);
    await page.click('#login-button');

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.locator('.title')).toHaveText('Products');
    console.log(`Successfully logged in with username: "${validUser}" and password: "${validPwd}"`);
});

test('Failed Login with Invalid Credentials', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');

    await page.fill('#user-name', invalidUser);
    await page.fill('#password', invalidPwd);
    await page.click('#login-button');

    await expect(page.locator('//h3[contains(text(), "Username and password do not match any user")]')).toBeVisible();
    console.log(`Attempted login with username: "${invalidUser}" and password: "${invalidPwd}"`);
});