import { test, expect } from '../fixtures/index';
import { contactMessage } from '../testdata/users';

//const sampleFile = path.resolve(__dirname, '../testdata/sample.txt');

test.describe('Contact Us Tests', () => {

  // TC_1: Contact Us page loads with correct heading and form fields
  test('TC_1 - contact us page loads correctly', async ({ contactPage }) => {
    await expect(contactPage.pageHeading()).toBeVisible();
    await expect(contactPage.nameField()).toBeVisible();
    await expect(contactPage.emailField()).toBeVisible();
    await expect(contactPage.subjectField()).toBeVisible();
    await expect(contactPage.messageField()).toBeVisible();
    await expect(contactPage.submitButton()).toBeVisible();
  });

  // TC_2: Submitting the form with valid data shows success message
  test('TC_2 - valid form submission shows success message', async ({ contactPage }) => {
    await contactPage.fillForm(contactMessage);
    await contactPage.submit();

    await expect(contactPage.successAlert()).toBeVisible();
    await expect(contactPage.successAlert()).toContainText('Success');
  });

  // TC_3: Submitting with a file upload also shows success message
  test('TC_3 - form submission with file upload shows success message', async ({ contactPage }) => {
    await contactPage.fillForm(contactMessage);
    await contactPage.uploadFile('testdata/sample.txt');
    await contactPage.submit();

    await expect(contactPage.successAlert()).toBeVisible();
    await expect(contactPage.successAlert()).toContainText('Success');
  });

});
