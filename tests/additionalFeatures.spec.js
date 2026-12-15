import { test, expect } from '@playwright/test';
import { AdditionalFeaturesPage } from '../pages/AdditionalFeaturesPage.js';

test.describe('Additional Site Features', () => {
  let extrasPage;

  test.beforeEach(async ({ page }) => {
    extrasPage = new AdditionalFeaturesPage(page);
  });

  test('Registration form submits successfully', async () => {
    await extrasPage.gotoSection('#forms');
    await extrasPage.fullName.fill('Nived Test');
    await extrasPage.email.fill('nived@example.com');
    await extrasPage.password.fill('Secret@123');
    await extrasPage.country.selectOption('in');
    await extrasPage.radioMale.check();
    await extrasPage.checkJs.check();
    await extrasPage.checkTerms.check();
    await extrasPage.registerBtn.click();

    await expect(extrasPage.formSuccess).toHaveText(
      'Registration successful! Welcome aboard.'
    );
  });

  test('Handles native confirm and prompt dialogs', async ({ page }) => {
    await extrasPage.gotoSection('#modals');

    page.once('dialog', dialog => dialog.accept());
    await extrasPage.nativeConfirmBtn.click();
    await expect(extrasPage.nativeResult).toHaveText('Confirm result: true');

    page.once('dialog', dialog => dialog.accept('Playwright'));
    await extrasPage.nativePromptBtn.click();
    await expect(extrasPage.nativeResult).toHaveText(
      'Prompt result: "Playwright"'
    );
  });

  test('Tabs switch content and disabled tab cannot be clicked', async () => {
    await extrasPage.gotoSection('#tabsAccordion');
    await extrasPage.tabBtn2.click();
    await expect(extrasPage.tabContent2).toBeVisible();
    await expect(extrasPage.tabBtn4).toBeDisabled();
  });

  test('UI Network section fetches users', async () => {
    await extrasPage.gotoSection('#network');
    await extrasPage.fetchUsersBtn.click();
    await expect(extrasPage.fetchUsersStatus).toContainText('200 OK');
  });
});
