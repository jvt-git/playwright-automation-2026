import { Page, Locator } from '@playwright/test';
export declare class MyOrdersPage {
    readonly page: Page;
    readonly orderCardDiv: Locator;
    constructor(page: Page);
    clickOnOrderFromFile(filename: string): Promise<void>;
}
//# sourceMappingURL=MyOrdersPage.d.ts.map