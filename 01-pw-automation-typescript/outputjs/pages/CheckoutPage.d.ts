import { Page, Locator } from '@playwright/test';
export declare class CheckoutPage {
    readonly page: Page;
    readonly phoneTextbox: Locator;
    readonly shipAddress1: Locator;
    readonly shipCity: Locator;
    readonly shipState: Locator;
    readonly shipZipCode: Locator;
    readonly shipCountry: Locator;
    readonly cardName: Locator;
    readonly cardNumber: Locator;
    readonly cardExpiry: Locator;
    readonly cardCVV: Locator;
    readonly placeOrderButton: Locator;
    constructor(page: Page);
    fillPhoneNumber(phoneNumber: string): Promise<void>;
    fillShipAddress1(shipAddr1: string): Promise<void>;
    fillShipCity(city: string): Promise<void>;
    fillShipState(state: string): Promise<void>;
    fillShipZipCode(zipCode: string): Promise<void>;
    fillShipCountry(country: string): Promise<void>;
    fillCardName(cdName: string): Promise<void>;
    fillCardNumber(cardNum: string): Promise<void>;
    fillCardExpiry(cardExp: string): Promise<void>;
    fillCardCVV(cdcvv: string): Promise<void>;
    clickPlaceOrderButton(): Promise<void>;
}
//# sourceMappingURL=CheckoutPage.d.ts.map