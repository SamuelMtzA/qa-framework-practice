import { Page, Locator } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly forgotPasswordLink: Locator;
  readonly errorMessage: Locator;
  readonly requiredError: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.getByPlaceholder('Username');
    this.passwordInput = page.getByPlaceholder('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.forgotPasswordLink = page.getByText('Forgot your password?');
    this.errorMessage = page.locator('.oxd-alert-content-text');
    this.requiredError = page.locator('.oxd-input-field-error-message');
  }

  async goto() {
    await this.page.goto('/web/index.php/auth/login', {
      waitUntil: 'domcontentloaded',
      timeout: 30000,
    });
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    // OrangeHRM keeps background requests open, so `networkidle` can wait for
    // the whole test timeout even after the form was submitted.  Assertions in
    // the caller wait for the page or validation message that matters.
    await this.loginButton.click({ noWaitAfter: true });
  }

  async isErrorVisible() {
    return this.errorMessage.isVisible();
  }

  async isRequiredErrorVisible() {
    return this.requiredError.isVisible();
  }
}
