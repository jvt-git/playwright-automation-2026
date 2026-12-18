import { Page, Locator } from '@playwright/test';
export declare class LoginPage {
    readonly page: Page;
    readonly username_field: Locator;
    readonly password_field: Locator;
    readonly loginButton: Locator;
    constructor(page: Page);
    login(username: string, password: string): Promise<void>;
    openTestApp(url: string): Promise<void>;
}
//# sourceMappingURL=LoginPage.d.ts.map