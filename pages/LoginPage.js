export class LoginPage {
  constructor(page) {
    this.page = page;
    this.emailInput = page.locator('#loginEmail');
    this.passwordInput = page.locator('#loginPassword');
    this.togglePasswordBtn = page.locator(
      '#loginPasswordGroup button.toggle-password'
    );
    this.submitBtn = page.locator('#loginForm button[type="submit"]');
    this.emailError = page.locator('#loginEmailGroup .error-msg');
    this.passwordError = page.locator('#loginPasswordGroup .error-msg');
    this.loginSuccess = page.locator('#loginSuccess');
    this.welcomeMessage = page.locator('#welcomeTitle');
    this.welcomeName = page.locator('#welcomeName');
    this.goToDashboardBtn = page.locator('#goToDashboard');
    this.logoutBtn = page.locator('#logoutBtn');
    this.navLogoutBtn = page.locator('#navLogoutBtn');
    this.navLoginBtn = page.locator('#navLoginBtn');
  }

  async goto() {
    await this.page.goto('/login.html');
  }

  async login(email, password) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.submitBtn.click();
  }
}
