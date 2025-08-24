import { test, expect } from '@playwright/test';

test('Search T-shirts and verify Faded Short Sleeve T-shirts appears', async ({ page }) => {
  // Step 1: Navigate to the site
  await page.goto('http://www.automationpractice.pl/index.php', { waitUntil: 'domcontentloaded' });

  // Step 2: Search for "T-shirts"
  const searchInput = page.getByRole('textbox', { name: 'Search' });
  await searchInput.fill('T-shirts');
  await page.getByRole('button', { name: '' }).click();

  // Step 3: Verify the product is in the results (unique locator)
  const resultsList = page.locator('ul#product_list, ul.product_list, .product_list');
  const productLink = resultsList.locator('a.product-name', { hasText: 'Faded Short Sleeve T-shirts' });
  await expect(productLink.first()).toBeVisible();
});

test('Search Casual dresses, click Printed Dress, verify details page', async ({ page }) => {
  // Step 1: Navigate to the site
  await page.goto('http://www.automationpractice.pl/index.php', { waitUntil: 'domcontentloaded' });

  // Step 2: Search for "Casual dresses"
  const searchInput = page.getByRole('textbox', { name: 'Search' });
  await searchInput.fill('Casual dresses');
  await page.getByRole('button', { name: '' }).click();

  // Step 3: Click on 'Printed Dress' from the list
  const resultsList = page.locator('ul#product_list, ul.product_list, .product_list');
  const printedDressLink = resultsList.locator('a.product-name', { hasText: 'Printed Dress' });
  await expect(printedDressLink.first()).toBeVisible();
  await printedDressLink.first().click();

  // Step 4: Verify landing page contains unique "Printed Dress" title and "Back to Search results" link
  await expect(page.getByRole('heading', { name: 'Printed Dress' })).toBeVisible();
  await expect(page.getByRole('link', { name: /Back to Search results for "Casual dresses"/i })).toBeVisible();
});


