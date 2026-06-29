import { BasePage } from './BasePage';
import { expect } from '@playwright/test';

export class InventoryPage extends BasePage {

  async expectLoaded() {
    await expect(this.page).toHaveURL(/inventory/);
    await expect(this.page.locator('.title')).toHaveText('Products');
  }

  async addBackpack() {
    await this.click('#add-to-cart-sauce-labs-backpack');
  }

  async goToCart() {
    await this.click('.shopping_cart_link');
  }
}