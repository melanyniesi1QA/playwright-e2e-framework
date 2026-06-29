import { test } from '../fixtures/fixtures';
import { CartPage } from '../pages/CartPage';

test('Agregar un producto al carrito', async ({ inventoryPage, page }) => {
  const cartPage = new CartPage(page);

  await inventoryPage.expectLoaded();

  await inventoryPage.addBackpack();

  await inventoryPage.goToCart();

  await cartPage.expectLoaded();

  await cartPage.expectProduct('Sauce Labs Backpack');
});