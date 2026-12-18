import { test } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { DashboardPage } from '../../pages/DashboardPage';
import { ProductDetailsPage } from '../../pages/ProductDetailsPage';
import { TopMenuPage } from '../../pages/TopMenuPage';

// JS>
// require('dotenv').config();

// const { test } = require('@playwright/test');
// const { LoginPage } = require('../../pages/LoginPage');
// const { DashboardPage } = require('../../pages/DashboardPage');
// const { ProductDetailsPage } = require('../../pages/ProductDetailsPage');
// const { TopMenuPage } = require('../../pages/TopMenuPage');


// For few items in the testData.csv file
// NEED TO CHANGE IN THE package.json  "scripts": { "test:qa": "cross-env TEST_ENV=qa npx playwright test add-to-cart-parameterized"

[
    { product: 'Accessories', itemsInCart: '1' },
    { product: 'Laptops', itemsInCart: '2' }
].forEach(({ product, itemsInCart }) => {

    test(`Product search and add to cart with ${product}`, async ({ page }) => {

        const loginPage = new LoginPage(page);
        const dashboardPage = new DashboardPage(page);
        const productDetailsPage = new ProductDetailsPage(page);
        const topMenuPage = new TopMenuPage(page);

        // Login using valid credentials - Login is successful 
        const testURL = process.env.BASE_URL ?? '';
        const uname = process.env.UNAME ?? '';
        const password = process.env.PASSWORD ?? '';

        await loginPage.openTestApp(testURL + '/login');
        await loginPage.login(uname, password);

        // Enter product name “Laptops” in search bar - Search bar accepts input 
        await dashboardPage.enterProductNameToSearch(product);

        // Click "Search" icon - Relevant products displayed 
        await dashboardPage.clickSearchButton();

        // Validate only searched category products are displayed - Only matching category products are returned 
        await dashboardPage.checkProductList(product);

        // Select first product from searched items - Product details page opens 
        await dashboardPage.clickOnFirstProductFromList();

        // Click on "Add to Cart" button - Product should get added to cart
        await productDetailsPage.addProductToCart();
        await productDetailsPage.checkIfProductAddedSuccessfully(itemsInCart);

        // Logout from portal - User should get logged out
        await topMenuPage.logoutFromApp();
    });
});