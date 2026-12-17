import { Page } from '@playwright/test';

// LoginPage holds all locators and actions for the /login page.
// This is the Page Object Model (POM) pattern:
// Instead of writing page.locator('...') in every test, we define
// locators once here and call simple methods like login() or signup().

export class LoginPage {

  // Store the Playwright page object so methods can use it
  constructor(readonly page: Page) {}

  // --- Locators ---

  // Login section (left side of the page)
  loginEmail    = () => this.page.locator('input[data-qa="login-email"]');
  loginPassword = () => this.page.locator('input[data-qa="login-password"]');
  loginButton   = () => this.page.locator('button[data-qa="login-button"]');
  loginError     = () => this.page.locator('p:text("Your email or password is incorrect!")');

  // Signup section (right side of the same /login page)
  signupName    = () => this.page.locator('input[data-qa="signup-name"]');
  signupEmail   = () => this.page.locator('input[data-qa="signup-email"]');
  signupButton  = () => this.page.locator('button[data-qa="signup-button"]');
  //signupError   = () => this.page.locator('p:text("Email Address already exist!")');

  // --- Actions ---

  // Navigate to the login page
  async goto() {
    await this.page.goto('/login');
  }

  // Fill email + password and click Login
  async login(email: string, password: string) {
    await this.loginEmail().fill(email);
    await this.loginPassword().fill(password);
    await this.loginButton().click();
  }

  // Fill name + email and click Signup (starts registration flow)
  async signup(name: string, email: string) {
    await this.signupName().fill(name);
    await this.signupEmail().fill(email);
    await this.signupButton().click();
  }
}
