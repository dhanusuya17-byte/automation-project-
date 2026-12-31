const { test, expect } = require('@playwright/test');
const { faker } = require('@faker-js/faker');

test('submits the student registration form with Faker data', async ({ page }) => {
  const birthDate = faker.date.birthdate({ min: 18, max: 35, mode: 'age' });
  const dateOfBirth = `${String(birthDate.getUTCDate()).padStart(2, '0')} ${
    birthDate.toLocaleString('en-US', { month: 'short', timeZone: 'UTC' })
  } ${birthDate.getUTCFullYear()}`;
  const confirmationDateOfBirth = `${birthDate.getUTCDate()} ${
    birthDate.toLocaleString('en-US', { month: 'long', timeZone: 'UTC' })
  },${birthDate.getUTCFullYear()}`;
  const student = {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    email: faker.internet.email(),
    mobile: faker.string.numeric(10),
    dateOfBirth,
    confirmationDateOfBirth,
  };

  console.log('Generated student data:', JSON.stringify(student, null, 2));

  await page.goto('https://demoqa.com/automation-practice-form');
  await page.locator('#firstName').fill(student.firstName);
  await page.locator('#lastName').fill(student.lastName);
  await page.locator('#userEmail').fill(student.email);
  await page.getByText('Male', { exact: true }).click();
  await page.locator('#userNumber').fill(student.mobile);
  await page.locator('#dateOfBirthInput').fill(student.dateOfBirth);

  const subjectInput = page.locator('#subjectsInput');
  await subjectInput.fill('Maths');
  await subjectInput.press('Enter');

  await page.getByText('Sports', { exact: true }).click();
  await page.getByText('Music', { exact: true }).click();

  await page.locator('#state').click();
  await page.getByText('NCR', { exact: true }).click();
  await page.locator('#city').click();
  await page.getByText('Delhi', { exact: true }).click();

  await page.getByRole('button', { name: 'Submit' }).click();

  await expect(page.getByRole('dialog')).toBeVisible();
  await expect(page.getByRole('dialog').getByText('Thanks for submitting the form')).toBeVisible();
  await expect(page.locator('.table-responsive')).toContainText(student.firstName);
  await expect(page.locator('.table-responsive')).toContainText(student.lastName);
  await expect(page.locator('.table-responsive')).toContainText(student.email);
  await expect(page.locator('.table-responsive')).toContainText(student.mobile);
  await expect(page.locator('.table-responsive')).toContainText(student.confirmationDateOfBirth);
});
