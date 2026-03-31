import { expect, type Locator, type Page } from '@playwright/test';

export class NavigationBar {
  readonly page: Page;

  private readonly homeLink: Locator;
  private readonly signInLink: Locator;
  private readonly cartLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.homeLink = page.locator('[data-test="nav-home"]');
    this.signInLink = page.locator('[data-test="nav-sign-in"]');
    this.cartLink = page.locator('[data-test="nav-cart"]');
  }

  async goToHome() {
    await this.homeLink.click();
  }

  async goToSignIn() {
    await this.signInLink.click();
  }

  async goToCart() {
    await expect(this.cartLink).toBeVisible({ timeout: 5000 });
    await this.cartLink.click();
  }
}
