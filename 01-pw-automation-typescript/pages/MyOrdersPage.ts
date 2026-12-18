import { Page, Locator } from '@playwright/test';
import {readDataFromFile} from '../utils/fileUtils';

export class MyOrdersPage {
    readonly page: Page;
    readonly orderCardDiv: Locator;

    constructor(page: Page) {
        this.page = page;
        this.orderCardDiv = page.locator(".order-card")

    }

    async clickOnOrderFromFile(filename: string) {
        const ord = await readDataFromFile(filename);
        const orderID = ord.trim();
        await this.orderCardDiv.filter({ hasText: orderID }).getByRole("link").click();
    }

}


// JS >

// const { readDataFromFile } = require('../utils/fileUtils');

// class MyOrdersPage {
//     constructor(page) {
//         this.page = page;
//         this.orderCardDiv = page.locator(".order-card")

//     }

//     async clickOnOrderFromFile(filename) {
//         const ord = await readDataFromFile(filename);
//         const orderID = ord.trim();
//         await this.orderCardDiv.filter({ hasText: orderID }).getByRole("link").click();
//     }

// }

// module.exports = { MyOrdersPage };