import { test, expect } from '../fixtures/index';
import { validUser, invalidUser } from '../testdata/users';


test.describe('Login Tests', () => {
  // TC_01: Check that the login page loads correctly
  test('TC_1 - show login page', async ({ loginPage }) => {
    // loginPage fixture already navigated to /login for us
    await expect(loginPage.page.getByRole('heading', { name: 'Login to your account' })).toBeVisible();
    await expect(loginPage.page.getByRole('heading', { name: 'New User Signup!' })).toBeVisible();
  });

  // TC_02: Login with valid credentials
  test('TC_2 - login successfully with valid credentials', async ({ loginPage, homePage }) => {
    // Use credentials from testdata/users.ts
    await loginPage.login(validUser.email, validUser.password);

    // After login, the nav bar should show "Logged in as <name>"
    await expect(homePage.loggedInUser()).toBeVisible({ timeout: 500000000 });
  });

  // TC_04: Login with wrong password
  test('TC_4 - show error for wrong password', async ({ loginPage }) => {
    await loginPage.login(invalidUser.wrongPassword.email, invalidUser.wrongPassword.password);
    await expect(loginPage.loginError()).toBeVisible();
  });

  // TC_05: Login with non-existent email
  test('TC_5 - show error for non-existent email', async ({ loginPage }) => {
    await loginPage.login(invalidUser.nonExistentEmail.email, invalidUser.nonExistentEmail.password);
    await expect(loginPage.loginError()).toBeVisible();
  });

  // TC_06: Submit login form without entering any credentials
  test('TC_6 - stay on login page when credentials are empty', async ({ loginPage }) => {
    await loginPage.loginButton().click();
    await expect(loginPage.page).toHaveURL(/\/login/);
  });

  // TC_07: Submit login form with email only (no password)
  test('TC_7 - stay on login page when password is empty', async ({ loginPage }) => {
    await loginPage.loginEmail().fill('zubair.ansari@perficient.com');
    await loginPage.loginButton().click();
    await expect(loginPage.page).toHaveURL(/\/login/);
  });

  // TC_08: Logout should redirect to /login
  test('TC_3 - logout and redirect to login page', async ({ loginPage, homePage }) => {
    // Login first
    await loginPage.login(validUser.email, validUser.password);
    await expect(homePage.loggedInUser()).toBeVisible({ timeout: 500000000 });

    // Then logout using the HomePage method
    await homePage.logout();

    // Should land back on /login
    await expect(loginPage.page).toHaveURL(/\/login/);
  });

});