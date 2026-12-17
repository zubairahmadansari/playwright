// testdata/users.ts
// Stores all test credentials in one place.
// If email/password changes, update here — no need to touch test files.

export const validUser = {
  email:    'zubair.ansari@perficient.com', // Replace with a real registered account
  password: 'zubair@123',
  name:     'Zubair Ansari',
};

export const invalidUser = {
  wrongPassword:    { email: 'testuser@example.com', password: 'WrongPassword123' },
  nonExistentEmail: { email: 'nobody_xyz999@test.com', password: 'SomePassword' },
};

export const contactMessage = {
  name:    'Test User',
  email:   'testuser@mailtest.com',
  subject: 'Test Inquiry',
  message: 'This is a test message submitted via automated testing.',
};

export const testCard = {
  name:   'Test User',
  number: '4111111111111111',
  cvc:    '123',
  month:  '12',
  year:   '2027',
};

// Generates a unique user each call so registration tests never collide on email
export function generateNewUser() {
  const ts = Date.now();
  return {
    name:      'Test User',
    email:     `testuser${ts}@automationexercise.com`,
    password:  'Test@12345',
    title:     'Mr',
    dob:       { day: '15', month: '6', year: '1990' },
    firstName: 'Test',
    lastName:  'User',
    company:   'TestCo',
    address:   '123 Test Street',
    state:     'Maharashtra',
    city:      'Nagpur',
    zipcode:   '440022',
    mobile:    '1234567890',
  };
}
