import { test, expect } from '../fixtures/index';
import { validUser, testCard } from '../testdata/users';

// Helper: login then add first product and go to cart
async function loginAndAddToCart(loginPage: any, checkoutPage: any) {
  await loginPage.goto();
  await loginPage.login(validUser.email, validUser.password);
  await checkoutPage.page.goto('/products');
  await checkoutPage.page.waitForSelector('.productinfo');
  await checkoutPage.page.locator('.productinfo a.add-to-cart').first().click();
  await checkoutPage.page.locator('.modal.show a[href="/view_cart"]').click();
  await checkoutPage.page.waitForURL('**/view_cart');
}

test.describe('Checkout Flow Tests', () => {

  // TC_01: Guest user sees login prompt when clicking Proceed To Checkout
  test('TC_1 - guest user sees login modal on checkout', async ({ checkoutPage }) => {
    await checkoutPage.page.goto('/products');
    await checkoutPage.page.waitForSelector('.productinfo');
    await checkoutPage.page.locator('.productinfo a.add-to-cart').first().click();
    await checkoutPage.page.locator('.modal.show a[href="/view_cart"]').click();
    await checkoutPage.page.waitForURL('**/view_cart');

    await checkoutPage.proceedToCheckout();

    await expect(checkoutPage.guestModal()).toBeVisible();
    await expect(checkoutPage.guestModalLoginLink()).toBeVisible();
  });

  // TC_02: Guest modal has "Continue On Cart" button
  test('TC_2 - guest modal has Continue On Cart option', async ({ checkoutPage }) => {
    await checkoutPage.page.goto('/products');
    await checkoutPage.page.waitForSelector('.productinfo');
    await checkoutPage.page.locator('.productinfo a.add-to-cart').first().click();
    await checkoutPage.page.locator('.modal.show a[href="/view_cart"]').click();
    await checkoutPage.page.waitForURL('**/view_cart');

    await checkoutPage.proceedToCheckout();
    await expect(checkoutPage.continueOnCartBtn()).toBeVisible();
  });

  // TC_03: Logged-in user is taken to /checkout on proceeding
  test('TC_3 - logged-in user reaches checkout page', async ({ loginPage, checkoutPage }) => {
    await loginAndAddToCart(loginPage, checkoutPage);
    await checkoutPage.proceedToCheckout();

    await expect(checkoutPage.page).toHaveURL(/\/checkout/);
  });

  // TC_04: Checkout page shows delivery address
  test('TC_4 - checkout page shows delivery address', async ({ loginPage, checkoutPage }) => {
    await loginAndAddToCart(loginPage, checkoutPage);
    await checkoutPage.proceedToCheckout();

    await expect(checkoutPage.deliveryAddress()).toBeVisible();
  });

  // TC_05: Checkout page shows billing address
  test('TC_5 - checkout page shows billing address', async ({ loginPage, checkoutPage }) => {
    await loginAndAddToCart(loginPage, checkoutPage);
    await checkoutPage.proceedToCheckout();

    await expect(checkoutPage.billingAddress()).toBeVisible();
  });

  // TC_06: Order summary on checkout shows added product(s)
  test('TC_6 - checkout page shows order summary with products', async ({ loginPage, checkoutPage }) => {
    await loginAndAddToCart(loginPage, checkoutPage);
    await checkoutPage.proceedToCheckout();

    const count = await checkoutPage.orderItemsTable().count();
    expect(count).toBeGreaterThan(0);
  });

  // TC_07: User can add an order comment and proceed to payment
  test('TC_7 - order comment accepted and Place Order leads to payment page', async ({ loginPage, checkoutPage }) => {
    await loginAndAddToCart(loginPage, checkoutPage);
    await checkoutPage.proceedToCheckout();
    await checkoutPage.fillComment('Please deliver between 9am-5pm.');
    await checkoutPage.placeOrder();

    await expect(checkoutPage.page).toHaveURL(/\/payment/);
  });

  // TC_08: Payment page shows all required card input fields
  test('TC_8 - payment page shows all card input fields', async ({ loginPage, checkoutPage }) => {
    await loginAndAddToCart(loginPage, checkoutPage);
    await checkoutPage.proceedToCheckout();
    await checkoutPage.placeOrder();

    await expect(checkoutPage.nameOnCard()).toBeVisible();
    await expect(checkoutPage.cardNumber()).toBeVisible();
    await expect(checkoutPage.cvc()).toBeVisible();
    await expect(checkoutPage.expiryMonth()).toBeVisible();
    await expect(checkoutPage.expiryYear()).toBeVisible();
    await expect(checkoutPage.payButton()).toBeVisible();
  });

  // TC_09: Completing payment with valid card details shows order confirmation
  test('TC_9 - valid payment details show Order Placed confirmation', async ({ loginPage, checkoutPage }) => {
    await loginAndAddToCart(loginPage, checkoutPage);
    await checkoutPage.proceedToCheckout();
    await checkoutPage.placeOrder();
    await checkoutPage.fillPayment(testCard);
    await checkoutPage.submitPayment();

    await expect(checkoutPage.page).toHaveURL(/\/payment_done\//);
    await expect(checkoutPage.orderConfirmHeading()).toBeVisible();
  });

  // TC_10: Order confirmation page shows Download Invoice button
  test('TC_10 - order confirmation page shows Download Invoice button', async ({ loginPage, checkoutPage }) => {
    await loginAndAddToCart(loginPage, checkoutPage);
    await checkoutPage.proceedToCheckout();
    await checkoutPage.placeOrder();
    await checkoutPage.fillPayment(testCard);
    await checkoutPage.submitPayment();

    await expect(checkoutPage.downloadInvoiceBtn()).toBeVisible();
  });

});
