export class AdditionalFeaturesPage {
  constructor(page) {
    this.page = page;

    // 1. Registration Form (#forms)
    const regCard = page.getByTestId('registration-card');
    this.fullName = regCard.getByPlaceholder('John Doe');
    this.email = regCard.getByLabel('Email Address *');
    this.password = regCard.getByPlaceholder('Min 8 characters');
    this.phone = regCard.getByPlaceholder('+1 (555) 000-0000');
    this.dob = regCard.getByLabel('Date of Birth');
    this.country = regCard.getByLabel('Country');
    this.genderMale = regCard.getByRole('radio', { name: 'Male', exact: true });
    this.skillJs = regCard.getByRole('checkbox', { name: 'JavaScript' });
    this.skillPython = regCard.getByRole('checkbox', { name: 'Python' });
    this.bio = regCard.getByPlaceholder('Tell us about yourself...');
    this.charCount = regCard.getByTestId('char-count');
    this.terms = regCard.getByRole('checkbox', {
      name: /I agree to the Terms & Conditions/i,
    });
    this.registerBtn = regCard.getByRole('button', { name: 'Register' });
    this.formSuccess = page.getByTestId('form-success');

    // 2. Slider & Range (#forms)
    this.volumeSlider = page.getByRole('slider', { name: /Volume:/ });
    this.volumeValue = page.locator('#volumeValue');
    this.priceSlider = page.getByRole('slider', { name: /Price Range:/ });
    this.priceValue = page.locator('#priceValue');

    // 3. File Upload (#uploads-downloads)
    this.singleFileInput = page.locator('#singleFileInput');
    this.singleUploadBtn = page.getByTestId('single-upload-btn');
    this.singleUploadStatus = page.getByTestId('single-upload-status');

    // 4. Auto-Suggestion (#forms)
    this.autoSuggestInput = page
      .getByTestId('autocomplete-card')
      .getByPlaceholder('Type to search...');

    // 5. Multiple-Select (#forms)
    this.multiSelect = page.getByLabel('Select Frameworks');
    this.selectedFrameworks = page.getByTestId('selected-frameworks');

    // 6. Searchable Dropdown (#forms)
    this.searchableInput = page.getByPlaceholder('Type to filter cities...');
    this.searchableMenu = page.locator('#searchableDropdownMenu');
    this.searchableResult = page.getByTestId('searchable-dropdown-result');

    // 7. Cascading Dropdown (#forms)
    const cascadeCard = page.getByTestId('cascading-dropdown-card');
    this.cascadeContinent = cascadeCard.getByLabel('Continent');
    this.cascadeCountry = cascadeCard.getByLabel('Country');
    this.cascadeCity = cascadeCard.getByLabel('City');
    this.cascadeResult = cascadeCard.getByTestId('cascade-result');
  }

  async gotoSection(hash) {
    await this.page.goto(`/${hash}`);
  }
}
