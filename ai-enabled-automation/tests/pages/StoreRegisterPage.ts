import { type Locator, type Page } from '@playwright/test';

export class StoreRegisterPage {
  readonly heading: Locator;

  constructor(page: Page) {
    this.heading = page.getByRole('heading', { name: 'Create your account' });
  }
}
