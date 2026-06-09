import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';
import { ProductsPage } from './pages/ProductsPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';

test.describe('Checkout', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
  });

  test('should complete checkout with a valid order', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await productsPage.addToCartByName('Sauce Labs Backpack');
    await productsPage.openCart();
    await cartPage.checkout();

    await checkoutPage.fillForm('Camila', 'Gomo', '01310-100');
    await checkoutPage.continue();
    await checkoutPage.finish();

    await expect(checkoutPage.confirmationHeader).toHaveText('Thank you for your order!');
  });

  test('should not proceed when checkout form is empty', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await productsPage.addToCartByName('Sauce Labs Bike Light');
    await productsPage.openCart();
    await cartPage.checkout();

    await checkoutPage.continue();

    await expect(page.locator('[data-test="error"]')).toBeVisible();
  });
});
