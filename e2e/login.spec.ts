import { test, expect } from '../fixtures/fixtures';

test('Login exitoso', async ({ inventoryPage }) => {
  await inventoryPage.expectLoaded();
});