import { test, expect } from '../fixtures/index';
import { validUser, generateNewUser } from '../testdata/users';

test.describe('Register Tests', () => {

  // TC_1: Signup section is visible on the login page
  test('TC_1 - signup section visible on login page', async ({ loginPage }) => {
    await expect(loginPage.page.getByRole('heading', { name: 'New User Signup!' })).toBeVisible();
    await expect(loginPage.signupName()).toBeVisible();
    await expect(loginPage.signupEmail()).toBeVisible();
    await expect(loginPage.signupButton()).toBeVisible();
  });

  // TC_2: Successful registration shows "Account Created!" page
  test('TC_2 - register successfully with valid details', async ({ loginPage, registerPage }) => {
    const user = generateNewUser();

    await loginPage.signup(user.name, user.email);
    await registerPage.fillForm(user);

    await expect(registerPage.accountCreatedHeading()).toBeVisible();
  });

  // TC_3: Continue button is visible after account creation and leads to home page
  test('TC_3 - clicking Continue after registration lands on home page', async ({ loginPage, registerPage, homePage }) => {
    const user = generateNewUser();

    await loginPage.signup(user.name, user.email);
    await registerPage.fillForm(user);
    await expect(registerPage.continueBtn()).toBeVisible();

    await registerPage.continueBtn().click();

    await expect(homePage.loggedInUser()).toBeVisible();
  });

  // TC_4: Registering with an already-registered email shows an error
  test('TC_4 - duplicate email shows error on signup', async ({ loginPage }) => {
    await loginPage.signup(validUser.name, validUser.email);

    await expect(
      loginPage.page.locator('p:text("Email Address already exist!")')
    ).toBeVisible();
  });

});
