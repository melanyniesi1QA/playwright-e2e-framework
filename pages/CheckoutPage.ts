import { BasePage } from './BasePage';
import { expect } from '@playwright/test';

export class CheckoutPage extends BasePage {

  async expectLoaded() {
    await expect(this.page.locator('.title'))
      .toHaveText('Checkout: Your Information');
  }

  async fillCheckoutInformation(
    firstName: string,
    lastName: string,
    postalCode: string
  ) {
    await this.fill('#first-name', firstName);
    await this.fill('#last-name', lastName);
    await this.fill('#postal-code', postalCode);
  }

  async continue() {
    await this.click('#continue');
  }

  async finish() {
    await this.click('#finish');
  }

  async expectOrderCompleted() {
    await expect(this.page.locator('.complete-header'))
      .toHaveText('Thank you for your order!');
  }
}