"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderDetailsPage = void 0;
const test_1 = require("@playwright/test");
const fileUtils_1 = require("../utils/fileUtils");
class OrderDetailsPage {
    page;
    orderStatus;
    orderID;
    constructor(page) {
        this.page = page;
        this.orderStatus = page.locator("#order-detail-status");
        this.orderID = page.locator("#order-detail-heading");
    }
    async checkTheOrderStatus(ordStatus) {
        await (0, test_1.expect)(this.orderStatus).toHaveText(ordStatus);
    }
    async checkTheOrderID(filename) {
        const ord = await (0, fileUtils_1.readDataFromFile)(filename);
        const ord_ID = ord.trim();
        await (0, test_1.expect)(this.orderID).toHaveText(ord_ID);
    }
}
exports.OrderDetailsPage = OrderDetailsPage;
// JS > 
// const { readDataFromFile } = require('../utils/fileUtils');
// const { expect } = require("@playwright/test");
// class OrderDetailsPage {
//     constructor(page) {
//         this.page = page;
//         this.orderStatus = page.locator("#order-detail-status");
//         this.orderID = page.locator("#order-detail-heading");
//     }
//     async checkTheOrderStatus(ordStatus) {
//         await expect(this.orderStatus).toHaveText(ordStatus);
//     }
//     async checkTheOrderID(filename) {
//         const ord = await readDataFromFile(filename);
//         const ord_ID = ord.trim();
//         await expect(this.orderID).toHaveText(ord_ID);
//     }
// }
// module.exports = { OrderDetailsPage };
//# sourceMappingURL=OrderDetailsPage.js.map