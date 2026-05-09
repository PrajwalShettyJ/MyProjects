
import { getValiduser, validPwd } from '../tests/TestData/Datautils.js';

export async function login(page) {
  const userName = getValiduser();

  await page.goto('https://www.saucedemo.com/');
  await page.fill('#user-name', userName);
  await page.fill('#password', validPwd);
  await page.click('#login-button');
}
