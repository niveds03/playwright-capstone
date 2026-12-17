import { test, expect } from '../fixtures/pageFixtures.js';
import { LoginPage } from '../pages/LoginPage.js';
import loginData from '../test-data/loginData.json' with { type: 'json' };
import { generateWrongCredentials } from '../utils/testDataGenerator.js';

test.describe('Login Functionality', () => {
  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('Positive: valid login succeeds and persists across reload', async ({
    page,
  }) => {
    const { email, password } = loginData.validUser;
    await loginPage.login(email, password);

    await expect(loginPage.loginSuccess).toBeVisible();
    await expect(loginPage.welcomeMessage).toHaveText('Welcome back!');
    await expect(loginPage.welcomeName).toContainText(email);

    await page.reload();
    await expect(loginPage.loginSuccess).toBeVisible();

    await loginPage.goToDashboardBtn.click();
    await expect(loginPage.navLogoutBtn).toBeVisible();
  });

  test('Positive: password visibility toggle switches input type', async () => {
    const { password } = loginData.validUser;
    await loginPage.passwordInput.fill(password);
    await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');
    await loginPage.togglePasswordBtn.click();
    await expect(loginPage.passwordInput).toHaveAttribute('type', 'text');
  });

  test('Positive: sign out restores login state', async () => {
    const { email, password } = loginData.validUser;
    await loginPage.login(email, password);
    await loginPage.logoutBtn.click();
    await expect(loginPage.emailInput).toBeVisible();
  });

  for (const tc of loginData.negativeCases) {
    test(`Negative: ${tc.name}`, async () => {
      await loginPage.login(tc.email, tc.password);
      await expect(loginPage.emailError).toHaveText(tc.expectedEmailError);
      await expect(loginPage.passwordError).toHaveText(
        tc.expectedPasswordError
      );
    });
  }

  test('Negative: random unregistered credentials via Faker', async () => {
    const { email, password } = generateWrongCredentials();
    await loginPage.login(email, password);
    await expect(loginPage.emailError).toHaveText(
      'Invalid credentials. Try: test@playlab.com / Password123'
    );
    await expect(loginPage.passwordError).toHaveText('');
  });
});
