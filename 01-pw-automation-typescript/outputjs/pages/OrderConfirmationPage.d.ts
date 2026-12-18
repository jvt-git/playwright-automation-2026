import { Page, Locator } from '@playwright/test';
export declare class OrderConfirmationPage {
    readonly page: Page;
    readonly confirmTitleText: Locator;
    readonly orderNumberText: Locator;
    readonly continueShoppingButton: Locator;
    constructor(page: Page);
    checkIfOrderPlacedSuccessfully(msg: string): Promise<void>;
    getOrderID(): Promise<string>;
    clickOnContinueShoppingButton(): Promise<void>;
}
//# sourceMappingURL=OrderConfirmationPage.d.ts.map