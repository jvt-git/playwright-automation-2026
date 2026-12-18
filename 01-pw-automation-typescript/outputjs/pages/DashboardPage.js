"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DashboardPage = void 0;
const test_1 = require("@playwright/test");
class DashboardPage {
    page;
    searchbarTextbox;
    searchIcon;
    searchedProductNames;
    productCategory;
    constructor(page) {
        this.page = page;
        this.searchbarTextbox = page.locator("#store-search-input");
        this.searchIcon = page.locator("#store-search-btn");
        this.searchedProductNames = page.locator(".product-name");
        this.productCategory = page.locator(".product-category");
    }
    async enterProductNameToSearch(productName) {
        await this.searchbarTextbox.fill(productName);
    }
    async clickSearchButton() {
        await this.searchIcon.click();
    }
    async checkProductList(productName) {
        for (const category of await this.productCategory.all()) {
            await (0, test_1.expect)(category).toHaveText(productName);
        }
    }
    async clickOnFirstProductFromList() {
        await this.searchedProductNames.first().click();
    }
}
exports.DashboardPage = DashboardPage;
//# sourceMappingURL=DashboardPage.js.map