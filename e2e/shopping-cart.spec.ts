import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';
import { ProductsPage } from './pages/ProductsPage';
import { CartPage } from './pages/CartPage';

test.describe('Shopping Cart', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
  });

  test('should add a product to the cart', async ({ page }) => {
    const productsPage = new ProductsPage(page);

    await productsPage.addToCartByName('Sauce Labs Backpack');

    await expect(productsPage.cartBadge).toHaveText('1');
  });

  test('should add multiple products and reflect correct count in cart', async ({ page }) => {
    const productsPage = new ProductsPage(page);

    await productsPage.addToCartByName('Sauce Labs Backpack');
    await productsPage.addToCartByName('Sauce Labs Bike Light');

    const count = await productsPage.getCartCount();
    expect(count).toBe(2);
  });

  test('should display added products inside the cart page', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    await productsPage.addToCartByName('Sauce Labs Fleece Jacket');
    await productsPage.openCart();

    const items = await cartPage.getItemNames();
    expect(items).toContain('Sauce Labs Fleece Jacket');
  });

  test('should remove a product from the cart', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    await productsPage.addToCartByName('Sauce Labs Onesie');
    await productsPage.openCart();

    await cartPage.removeItem('Sauce Labs Onesie');

    const count = await cartPage.getItemCount();
    expect(count).toBe(0);
  });

  test('should navigate back to products after clicking continue shopping', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    await productsPage.openCart();
    await cartPage.continueShopping();

    await expect(productsPage.title).toHaveText('Products');
  });
});
