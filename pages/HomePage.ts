import { expect, type Locator, type Page } from '@playwright/test';

export class HomePage {
  readonly page: Page;

  private readonly productNames: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productNames = page.locator('[data-test="product-name"]');
  }

  async verifyHomePage() {
    await expect(this.productNames.first()).toBeVisible({ timeout: 10000 });
  }

  async openProduct(productName: string) {
    await this.productNames.filter({ hasText: productName }).click();
  }

  async openFirstProduct() {
    await this.productNames.first().click();
  }
}
