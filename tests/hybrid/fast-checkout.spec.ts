import { test, expect } from '../../fixtures/baseTest';

test.describe('Hybrid UI & API Tests', () => {

  test('Bypass search using API and complete fast checkout', async ({ authenticatedPage, app, api }) => {
    // Step 1: Query the backend for an in-stock product to avoid flaky UI searches
    const availableProduct = await api.product.getFirstInStockProduct();
    expect(availableProduct).toBeDefined();

    const productId = availableProduct.id;

    // Step 2: Navigate directly to the specific product details page (already authenticated)
    await authenticatedPage.goto(`/product/${productId}`);

    // Step 4: Verify the correct product loaded based on our API data
    await app.productDetailPage.verifyProductDetailPage();
    await expect(authenticatedPage.locator('[data-test="product-name"]')).toHaveText(availableProduct.name);

    // Step 5: Add to cart and navigate to checkout
    await app.productDetailPage.addToCart();
    await app.nav.goToCart();
    await app.checkoutPage.proceedToCheckout();

    // Step 6: Sign-in step (already logged in, auto-proceed to address)
    await app.checkoutPage.proceedToAddress();

    // Step 7: Fill billing details
    await app.checkoutPage.fillBillingAddress({
      street: '123 Test Street',
      city: 'Test City',
      state: 'Test State',
      country: 'US',
      postalCode: '12345',
    });
    await app.checkoutPage.proceedToPayment();

    // Step 8: Complete purchase via Bank Transfer
    await app.checkoutPage.fillBankTransferPayment({
      bankName: 'Test Bank',
      accountName: 'Jane Doe',
      accountNumber: '1234567890',
    });
    await app.checkoutPage.confirmOrder();

    // Step 9: Verify success message
    await app.checkoutPage.verifyPaymentSuccess();
  });
});
