import { expect, type Locator, type Page } from '@playwright/test';

export class CheckoutPage {
  readonly page: Page;

  // Cart
  private readonly cartItemTitle: Locator;
  private readonly proceedToCheckoutButton: Locator;

  // Sign-in
  private readonly proceedToAddressButton: Locator;

  // Billing Address
  private readonly streetInput: Locator;
  private readonly cityInput: Locator;
  private readonly stateInput: Locator;
  private readonly countryInput: Locator;
  private readonly postalCodeInput: Locator;
  private readonly proceedToPaymentButton: Locator;

  // Payment
  private readonly paymentMethodSelect: Locator;
  private readonly bankNameInput: Locator;
  private readonly accountNameInput: Locator;
  private readonly accountNumberInput: Locator;
  private readonly confirmButton: Locator;

  // Confirmation
  private readonly paymentSuccessMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartItemTitle = page.locator('[data-test="product-title"]');
    this.proceedToCheckoutButton = page.locator('[data-test="proceed-1"]');
    this.proceedToAddressButton = page.locator('[data-test="proceed-2"]');
    this.streetInput = page.locator('[data-test="street"]');
    this.cityInput = page.locator('[data-test="city"]');
    this.stateInput = page.locator('[data-test="state"]');
    this.countryInput = page.locator('[data-test="country"]');
    this.postalCodeInput = page.locator('[data-test="postal_code"]');
    this.proceedToPaymentButton = page.locator('[data-test="proceed-3"]');
    this.paymentMethodSelect = page.locator('[data-test="payment-method"]');
    this.bankNameInput = page.locator('[data-test="bank_name"]');
    this.accountNameInput = page.locator('[data-test="account_name"]');
    this.accountNumberInput = page.locator('[data-test="account_number"]');
    this.confirmButton = page.locator('[data-test="finish"]');
    this.paymentSuccessMessage = page.locator('[data-test="payment-success-message"]');
  }

  async verifyCartHasItem(productName: string) {
    await expect(this.cartItemTitle.filter({ hasText: productName })).toBeVisible({ timeout: 10000 });
  }

  async proceedToCheckout() {
    await this.proceedToCheckoutButton.click();
  }

  async proceedToAddress() {
    await this.proceedToAddressButton.click();
  }

  async fillBillingAddress(address: {
    street: string;
    city: string;
    state: string;
    country: string;
    postalCode: string;
  }) {
    await this.streetInput.fill(address.street);
    await this.cityInput.fill(address.city);
    await this.stateInput.fill(address.state);
    await this.countryInput.fill(address.country);
    await this.postalCodeInput.fill(address.postalCode);
    await this.postalCodeInput.blur(); // Ensures form validation triggers before clicking proceed
  }

  async proceedToPayment() {
    await this.proceedToPaymentButton.click();
  }

  async fillBankTransferPayment(payment: {
    bankName: string;
    accountName: string;
    accountNumber: string;
  }) {
    await this.paymentMethodSelect.selectOption({ label: 'Bank Transfer' });
    await this.bankNameInput.fill(payment.bankName);
    await this.accountNameInput.fill(payment.accountName);
    await this.accountNumberInput.fill(payment.accountNumber);
  }

  async confirmOrder() {
    await this.confirmButton.click();
  }

  async verifyPaymentSuccess() {
    await expect(this.paymentSuccessMessage).toBeVisible({ timeout: 15000 });
  }
}
