export class LoginPage {
  constructor(page) {
    this.page = page;
    this.emailInput = page.getByTestId('login-email');
    this.passwordInput = page.getByTestId('login-password');
    this.togglePasswordBtn = page.getByTestId('login-toggle-password');
    this.submitBtn = page.getByTestId('login-submit');
    this.emailError = page.getByTestId('login-email-error');
    this.passwordError = page.getByTestId('login-password-error');
    this.loginSuccess = page.getByTestId('login-success');
    this.welcomeMessage = page.getByTestId('welcome-message');
    this.welcomeName = page.getByTestId('welcome-name');
    this.goToDashboardBtn = page.getByTestId('go-to-dashboard');
    this.logoutBtn = page.getByTestId('logout-btn');
    this.navLogoutBtn = page.getByTestId('nav-logout');
    this.navLoginBtn = page.getByTestId('nav-login');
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
