import { Page } from '@playwright/test';
import { NavigationBar } from './NavigationBar';
import { HomePage } from './HomePage';
import { LoginPage } from './LoginPage';
import { ProductDetailPage } from './ProductDetailPage';
import { CheckoutPage } from './CheckoutPage';

export class PageManager {
  readonly nav: NavigationBar;
  readonly homePage: HomePage;
  readonly loginPage: LoginPage;
  readonly productDetailPage: ProductDetailPage;
  readonly checkoutPage: CheckoutPage;

  constructor(page: Page) {
    this.nav = new NavigationBar(page);
    this.homePage = new HomePage(page);
    this.loginPage = new LoginPage(page);
    this.productDetailPage = new ProductDetailPage(page);
    this.checkoutPage = new CheckoutPage(page);
  }
}