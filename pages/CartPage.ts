import { BasePage } from './BasePage';
import { expect } from '@playwright/test';

export class CartPage extends BasePage {

  async expectLoaded() {
    await expect(this.page.locator('.cart_list')).toBeVisible();
  }

  async expectProduct(productName: string) {
    await expect(this.page.locator('.cart_item'))
      .toContainText(productName);
  }

  async removeProduct() {
    await this.page.locator('button:has-text("Remove")').click();
  }

  async goToCheckout() {
    await this.page.locator('#checkout').click();
  }
}