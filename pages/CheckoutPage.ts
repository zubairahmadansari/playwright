import { Page } from '@playwright/test';

export class CheckoutPage {

  constructor(readonly page: Page) {}

  // --- Cart page locators ---
  proceedToCheckoutBtn  = () => this.page.locator('a:has-text("Proceed To Checkout")');

  // Guest modal (shown when not logged in)
  guestModal            = () => this.page.locator('.modal.show');
  guestModalLoginLink   = () => this.page.locator('.modal.show a[href="/login"]');
  continueOnCartBtn     = () => this.page.locator('.modal.show button.close-checkout-modal');

  // --- Checkout page locators (/checkout) ---
  deliveryAddress       = () => this.page.locator('#address_delivery');
  billingAddress        = () => this.page.locator('#address_invoice');
  orderItemsTable       = () => this.page.locator('#cart_info tbody tr');
  orderComment          = () => this.page.locator('textarea[name="message"]');
  placeOrderBtn         = () => this.page.locator('a:has-text("Place Order")');

  // --- Payment page locators (/payment) ---
  nameOnCard            = () => this.page.locator('input[data-qa="name-on-card"]');
  cardNumber            = () => this.page.locator('input[data-qa="card-number"]');
  cvc                   = () => this.page.locator('input[data-qa="cvc"]');
  expiryMonth           = () => this.page.locator('input[data-qa="expiry-month"]');
  expiryYear            = () => this.page.locator('input[data-qa="expiry-year"]');
  payButton             = () => this.page.locator('button[data-qa="pay-button"]');

  // --- Order confirmation locators (/payment_done) ---
  orderConfirmHeading   = () => this.page.locator('b:has-text("Order Placed!")');
  orderSuccessMsg       = () => this.page.locator('p:has-text("Congratulations")');
  downloadInvoiceBtn    = () => this.page.locator('a:has-text("Download Invoice")');
  continueBtn           = () => this.page.locator('a:has-text("Continue")');
  checkoutTotalPrice    = () => this.page.locator('.cart_total_price').last();

  // --- Actions ---

  async gotoCart() {
    await this.page.goto('/view_cart');
  }

  async proceedToCheckout() {
    await this.proceedToCheckoutBtn().click();
  }

  async fillComment(comment: string) {
    await this.orderComment().fill(comment);
  }

  async placeOrder() {
    await this.placeOrderBtn().click();
    await this.page.waitForURL('**/payment');
  }

  async fillPayment(details: {
    name: string;
    number: string;
    cvc: string;
    month: string;
    year: string;
  }) {
    await this.nameOnCard().fill(details.name);
    await this.cardNumber().fill(details.number);
    await this.cvc().fill(details.cvc);
    await this.expiryMonth().fill(details.month);
    await this.expiryYear().fill(details.year);
  }

  async submitPayment() {
    await this.payButton().click();
    await this.page.waitForURL('**/payment_done/**');
  }
}
