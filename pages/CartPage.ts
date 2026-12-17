import { Page } from '@playwright/test';

export class CartPage {

  constructor(readonly page: Page) {}

  // --- Locators ---

  // Products listing page
  addToCartButtons  = () => this.page.locator('.productinfo a.add-to-cart');

  // Modal that appears after adding a product
  modal             = () => this.page.locator('.modal.show');
  modalMessage      = () => this.page.locator('.modal.show p.text-center').first();
  viewCartInModal   = () => this.page.locator('.modal.show a[href="/view_cart"]');
  continueShoppingBtn = () => this.page.locator('.modal.show button:has-text("Continue Shopping")');

  // Cart page (/view_cart)
  cartRows          = () => this.page.locator('#cart_info_table tbody tr');
  cartProductNames  = () => this.page.locator('.cart_description h4 a');
  cartPrices        = () => this.page.locator('.cart_price p');
  cartQuantities    = () => this.page.locator('.cart_quantity button');
  deleteButtons     = () => this.page.locator('a.cart_quantity_delete');
  emptyCartMessage  = () => this.page.locator('#empty_cart');

  // --- Actions ---

  async gotoProducts() {
    await this.page.goto('/products');
    await this.page.waitForSelector('.productinfo');
  }

  async gotoCart() {
    await this.page.goto('/view_cart');
  }

  // Add product by zero-based index (default: first product)
  async addProduct(index = 0) {
    await this.addToCartButtons().nth(index).click();
    await this.modal().waitFor({ state: 'visible' });
  }

  // Add product and stay on the products page
  async addProductAndContinue(index = 0) {
    await this.addProduct(index);
    await this.continueShoppingBtn().click();
    await this.modal().waitFor({ state: 'hidden' });
  }

  // Add product then navigate to the cart
  async addProductAndViewCart(index = 0) {
    await this.addProduct(index);
    await this.viewCartInModal().click();
    await this.page.waitForURL('**/view_cart');
  }

  // Remove a cart row by zero-based index (default: first row)
  async removeProduct(index = 0) {
    await this.deleteButtons().nth(index).click();
    await this.page.waitForTimeout(500);
  }
}
