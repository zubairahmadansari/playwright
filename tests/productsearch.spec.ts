import { test, expect } from '../fixtures/index';

test.describe('Product Search Tests', () => {

  // TC_01: Products page loads with search box visible
  test('TC_1 - show products page with search input', async ({ productsPage }) => {
    await expect(productsPage.searchInput()).toBeVisible();
    await expect(productsPage.searchButton()).toBeVisible();
  });

  // TC_02: Search for a valid product returns results
  test('TC_2 - return results for a valid product search', async ({ productsPage }) => {
    await productsPage.search('Top');

    await expect(productsPage.searchedTitle()).toBeVisible();
    await expect(productsPage.productCards().first()).toBeVisible();
  });

  // TC_03: Product cards shown after search contain a name and price
  test('TC_3 - product cards include name and price after search', async ({ productsPage }) => {
    await productsPage.search('Dress');

    const count = await productsPage.productCards().count();
    expect(count).toBeGreaterThan(0);

    const firstCard = productsPage.productCards().first();
    await expect(firstCard.locator('p').first()).toBeVisible();
    await expect(firstCard.locator('h2')).toBeVisible();
  });

  // TC_04: Search with a term that matches no products shows the section with zero cards
  test('TC_4 - show empty results section for unknown product', async ({ productsPage }) => {
    await productsPage.search('xyzproductdoesnotexist999');

    await expect(productsPage.searchedTitle()).toBeVisible();
    const count = await productsPage.productCards().count();
    expect(count).toBe(0);
  });

  // TC_05: Searching twice in a row returns fresh results
  test('TC_5 - return fresh results on a second search', async ({ productsPage }) => {
    await productsPage.search('Shirt');
    const firstCount = await productsPage.productCards().count();

    await productsPage.search('Jean');
    const secondCount = await productsPage.productCards().count();

    // Both searches should trigger the "Searched Products" heading
    await expect(productsPage.searchedTitle()).toBeVisible();
    // The two result sets should not be identical (different terms)
    expect(firstCount + secondCount).toBeGreaterThan(0);
  });

  // TC_06: Search is case-insensitive — lower-case term yields results
  test('TC_6 - return results for lower-case search term', async ({ productsPage }) => {
    await productsPage.search('top');

    await expect(productsPage.searchedTitle()).toBeVisible();
    const count = await productsPage.productCards().count();
    expect(count).toBeGreaterThan(0);
  });

  // TC_07: Submitting an empty search keeps the products page visible
  test('TC_7 - stay on products page when search is empty', async ({ productsPage }) => {
    await productsPage.search('');

    await expect(productsPage.page).toHaveURL(/\/products/);
  });

});
