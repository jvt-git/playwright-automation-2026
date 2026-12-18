import { Page, Locator } from '@playwright/test';
export declare class MyProfilePage {
    readonly page: Page;
    readonly phoneNumberTextbox: Locator;
    readonly saveChangesButton: Locator;
    readonly updateProfileSuccessMsgText: Locator;
    constructor(page: Page);
    addNewPhoneNumber(pnumber: string): Promise<void>;
    clickSaveChangesButton(): Promise<void>;
    checkIfTheProfileGotUpdatedSuccessfully(successMsg: string): Promise<void>;
}
//# sourceMappingURL=MyProfilePage.d.ts.map