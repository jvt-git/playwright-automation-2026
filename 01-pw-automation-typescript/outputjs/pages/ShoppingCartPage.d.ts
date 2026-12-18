import { Page, Locator } from "@playwright/test";
export declare class ShoppingCartPage {
    readonly page: Page;
    readonly checkoutButton: Locator;
    constructor(page: Page);
    clickOnCheckoutButton(): Promise<void>;
}
//# sourceMappingURL=ShoppingCartPage.d.ts.map