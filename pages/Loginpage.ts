import { BasePage } from './BasePage';

export class LoginPage extends BasePage {

  async open() {
    await this.goto('https://www.saucedemo.com/');
  }

  async login(user: string, pass: string) {
    await this.fill('#user-name', user);
    await this.fill('#password', pass);
    await this.click('#login-button');
  }
}