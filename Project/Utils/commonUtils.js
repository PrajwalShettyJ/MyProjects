
import { getValiduser, validPwd } from '../TestData/Datautils.js';

export async function login(page) {
  const userName = getValiduser();

  await page.goto('https://www.saucedemo.com/');
  await page.fill('#user-name', userName);
  await page.fill('#password', validPwd);
  await page.click('#login-button');
}

export async function waitForNetworkIdleSafe(page, timeout = 30000) {
    try {
        await page.waitForLoadState('networkidle', { timeout });
    } catch (error) {
        console.log(`Network idle timeout after ${timeout}ms. Continuing...`);
    }
}