import { test, expect } from '../fixtures/index';
import { validUser, testCard } from '../testdata/users';

async function loginAndAddToCart(loginPage: any, checkoutPage: any) {
  await loginPage.goto();
  await loginPage.login(validUser.email, validUser.password);
  await checkoutPage.page.goto('/products');
  await checkoutPage.page.waitForSelector('.productinfo');
  await checkoutPage.page.locator('.productinfo a.add-to-cart').first().click();
  await checkoutPage.page.locator('.modal.show a[href="/view_cart"]').click();
  await checkoutPage.page.waitForURL('**/view_cart');
}

test.describe('Order Placement Validation', () => {

  // TC_01: Guest user clicking "Register / Login" in guest checkout modal navigates to /login
  test('TC_1 - guest modal Register/Login link navigates to login page', async ({ checkoutPage }) => {
    await checkoutPage.page.goto('/products');
    await checkoutPage.page.waitForSelector('.productinfo');
    await checkoutPage.page.locator('.productinfo a.add-to-cart').first().click();
    await checkoutPage.page.locator('.modal.show a[href="/view_cart"]').click();
    await checkoutPage.page.waitForURL('**/view_cart');

    await checkoutPage.proceedToCheckout();
    await checkoutPage.guestModalLoginLink().click();

    await expect(checkoutPage.page).toHaveURL(/\/login/);
  });

  // TC_02: Two different products added to cart both appear in checkout order summary
  test('TC_2 - two products added both appear in checkout order summary', async ({ loginPage, checkoutPage }) => {
    await loginPage.goto();
    await loginPage.login(validUser.email, validUser.password);
    await checkoutPage.page.goto('/products');
    await checkoutPage.page.waitForSelector('.productinfo');

    await checkoutPage.page.locator('.productinfo a.add-to-cart').nth(0).click();
    await checkoutPage.page.locator('.modal.show button:has-text("Continue Shopping")').click();
    await checkoutPage.page.locator('.modal.show').waitFor({ state: 'hidden' });

    await checkoutPage.page.locator('.productinfo a.add-to-cart').nth(1).click();
    await checkoutPage.page.locator('.modal.show a[href="/view_cart"]').click();
    await checkoutPage.page.waitForURL('**/view_cart');

    await checkoutPage.proceedToCheckout();

    const count = await checkoutPage.orderItemsTable().count();
    expect(count).toBeGreaterThanOrEqual(2);
  });

  // TC_03: Empty order comment field still allows proceeding to payment page
  test('TC_3 - empty order comment still proceeds to payment', async ({ loginPage, checkoutPage }) => {
    await loginAndAddToCart(loginPage, checkoutPage);
    await checkoutPage.proceedToCheckout();

    await checkoutPage.placeOrder();

    await expect(checkoutPage.page).toHaveURL(/\/payment/);
  });

  // TC_04: "Pay and Confirm Order" button is correctly labelled on payment page
  test('TC_4 - Pay and Confirm Order button is labelled correctly', async ({ loginPage, checkoutPage }) => {
    await loginAndAddToCart(loginPage, checkoutPage);
    await checkoutPage.proceedToCheckout();
    await checkoutPage.placeOrder();

    await expect(checkoutPage.payButton()).toBeVisible();
    await expect(checkoutPage.payButton()).toHaveText('Pay and Confirm Order');
  });

  // TC_05: Order confirmation page shows Congratulations success message after valid payment
  test('TC_5 - order confirmation shows Congratulations success message', async ({ loginPage, checkoutPage }) => {
    await loginAndAddToCart(loginPage, checkoutPage);
    await checkoutPage.proceedToCheckout();
    await checkoutPage.placeOrder();
    await checkoutPage.fillPayment(testCard);
    await checkoutPage.submitPayment();

    await expect(checkoutPage.orderSuccessMsg()).toBeVisible();
  });

  // TC_06: Order confirmation URL contains a numeric order ID (/payment_done/:id)
  test('TC_6 - order confirmation URL contains numeric order ID', async ({ loginPage, checkoutPage }) => {
    await loginAndAddToCart(loginPage, checkoutPage);
    await checkoutPage.proceedToCheckout();
    await checkoutPage.placeOrder();
    await checkoutPage.fillPayment(testCard);
    await checkoutPage.submitPayment();

    await expect(checkoutPage.page).toHaveURL(/\/payment_done\/\d+/);
  });

  // TC_07: Continue button on order confirmation navigates back to home page
  test('TC_7 - Continue button on confirmation navigates to home page', async ({ loginPage, checkoutPage }) => {
    await loginAndAddToCart(loginPage, checkoutPage);
    await checkoutPage.proceedToCheckout();
    await checkoutPage.placeOrder();
    await checkoutPage.fillPayment(testCard);
    await checkoutPage.submitPayment();
    await checkoutPage.continueBtn().click();

    await expect(checkoutPage.page).toHaveURL('https://automationexercise.com/');
  });

  // TC_08: Checkout page displays a grand total price for the order
  test('TC_8 - checkout page shows order grand total price', async ({ loginPage, checkoutPage }) => {
    await loginAndAddToCart(loginPage, checkoutPage);
    await checkoutPage.proceedToCheckout();

    await expect(checkoutPage.checkoutTotalPrice()).toBeVisible();
  });

  // TC_09: Delivery address on checkout is populated with user account details
  test('TC_9 - delivery address is populated with user account details', async ({ loginPage, checkoutPage }) => {
    await loginAndAddToCart(loginPage, checkoutPage);
    await checkoutPage.proceedToCheckout();

    const addressText = await checkoutPage.deliveryAddress().textContent();
    expect(addressText?.trim().length).toBeGreaterThan(10);
  });

});
