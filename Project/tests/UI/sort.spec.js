import { test, expect } from '@playwright/test';
import { login } from '../../Utils/commonUtils.js';

test.beforeEach(async ({ page }) => {
  await login(page,'standard_user','secret_sauce');
});

test('Sort items by Name (A to Z)', async ({ page }) => {
    //Before sorting, get the names of the items in their original order
    const originalItemNames = await page.$$eval('.inventory_item_name', items => items.map(item => item.textContent.trim()));
    console.log('Original item names:', originalItemNames);

    // Select "Name (A to Z)" from the sort dropdown
    const sortDropdown=await page.locator("//select[@class='product_sort_container']");
    sortDropdown.selectOption('za');
    await page.waitForTimeout(10000); // Wait for sorting to take effect
    await expect(sortDropdown).toHaveValue('za'); // Verify that the dropdown value is set to 'za'

    // After sorting, get the names of the items
    const sortedItemNames = await page.$$eval('.inventory_item_name', items => items.map(item => item.textContent.trim()));
    console.log('Sorted item names:', sortedItemNames);

    const expectedSortedNames = [...sortedItemNames].reverse(); // Reverse the sorted names for Z to A sorting

    await expect(originalItemNames).toEqual(expectedSortedNames);
    console.log('Items are sorted correctly by Name (A to Z).');
});

test('Sort items by Price (Low to High)', async ({ page }) => {
    //Before sorting, get the prices of the items in their original order
    const originalItemPrices = await page.$$eval('.inventory_item_price', items => items.map(item => parseFloat(item.textContent.trim().replace('$', ''))));
    console.log('Original item prices:', originalItemPrices);

    // Select "Price (Low to High)" from the sort dropdown
    const sortDropdown = await page.locator("//select[@class='product_sort_container']");
    sortDropdown.selectOption('lohi');
    await page.waitForTimeout(10000); // Wait for sorting to take effect
    await expect(sortDropdown).toHaveValue('lohi'); // Verify that the dropdown value is set to 'lohi'

    // After sorting, get the prices of the items
    const sortedItemPrices = await page.$$eval('.inventory_item_price', items => items.map(item => parseFloat(item.textContent.trim().replace('$', ''))));
    console.log('Sorted item prices:', sortedItemPrices);

    const expectedSortedPrices = [...originalItemPrices].sort((a, b) => a - b); // Sort prices in ascending order

    await expect(sortedItemPrices).toEqual(expectedSortedPrices);
    console.log('Items are sorted correctly by Price (Low to High).');
});

test('Sort items by Price (High to Low)', async ({ page }) => {
    //Before sorting, get the prices of the items in their original order
    const originalItemPrices = await page.$$eval('.inventory_item_price', items => items.map(item => parseFloat(item.textContent.trim().replace('$', ''))));
    console.log('Original item prices:', originalItemPrices);

    // Select "Price (High to Low)" from the sort dropdown
    const sortDropdown = await page.locator("//select[@class='product_sort_container']");
    sortDropdown.selectOption('hilo');
    await page.waitForTimeout(10000); // Wait for sorting to take effect
    await expect(sortDropdown).toHaveValue('hilo'); // Verify that the dropdown value is set to 'hilo'

    // After sorting, get the prices of the items
    const sortedItemPrices = await page.$$eval('.inventory_item_price', items => items.map(item => parseFloat(item.textContent.trim().replace('$', ''))));
    console.log('Sorted item prices:', sortedItemPrices);

    const expectedSortedPrices = [...originalItemPrices].sort((a, b) => b - a); // Sort prices in descending order
    await expect(sortedItemPrices).toEqual(expectedSortedPrices);
    console.log('Items are sorted correctly by Price (High to Low).');
});