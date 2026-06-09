import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';
import { ProductsPage } from './pages/ProductsPage';

test.describe('Product Search', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
  });

  test('should display the products inventory page after login', async ({ page }) => {
    const productsPage = new ProductsPage(page);

    await expect(productsPage.title).toHaveText('Products');
    const names = await productsPage.getProductNames();
    expect(names.length).toBeGreaterThan(0);
  });

  test('should sort products by name A to Z', async ({ page }) => {
    const productsPage = new ProductsPage(page);

    await productsPage.sortBy('az');

    const names = await productsPage.getProductNames();
    const sorted = [...names].sort();
    expect(names).toEqual(sorted);
  });

  test('should sort products by name Z to A', async ({ page }) => {
    const productsPage = new ProductsPage(page);

    await productsPage.sortBy('za');

    const names = await productsPage.getProductNames();
    const sorted = [...names].sort().reverse();
    expect(names).toEqual(sorted);
  });

  test('should sort products by price low to high', async ({ page }) => {
    const productsPage = new ProductsPage(page);

    await productsPage.sortBy('lohi');

    const prices = await productsPage.getProductPrices();
    for (let i = 1; i < prices.length; i++) {
      expect(prices[i]).toBeGreaterThanOrEqual(prices[i - 1]);
    }
  });

  test('should sort products by price high to low', async ({ page }) => {
    const productsPage = new ProductsPage(page);

    await productsPage.sortBy('hilo');

    const prices = await productsPage.getProductPrices();
    for (let i = 1; i < prices.length; i++) {
      expect(prices[i]).toBeLessThanOrEqual(prices[i - 1]);
    }
  });
});
