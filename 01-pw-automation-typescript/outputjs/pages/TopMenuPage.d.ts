import { Page, Locator } from "@playwright/test";
export declare class TopMenuPage {
    readonly page: Page;
    readonly profileIcon: Locator;
    readonly logoutLink: Locator;
    readonly cartIcon: Locator;
    readonly myOrdersLink: Locator;
    readonly myProfileLink: Locator;
    constructor(page: Page);
    clickProfileIcon(): Promise<void>;
    clickLogoutLink(): Promise<void>;
    logoutFromApp(): Promise<void>;
    clickOnCartIcon(): Promise<void>;
    clickOnMyOrdersLink(): Promise<void>;
    clickOnMyProfileLink(): Promise<void>;
}
//# sourceMappingURL=TopMenuPage.d.ts.map