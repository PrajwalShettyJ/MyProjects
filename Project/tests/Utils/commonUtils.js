import { getValiduser, validPwd } from '../TestData/Datautils.js';

export async function login(page) {
  const validUser = getValiduser();
  await page.goto('https://www.saucedemo.com/');
  await page.fill('#user-name', validUser);
  await page.fill('#password', validPwd);
  await page.click('#login-button');
  // Wait for navigation to inventory page
  await page.waitForURL('**/inventory.html');
}