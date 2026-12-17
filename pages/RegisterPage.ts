import { Page } from '@playwright/test';

export class RegisterPage {

  constructor(readonly page: Page) {}

  // --- Locators (on /signup page) ---

  titleMr          = () => this.page.locator('#id_gender1');
  titleMrs         = () => this.page.locator('#id_gender2');
  nameField        = () => this.page.locator('[data-qa="name"]');
  passwordField    = () => this.page.locator('[data-qa="password"]');
  daySelect        = () => this.page.locator('#days');
  monthSelect      = () => this.page.locator('#months');
  yearSelect       = () => this.page.locator('#years');
  newsletter       = () => this.page.locator('#newsletter');
  optin            = () => this.page.locator('#optin');
  firstName        = () => this.page.locator('[data-qa="first_name"]');
  lastName         = () => this.page.locator('[data-qa="last_name"]');
  company          = () => this.page.locator('[data-qa="company"]');
  address          = () => this.page.locator('[data-qa="address"]');
  state            = () => this.page.locator('[data-qa="state"]');
  city             = () => this.page.locator('[data-qa="city"]');
  zipcode          = () => this.page.locator('[data-qa="zipcode"]');
  mobileNumber     = () => this.page.locator('[data-qa="mobile_number"]');
  createAccountBtn = () => this.page.locator('[data-qa="create-account"]');

  // Post-registration
  accountCreatedHeading = () => this.page.locator('[data-qa="account-created"]');
  continueBtn           = () => this.page.locator('[data-qa="continue-button"]');

  // --- Actions ---

  async fillForm(user: {
    title?: string;
    name?: string;
    password: string;
    dob?: { day: string; month: string; year: string };
    firstName: string;
    lastName: string;
    company?: string;
    address: string;
    state: string;
    city: string;
    zipcode: string;
    mobile: string;
  }) {
    if (user.title === 'Mr')  await this.titleMr().check();
    if (user.title === 'Mrs') await this.titleMrs().check();
    if (user.name) await this.nameField().fill(user.name);
    await this.passwordField().fill(user.password);
    if (user.dob) {
      await this.daySelect().selectOption(user.dob.day);
      await this.monthSelect().selectOption(user.dob.month);
      await this.yearSelect().selectOption(user.dob.year);
    }
    await this.newsletter().check();
    await this.optin().check();
    await this.firstName().fill(user.firstName);
    await this.lastName().fill(user.lastName);
    if (user.company) await this.company().fill(user.company);
    await this.address().fill(user.address);
    await this.state().fill(user.state);
    await this.city().fill(user.city);
    await this.zipcode().fill(user.zipcode);
    await this.mobileNumber().fill(user.mobile);
    await this.createAccountBtn().click();
  }
}
