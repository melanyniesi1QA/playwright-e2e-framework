import { test } from '../fixtures/fixtures';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { products } from '../utils/test-data';

test.describe('Purchase flow', () => {

  for (const product of products) {

    test(`Compra producto: ${product.name}`, async ({ inventoryPage, page }) => {
      const cartPage = new CartPage(page);
      const checkoutPage = new CheckoutPage(page);

      await inventoryPage.expectLoaded();

      await page.locator(product.id).click();

      await inventoryPage.goToCart();

      await cartPage.expectProduct(product.name);
      await cartPage.goToCheckout();

      await checkoutPage.fillCheckoutInformation(
        'Melany',
        'Niesi',
        '1884'
      );

      await checkoutPage.continue();
      await checkoutPage.finish();

      await checkoutPage.expectOrderCompleted();
    });

  }

});