import { Page, Locator } from "@playwright/test";
export declare class OrderDetailsPage {
    readonly page: Page;
    readonly orderStatus: Locator;
    readonly orderID: Locator;
    constructor(page: Page);
    checkTheOrderStatus(ordStatus: string): Promise<void>;
    checkTheOrderID(filename: string): Promise<void>;
}
//# sourceMappingURL=OrderDetailsPage.d.ts.map