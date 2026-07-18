import { Page } from '@playwright/test';
import { BasePage } from './BasePage.js';

export class TaskPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async openNewTask() {
    const taskLink = this.page.getByRole('link', { name: 'Tasks' });
    if (await taskLink.count().then((count) => count > 0)) {
      await taskLink.first().click();
    } else {
      await this.page.goto('https://testleaf.lightning.force.com/lightning/o/Task/home');
    }

    await this.page.getByTitle('Show 2 more actions').click();
    await this.page.getByRole('menuitem', { name: 'New Task' }).click();
  }

  async createTask(subject: string, status: string, priority: string) {
    await this.page.getByRole('combobox', { name: 'Subject' }).fill(subject);
    await this.page.getByLabel('Status').click();
    await this.page.getByRole('option', { name: status }).click();
    await this.page.getByLabel('Priority').click();
    await this.page.getByRole('option', { name: priority }).click();
    await this.page.getByRole('button', { name: 'Save', exact: true }).click();
  }
}
