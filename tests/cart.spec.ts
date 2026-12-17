import { test, expect } from '../fixtures/index';

test.describe('Add/Remove Products from Cart Tests', () => {

  // TC_01: Modal appears with correct message after adding a product
  test('TC_1 - show "Added!" modal after adding a product to cart', async ({ cartPage }) => {
    await cartPage.gotoProducts();
    await cartPage.addProduct(0);

    await expect(cartPage.modal()).toBeVisible();
    await expect(cartPage.modalMessage()).toContainText('Your product has been added to cart.');
    await expect(cartPage.viewCartInModal()).toBeVisible();
    await expect(cartPage.continueShoppingBtn()).toBeVisible();
  });

  // TC_02: Added product appears in the cart
  test('TC_2 - product appears in cart after adding', async ({ cartPage }) => {
    await cartPage.gotoProducts();
    await cartPage.addProductAndViewCart(0);

    await expect(cartPage.page).toHaveURL(/\/view_cart/);
    const count = await cartPage.cartRows().count();
    expect(count).toBeGreaterThan(0);
  });

  // TC_03: Cart shows correct product name, price, and quantity
  test('TC_3 - cart row shows product name, price, and quantity', async ({ cartPage }) => {
    await cartPage.gotoProducts();
    await cartPage.addProductAndViewCart(0);

    await expect(cartPage.cartProductNames().first()).toBeVisible();
    await expect(cartPage.cartPrices().first()).toBeVisible();
    await expect(cartPage.cartQuantities().first()).toHaveText('1');
  });

  // TC_04: Add two different products — both appear in the cart
  test('TC_4 - two products added separately both appear in cart', async ({ cartPage }) => {
    await cartPage.gotoProducts();
    await cartPage.addProductAndContinue(0);
    await cartPage.addProductAndViewCart(1);

    const count = await cartPage.cartRows().count();
    expect(count).toBeGreaterThanOrEqual(2);
  });

  // TC_05: Remove a product from the cart
  test('TC_5 - remove a product from the cart', async ({ cartPage }) => {
    await cartPage.gotoProducts();
    await cartPage.addProductAndViewCart(0);

    const beforeCount = await cartPage.cartRows().count();
    await cartPage.removeProduct(0);
    await cartPage.page.waitForTimeout(1000);
    const afterCount = await cartPage.cartRows().count();

    expect(afterCount).toBeLessThan(beforeCount);
  });

  // TC_06: Add two products and remove one — only one remains
  test('TC_6 - add two products and remove one leaves one in cart', async ({ cartPage }) => {
    await cartPage.gotoProducts();
    await cartPage.addProductAndContinue(0);
    await cartPage.addProductAndViewCart(1);

    await cartPage.removeProduct(0);
    await cartPage.page.waitForTimeout(1000);

    const count = await cartPage.cartRows().count();
    expect(count).toBe(1);
  });

  // TC_07: Cart is empty after removing all products
  test('TC_7 - cart is empty after removing all products', async ({ cartPage }) => {
    await cartPage.gotoProducts();
    await cartPage.addProductAndViewCart(0);

    await cartPage.removeProduct(0);
    await cartPage.page.waitForTimeout(1000);

    const count = await cartPage.cartRows().count();
    expect(count).toBe(0);
  });

  // TC_08: Continue Shopping button keeps user on the products page
  test('TC_8 - Continue Shopping button returns to products page', async ({ cartPage }) => {
    await cartPage.gotoProducts();
    await cartPage.addProductAndContinue(0);

    await expect(cartPage.page).toHaveURL(/\/products/);
  });

  // TC_09: View Cart link in modal navigates to /view_cart
  test('TC_9 - View Cart link in modal navigates to cart page', async ({ cartPage }) => {
    await cartPage.gotoProducts();
    await cartPage.addProduct(0);
    await cartPage.viewCartInModal().click();

    await expect(cartPage.page).toHaveURL(/\/view_cart/);
  });

});
