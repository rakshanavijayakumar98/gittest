import { test, expect } from '@playwright/test';
import { readTestDataCsv } from '../utils/csvDataReader.js';
import { TaskPage } from '../Pages/TaskPage.js';

const testData = readTestDataCsv('testdata.csv');

test('TC001: Create Task', async ({ page }) => {
  const taskPage = new TaskPage(page);

  await page.goto('https://testleaf.lightning.force.com/lightning/page/home');
  await expect(page.getByRole('button', { name: 'App Launcher' })).toBeVisible();

  const data = testData[0];
  await taskPage.openNewTask();
  await expect(page.getByRole('heading', { name: 'New Task' })).toBeVisible();

  await taskPage.createTask(data.subject, data.status, data.priority);

  await expect(page.getByText(/Task ".*" was created/i)).toBeVisible();
});