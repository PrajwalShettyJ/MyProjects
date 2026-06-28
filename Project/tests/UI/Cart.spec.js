import { test, expect } from '@playwright/test';
import { login } from '../../Utils/commonUtils.js';

test.beforeEach(async ({ page }) => {
  await login(page,'standard_user','secret_sauce');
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

test('Remove item from cart', async ({ page }) => {

  // Add first item
  const firstItem = page.locator('.inventory_item').first();
  await firstItem.locator('button').click();

  // Add last item
  const lastItem = page.locator('.inventory_item').last();
  await lastItem.locator('button').click();
  await page.waitForTimeout(2000);

  // Open cart
  await page.click('.shopping_cart_link');
  await page.waitForTimeout(2000);


  // Print cart items before removal
  const cartItemsBefore = await page.locator('.cart_item').count();
  console.log(`Number of items in cart before removal: ${cartItemsBefore}`);

  for (let i = 0; i < cartItemsBefore; i++) {
    const cartItemName = await page.locator('.inventory_item_name').nth(i).textContent();
    console.log(`Item in cart before removal: ${cartItemName}`);
  }

  // Remove all items
  const removeButtons = page.locator('button:has-text("Remove")');
  const removeCount = await removeButtons.count();


  for (let i = 0; i < removeCount; i++) {
    await removeButtons.first().click();
  }
  await page.waitForTimeout(2000);


  // Validate cart is empty
  await expect(page.locator('.cart_item')).toHaveCount(0);

  console.log('Verified that the cart is empty after removing all items.');
});