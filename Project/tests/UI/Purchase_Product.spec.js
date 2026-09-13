import { test, expect } from '@playwright/test';
import { login, waitForNetworkIdleSafe } from '../../Utils/commonUtils.js';
import{ getRandomCheckoutData } from '../TestData/Datautils.js';



test('Purchase a product', async ({ page }) => {
    await login(page, 'standard_user', 'secret_sauce');
    await waitForNetworkIdleSafe(page);
    await page.waitForTimeout(2000); // Wait for 2 seconds to ensure the page is fully loaded

    //select the first product
    const firstProduct = await page.locator("//div[@class='inventory_item_img']").first();
    const productName = await page
        .locator('.inventory_item_name')
        .nth(0)
        .innerText();

    console.log(productName);
    await firstProduct.click();
    await waitForNetworkIdleSafe(page);
    await page.waitForTimeout(2000);

    await expect(page.locator("//div[@class='inventory_details_name large_size']")).toBeVisible();
    await expect(page.locator("//div[@class='inventory_details_name large_size']")).toHaveText(productName);
    console.log(`Product name "${productName}" matches the expected name.`);

    await page.locator('//button[@id="add-to-cart"]').click();
    await page.waitForTimeout(2000);
    await page.locator('//a[@class="shopping_cart_link"]').click();
    await waitForNetworkIdleSafe(page);
    await page.waitForTimeout(2000);

    await expect(page.content()).toContain(productName);
    console.log(`Verified that the product "${productName}" is present in the cart.`);
    await page.locator('//button[@id="checkout"]').click();
    await waitForNetworkIdleSafe(page);
    await page.waitForTimeout(2000);

    await page.getByPlaceholder('First Name').fill(getRandomCheckoutData().firstName);
    await page.getByPlaceholder('Last Name').fill(getRandomCheckoutData().lastName);
    await page.getByPlaceholder('Zip/Postal Code').fill(getRandomCheckoutData().zipCode);
    await page.locator('//input[@id="continue"]').click();
    await waitForNetworkIdleSafe(page);
    await page.waitForTimeout(2000);

    await expect(page.content()).toContain(productName);
    console.log(`Verified that the product "${productName}" is present on the checkout overview page.`);

    await page.locator('//button[@id="finish"]').click();
    await waitForNetworkIdleSafe(page);
    await page.waitForTimeout(2000);

    try {
        await expect(page.locator("//h2[@class='complete-header']")).toBeVisible();
        console.log('Purchase completed successfully. Completion header is visible.');
    } catch (error) {
        console.error("Purchase failed");
        throw error;
    }

});