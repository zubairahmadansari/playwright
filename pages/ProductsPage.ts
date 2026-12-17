import { Page } from '@playwright/test';

export class ProductsPage {

  constructor(readonly page: Page) {}

  // --- Locators ---

  searchInput   = () => this.page.locator('input#search_product');
  searchButton  = () => this.page.locator('button#submit_search');
  searchedTitle = () => this.page.locator('h2.title.text-center:has-text("Searched Products")');
  productCards  = () => this.page.locator('.productinfo');
  noResults     = () => this.page.locator('.features_items');

  // --- Actions ---

  async goto() {
    await this.page.goto('/products');
  }

  async search(term: string) {
    await this.searchInput().fill(term);
    await this.searchButton().click();
  }
}
