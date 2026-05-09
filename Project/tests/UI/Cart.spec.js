import { test, expect } from '@playwright/test';
import { login } from '../Utils/commonUtils.js';

test.beforeEach(async ({ page }) => {
  await login(page);
});

test('Add item to cart ', async ({ page }) => {
  await expect(page.getByText('Swag Labs')).toBeVisible();
  const firstItem = page.locator('.inventory_item').first();
  const firstItemName = await firstItem.locator('.inventory_item_name').textContent();
  await firstItem.locator('button').click();
  console.log(`Added item "${firstItemName}" to the cart.`);

  await page.click('.shopping_cart_link');

  const cartItemName = await page.locator(".inventory_item_name").textContent();
  console.log(`Item in cart: ${cartItemName}`);
  await expect(cartItemName).toBe(firstItemName);
  console.log(`Verified that the correct item "${cartItemName}" is in the cart.`);
});
