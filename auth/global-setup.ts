import { chromium, FullConfig } from '@playwright/test';
import { Credential } from '../Constants/CredData.js';
import { URLConstants } from '../Constants/UrlCredData.js';

const storageStatePath = 'auth/storage-state.json';

async function globalSetup(_config: FullConfig) {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  await page.goto(URLConstants.homepageUrl);
  await page.getByLabel('Username').fill(Credential.username);
  await page.getByLabel('Password').fill(Credential.password);
  await page.getByRole('button', { name: 'Log In' }).click();

  await page.waitForURL(/lightning\/page\/home/);

  await page.context().storageState({ path: storageStatePath });

  await browser.close();
}

export default globalSetup;
