export class AdditionalFeaturesPage {
  constructor(page) {
    this.page = page;

    // 1. Registration Form (#forms)
    this.fullName = page.getByTestId('input-fullname');
    this.email = page.getByTestId('input-email');
    this.password = page.locator('#password');
    this.country = page.getByTestId('select-country');
    this.radioMale = page.getByTestId('radio-male');
    this.checkJs = page.getByTestId('check-js');
    this.checkTerms = page.getByTestId('check-terms');
    this.registerBtn = page.getByTestId('btn-register');
    this.formSuccess = page.getByTestId('form-success');

    // 2. Native Dialogs (#modals)
    this.nativeConfirmBtn = page.getByTestId('native-confirm');
    this.nativePromptBtn = page.getByTestId('native-prompt');
    this.nativeResult = page.getByTestId('native-result');

    // 3. Tabs (#tabsAccordion)
    this.tabBtn2 = page.getByTestId('tab-btn-2');
    this.tabBtn4 = page.getByTestId('tab-btn-4');
    this.tabContent2 = page.getByTestId('tab-content-2');

    // 4. Network UI (#network)
    this.fetchUsersBtn = page.getByTestId('fetch-users-btn');
    this.fetchUsersStatus = page.getByTestId('fetch-users-status');
  }

  async gotoSection(hash) {
    await this.page.goto(`/${hash}`);
  }
}
