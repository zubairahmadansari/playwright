import { test as base } from '@playwright/test';
import { LoginPage }    from '../pages/LoginPage';
import { RegisterPage } from '../pages/RegisterPage';
import { HomePage }     from '../pages/HomePage';
import { ContactPage }  from '../pages/ContactPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage }     from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

type Fixtures = {
  loginPage:    LoginPage;
  registerPage: RegisterPage;
  homePage:     HomePage;
  contactPage:  ContactPage;
  productsPage: ProductsPage;
  cartPage:     CartPage;
  checkoutPage: CheckoutPage;
};

export const test = base.extend<Fixtures>({

  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await use(loginPage);
  },

  // registerPage wraps the /signup form reached via loginPage.signup()
  // No auto-navigation — the test drives to that page first via loginPage
  registerPage: async ({ page }, use) => {
    const registerPage = new RegisterPage(page);
    await use(registerPage);
  },

  homePage: async ({ page }, use) => {
    const homePage = new HomePage(page);
    await use(homePage);
  },

  contactPage: async ({ page }, use) => {
    const contactPage = new ContactPage(page);
    await contactPage.goto();
    await use(contactPage);
  },

  productsPage: async ({ page }, use) => {
    const productsPage = new ProductsPage(page);
    await productsPage.goto();
    await use(productsPage);
  },

  cartPage: async ({ page }, use) => {
    const cartPage = new CartPage(page);
    await use(cartPage);
  },

  checkoutPage: async ({ page }, use) => {
    const checkoutPage = new CheckoutPage(page);
    await use(checkoutPage);
  },

});

export { expect } from '@playwright/test';
