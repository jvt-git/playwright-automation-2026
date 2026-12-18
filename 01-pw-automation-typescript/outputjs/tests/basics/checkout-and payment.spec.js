"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const test_1 = require("@playwright/test");
const TopMenuPage_1 = require("../../pages/TopMenuPage");
const LoginPage_1 = require("../../pages/LoginPage");
const ShoppingCartPage_1 = require("../../pages/ShoppingCartPage");
const CheckoutPage_1 = require("../../pages/CheckoutPage");
const OrderConfirmationPage_1 = require("../../pages/OrderConfirmationPage");
const fileUtils_1 = require("../../utils/fileUtils");
// JS>
// const { test } = require("@playwright/test");
// const { TopMenuPage } = require("../../pages/TopMenuPage");
// const { LoginPage } = require("../../pages/LoginPage");
// const { ShoppingCartPage } = require("../../pages/ShoppingCartPage");
// const { CheckoutPage } = require("../../pages/CheckoutPage");
// const { OrderConfirmationPage } = require("../../pages/OrderConfirmationPage");
// const {writeDataToFile} = require("../../utils/fileUtils");
(0, test_1.test)("@smoke Checkout and Payment", async ({ page }) => {
    const loginPage = new LoginPage_1.LoginPage(page);
    const topMenuPage = new TopMenuPage_1.TopMenuPage(page);
    const shoppingCartPage = new ShoppingCartPage_1.ShoppingCartPage(page);
    const checkoutPage = new CheckoutPage_1.CheckoutPage(page);
    const orderConfirmationPage = new OrderConfirmationPage_1.OrderConfirmationPage(page);
    // User has at least one product in cart
    await loginPage.openTestApp("http://localhost:3000/store/login");
    await loginPage.login("julijvt@yahoo.com", "Jvt1234512345");
    // Go to cart - Cart page displays selected items
    await topMenuPage.clickOnCartIcon();
    // Click "Proceed to Checkout" - Checkout page opens
    await shoppingCartPage.clickOnCheckoutButton();
    // Enter shipping details - Shipping details accepted
    await checkoutPage.fillPhoneNumber("+3704567890");
    await checkoutPage.fillShipAddress1("Adress");
    await checkoutPage.fillShipCity("Lentvaris");
    await checkoutPage.fillShipState("Trakai");
    await checkoutPage.fillShipZipCode("Lt25123");
    await checkoutPage.fillShipCountry("AU");
    // Select payment method and enter payment details - Payment method selected
    await checkoutPage.fillCardName("Jvt");
    await checkoutPage.fillCardNumber("1234456789012345");
    await checkoutPage.fillCardExpiry("11/28");
    await checkoutPage.fillCardCVV("321");
    // Click on “Place Order” button - Order confirmation page with order ID displayed   
    await checkoutPage.clickPlaceOrderButton();
    await orderConfirmationPage.checkIfOrderPlacedSuccessfully("Order Placed Successfully!");
    const orderid = await orderConfirmationPage.getOrderID();
    await (0, fileUtils_1.writeDataToFile)('orders.txt', orderid);
    // Click on “Continue Shopping” button - User redirected to home page
    await orderConfirmationPage.clickOnContinueShoppingButton();
    // Logout from portal - User should get logged out
    await topMenuPage.logoutFromApp();
});
//# sourceMappingURL=checkout-and%20payment.spec.js.map