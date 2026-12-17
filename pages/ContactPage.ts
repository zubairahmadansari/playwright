import { Page } from '@playwright/test';

export class ContactPage {

  constructor(readonly page: Page) {}

  // --- Locators ---

  pageHeading   = () => this.page.getByRole('heading', { name: 'Get In Touch' });
  nameField     = () => this.page.locator('[data-qa="name"]');
  emailField    = () => this.page.locator('[data-qa="email"]');
  subjectField  = () => this.page.locator('[data-qa="subject"]');
  messageField  = () => this.page.locator('[data-qa="message"]');
  fileUpload    = () => this.page.locator('input[name="upload_file"]');
  submitButton  = () => this.page.locator('[data-qa="submit-button"]');
  successAlert  = () => this.page.locator('#contact-page .alert-success');
  homeButton    = () => this.page.getByRole('link', { name: 'Home' }).first();

  // --- Actions ---

  async goto() {
    await this.page.goto('/contact_us');
  }

  async fillForm(msg: { name: string; email: string; subject: string; message: string }) {
    await this.nameField().fill(msg.name);
    await this.emailField().fill(msg.email);
    await this.subjectField().fill(msg.subject);
    await this.messageField().fill(msg.message);
  }

  // Accepts the browser confirm dialog that fires on submit, then clicks Submit
  async submit() {
    this.page.once('dialog', dialog => dialog.accept());
    await this.submitButton().click();
  }

  async uploadFile(filePath: string) {
    await this.fileUpload().setInputFiles(filePath);
  }
}
