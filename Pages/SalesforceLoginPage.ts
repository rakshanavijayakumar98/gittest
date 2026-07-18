import { Page } from '@playwright/test';
import { Credential } from '../Constants/CredData.js';
import { URLConstants } from '../Constants/UrlCredData.js';
import { BasePage } from './BasePage.js';

export class SalesforceLoginPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async navigateToLoginPage() {
    await this.goto(URLConstants.homepageUrl);
  }

  async login() {
    await this.page.locator('#username').waitFor({ state: 'visible', timeout: 60000 });
    await this.page.locator('#username').fill(Credential.username);
    await this.page.locator('#password').fill(Credential.password);
    await this.page.locator('#Login').click();
  }
}
