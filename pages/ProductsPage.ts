import { Page } from '@playwright/test';

export class ProductsPage {
  readonly page: Page;
  readonly title: Page;

  constructor(page: Page) {
    this.page = page;
    this.title = page.locator('.title');
  }

  async verifyIsOnProductsPage() {
    await this.title.waitFor();
  }
}