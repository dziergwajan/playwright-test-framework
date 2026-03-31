import { test, expect } from '../../fixtures/baseTest';

test.describe('Purchase Happy Path', () => {

  test('Login, add product to cart, and complete checkout', async ({ page, app, defaultUser }) => {
    // Step 1: Navigate to the home page and verify products are visible
    await page.goto('/');
    await app.homePage.verifyHomePage();

    // Step 2: Navigate to the login page and sign in
    await app.nav.goToSignIn();
    await app.loginPage.verifyLoginPage();
    await app.loginPage.login(defaultUser);

    // Step 3: Verify we are logged in by checking the account page loads
    await expect(page).toHaveURL(/.*\/account/, { timeout: 10000 });

    // Step 4: Go back to the product listing
    await app.nav.goToHome();
    await app.homePage.verifyHomePage();

    // Step 5: Open the first product and add it to the cart
    await app.homePage.openFirstProduct();
    await app.productDetailPage.verifyProductDetailPage();
    await app.productDetailPage.addToCart();

    // Step 6: Navigate to checkout via the cart icon
    await app.nav.goToCart();

    // Step 7: Proceed through checkout steps
    await app.checkoutPage.proceedToCheckout();

    // Step 8: Sign-in step — already logged in, proceed to address
    await app.checkoutPage.proceedToAddress();

    // Step 9: Fill in the billing address
    await app.checkoutPage.fillBillingAddress({
      street: '123 Test Street',
      city: 'Test City',
      state: 'Test State',
      country: 'US',
      postalCode: '12345',
    });
    await app.checkoutPage.proceedToPayment();

    // Step 10: Fill in payment details (Bank Transfer) and confirm the order
    await app.checkoutPage.fillBankTransferPayment({
      bankName: 'Test Bank',
      accountName: 'Jane Doe',
      accountNumber: '1234567890',
    });
    await app.checkoutPage.confirmOrder();

    // Step 11: Verify payment success message is displayed
    await app.checkoutPage.verifyPaymentSuccess();
  });

});
