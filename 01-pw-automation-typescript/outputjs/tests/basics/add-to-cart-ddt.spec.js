"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const test_1 = require("@playwright/test");
const TopMenuPage_1 = require("../../pages/TopMenuPage");
const LoginPage_1 = require("../../pages/LoginPage");
const DashboardPage_1 = require("../../pages/DashboardPage");
const ProductDetailsPage_1 = require("../../pages/ProductDetailsPage");
const fileUtils_1 = require("../../utils/fileUtils");
const testdata = (0, fileUtils_1.readCSV)('testData.csv');
test_1.test.describe("Product search test", () => {
    for (const data of testdata) {
        (0, test_1.test)(`Product search and add to cart with ${data.product}`, async ({ page }) => {
            const loginPage = new LoginPage_1.LoginPage(page);
            const dashboardPage = new DashboardPage_1.DashboardPage(page);
            const productDetailsPage = new ProductDetailsPage_1.ProductDetailsPage(page);
            const topMenuPage = new TopMenuPage_1.TopMenuPage(page);
            //  if value in the right is not available use right  null >
            const testURL = process.env.BASE_URL ?? '';
            const uname = process.env.UNAME ?? '';
            const password = process.env.PASSWORD ?? '';
            // Login using valid credentials - Login is successful 
            await loginPage.openTestApp(testURL + '/login');
            await loginPage.login(uname, password);
            // Enter product name “Laptops” in search bar - Search bar accepts input 
            await dashboardPage.enterProductNameToSearch(data.product);
            // Click "Search" icon - Relevant products displayed 
            await dashboardPage.clickSearchButton();
            // Validate only searched category products are displayed - Only matching category products are returned 
            await dashboardPage.checkProductList(data.product);
            // Select first product from searched items - Product details page opens 
            await dashboardPage.clickOnFirstProductFromList();
            // Click on "Add to Cart" button - Product should get added to cart
            await productDetailsPage.addProductToCart();
            await productDetailsPage.checkIfProductAddedSuccessfully(data.itemsInCart);
            // Logout from portal - User should get logged out
            await topMenuPage.logoutFromApp();
        });
    }
});
// JS>
// require('dotenv').config();
// const { test } = require('@playwright/test');
// const { LoginPage } = require('../../pages/LoginPage');
// const { DashboardPage } = require('../../pages/DashboardPage');
// const { ProductDetailsPage } = require('../../pages/ProductDetailsPage');
// const { TopMenuPage } = require('../../pages/TopMenuPage');
// const { readCSV } = require('../../utils/fileUtils');
// const testdata = readCSV('testData.csv');
// // NEED TO CHANGE IN THE package.json  "scripts": { "test:qa": "cross-env TEST_ENV=qa npx playwright test add-to-cart-ddt"
// test.describe("Product search test", () => {
//     for (const data of testdata) {
//         // data.product added from the file testData.csv
//         test(`Product search and add to cart with ${data.product}`, async ({ page }) => {
//             const loginPage = new LoginPage(page);
//             const dashboardPage = new DashboardPage(page);
//             const productDetailsPage = new ProductDetailsPage(page);
//             const topMenuPage = new TopMenuPage(page);
//             // Login using valid credentials - Login is successful 
//             await loginPage.openTestApp(process.env.BASE_URL + '/login');
//             await loginPage.login(process.env.UNAME, process.env.PASSWORD);
//             // Enter product name “Laptops” in search bar - Search bar accepts input // data.product added from the file testData.csv
//             await dashboardPage.enterProductNameToSearch(data.product);
//             // Click "Search" icon - Relevant products displayed 
//             await dashboardPage.clickSearchButton();
//             // Validate only searched category products are displayed - Only matching category products are returned // data.product added from the file testData.csv
//             await dashboardPage.checkProductList(data.product);
//             // Select first product from searched items - Product details page opens 
//             await dashboardPage.clickOnFirstProductFromList();
//             // Click on "Add to Cart" button - Product should get added to cart // data.itemsInCart added from the file testData.csv
//             await productDetailsPage.addProductToCart();
//             await productDetailsPage.checkIfProductAddedSuccessfully(data.itemsInCart); 
//             // Logout from portal - User should get logged out
//             await topMenuPage.logoutFromApp();
//         })
//     }
// })
//# sourceMappingURL=add-to-cart-ddt.spec.js.map