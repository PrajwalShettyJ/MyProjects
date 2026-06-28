
import { getValiduser, validPwd } from '../tests/TestData/Datautils.js';

export async function login(page, username, password) {
    await page.goto('https://www.saucedemo.com/');
    await page.locator('#user-name').fill(username);
    await page.locator('#password').fill(password);
    await page.locator('#login-button').click();
}