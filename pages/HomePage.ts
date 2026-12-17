import { Page } from '@playwright/test';

// HomePage holds locators and actions for the home page (/).
// We need this in login tests to:
//   1. Check "Logged in as <username>" after a successful login
//   2. Click the Logout link

export class HomePage {

  constructor(private page: Page) {}

  // --- Locators ---

  // Shows "Logged in as Username" in the top nav after successful login
  loggedInUser = () => this.page.locator('li:has-text("Logged in as")');

  // Logout link in the top navigation
  logoutLink   = () => this.page.locator('a[href="/logout"]');

  // --- Actions ---

  // Navigate to the home page
  async goto() {
    await this.page.goto('/');
  }

  // Returns true if the "Logged in as" text is visible in the nav
  async isLoggedIn(): Promise<boolean> {
    return this.loggedInUser().isVisible();
  }

  // Click the Logout link
  async logout() {
    await this.logoutLink().click();
  }
}
