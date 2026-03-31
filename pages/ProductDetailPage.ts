import { expect, type Locator, type Page } from '@playwright/test';

export class ProductDetailPage {
  readonly page: Page;

  private readonly productName: Locator;
  private readonly unitPrice: Locator;
  private readonly addToCartButton: Locator;
  private readonly quantityInput: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productName = page.locator('[data-test="product-name"]');
    this.unitPrice = page.locator('[data-test="unit-price"]');
    this.addToCartButton = page.locator('[data-test="add-to-cart"]');
    this.quantityInput = page.locator('[data-test="quantity"]');
  }

  async verifyProductDetailPage() {
    await expect(this.productName).toBeVisible({ timeout: 10000 });
  }

  async addToCart() {
    await this.addToCartButton.click();
  }

  async setQuantity(quantity: number) {
    await this.quantityInput.fill(quantity.toString());
  }
}
