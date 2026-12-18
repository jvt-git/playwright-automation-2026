import { Page, Locator } from '@playwright/test';
export declare class DashboardPage {
    readonly page: Page;
    readonly searchbarTextbox: Locator;
    readonly searchIcon: Locator;
    readonly searchedProductNames: Locator;
    readonly productCategory: Locator;
    constructor(page: Page);
    enterProductNameToSearch(productName: string): Promise<void>;
    clickSearchButton(): Promise<void>;
    checkProductList(productName: string): Promise<void>;
    clickOnFirstProductFromList(): Promise<void>;
}
//# sourceMappingURL=DashboardPage.d.ts.map