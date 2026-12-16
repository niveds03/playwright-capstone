import { test, expect } from '../fixtures/pageFixtures.js';
import path from 'node:path';

test.describe('Additional Features', () => {
  test('1. Registration form: fills all mandatory & optional fields', async ({
    additionalFeaturesPage: afp,
  }) => {
    await afp.gotoSection('#forms');

    await afp.fullName.fill('Nived S');
    await afp.email.fill('niveds@gail.com');
    await afp.password.fill('StrongPass@123');
    await afp.phone.fill('+91 9876543210');
    await afp.dob.fill('1998-05-15');
    await afp.country.selectOption('in');
    await afp.genderMale.check();
    await afp.skillJs.check();
    await afp.skillPython.check();
    await afp.bio.fill('Playwright QA engineer');

    await expect(afp.charCount).toHaveText('22/200');

    await afp.terms.check();
    await afp.registerBtn.click();

    await expect(afp.formSuccess).toBeVisible();
    await expect(afp.formSuccess).toHaveText(
      'Registration successful! Welcome aboard.'
    );
  });

  test('2. Slider & Range: updates volume and price range values', async ({
    additionalFeaturesPage: afp,
  }) => {
    await afp.gotoSection('#forms');

    await afp.volumeSlider.fill('75');
    await expect(afp.volumeValue).toHaveText('75');

    await afp.priceSlider.fill('850');
    await expect(afp.priceValue).toHaveText('850');
  });

  test('3. File Upload: uploads a file and shows confirmation', async ({
    page,
    additionalFeaturesPage: afp,
  }) => {
    await afp.gotoSection('#uploads-downloads');

    const filePath = path.resolve('uploadFile/Nived_S_Resume_2027.pdf');
    await afp.singleFileInput.setInputFiles(filePath);

    await expect(
      page.getByTestId('file-item-Nived_S_Resume_2027.pdf')
    ).toContainText('Nived_S_Resume_2027.pdf');
    await afp.singleUploadBtn.click();
    await expect(afp.singleUploadStatus).toHaveText('Uploaded successfully!');
  });

  test('4. Auto-Suggestion: filters, selects, and removes tags', async ({
    page,
    additionalFeaturesPage: afp,
  }) => {
    await afp.gotoSection('#forms');

    await afp.autoSuggestInput.fill('Py');
    await page.getByRole('option', { name: 'Python' }).click();

    await expect(afp.autoSuggestInput).toHaveValue('');
    await expect(page.getByTestId('tag-python')).toContainText('Python');

    await page.getByTestId('remove-tag-python').click();
    await expect(page.getByTestId('tag-python')).toBeHidden();
  });

  test('5. Multiple-Select: selects multiple frameworks', async ({
    additionalFeaturesPage: afp,
  }) => {
    await afp.gotoSection('#forms');

    await afp.multiSelect.selectOption(['react', 'vue', 'svelte']);
    await expect(afp.selectedFrameworks).toHaveText(
      'Selected: React, Vue.js, Svelte'
    );
  });

  test('6. Searchable Dropdown: filters cities and selects Mumbai', async ({
    additionalFeaturesPage: afp,
  }) => {
    await afp.gotoSection('#forms');

    await afp.searchableInput.click();
    await afp.searchableInput.fill('Mum');
    await afp.searchableMenu.locator('li', { hasText: 'Mumbai' }).click();

    await expect(afp.searchableInput).toHaveValue('Mumbai');
    await expect(afp.searchableResult).toHaveText('Selected: mumbai');
  });

  test('7. Cascading Dropdown: enables country and city sequentially', async ({
    additionalFeaturesPage: afp,
  }) => {
    await afp.gotoSection('#forms');

    // Initially Country and City are disabled
    await expect(afp.cascadeCountry).toBeDisabled();
    await expect(afp.cascadeCity).toBeDisabled();

    // Select Continent -> Country becomes enabled, City stays disabled
    await afp.cascadeContinent.selectOption('asia');
    await expect(afp.cascadeCountry).toBeEnabled();
    await expect(afp.cascadeCity).toBeDisabled();

    // Select Country -> City becomes enabled
    await afp.cascadeCountry.selectOption('india');
    await expect(afp.cascadeCity).toBeEnabled();

    // Select City -> Result updates
    await afp.cascadeCity.selectOption('Mumbai');
    await expect(afp.cascadeResult).toHaveText(
      'Selected: Asia → India → Mumbai'
    );
  });
});
