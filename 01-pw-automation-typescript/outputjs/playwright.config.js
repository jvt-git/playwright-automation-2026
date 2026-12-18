"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const test_1 = require("@playwright/test");
const dotenv = __importStar(require("dotenv"));
const fs = __importStar(require("fs"));
// needed for .env files to process
const envFile = `.env.${process.env.TEST_ENV || 'dev'}`;
if (fs.existsSync(envFile)) {
    dotenv.config({ path: envFile });
}
else {
    dotenv.config();
}
exports.default = (0, test_1.defineConfig)({
    testDir: './tests',
    // workers are test number > fullyParallel true > every test run as separate worker, if 
    // false . need to setup workers
    fullyParallel: false,
    // workers can be 1, 2, 3
    workers: 1,
    // Reporters in www.playwright > list reports
    reporter: [
        ['allure-playwright', { resultsDir: 'allure-rp' }], ['html', { outputFolder: 'reports' }], ['json', { outputFile: 'reports/samplejsonreport.json' }], ['dot'], ['line'], ['github'], ['list']
    ],
    // reporter: process.env.CI ? 'github' : 'html',
    timeout: 30000,
    // how many times to retry 1 , 2 or 3
    retries: 1,
    expect: {
        timeout: 10000,
    },
    // for all projects
    use: {
        // trace: 'retain-on-first-retry',
        trace: 'retain-on-first-failure',
        browserName: 'chromium',
        // headless: true,
        locale: 'en-US',
        timezoneId: 'America/Los_Angeles',
        colorScheme: 'light',
        ignoreHTTPSErrors: true,
        screenshot: 'on-first-failure',
        video: 'on-first-retry'
    },
    projects: [
        {
            //     // specific project
            name: 'chrome',
            use: {
                ...test_1.devices['Desktop Chrome'],
                headless: false,
                // viewport: { width: 200, height: 100 },
                // Emulation options at www.playwright.com
                locale: 'en-US',
                timezoneId: 'America/Los_Angeles',
                colorScheme: 'dark',
                ignoreHTTPSErrors: false
            }
        },
        // įjungti testus kitose naršyklėse > npx playwright test order-history-and-tracking  --project='safari'
        {
            name: 'firefox',
            use: {
                ...test_1.devices['Desktop Firefox'],
                // headless: false,
            }
        },
        {
            name: 'safari',
            use: {
                ...test_1.devices['Desktop Safari'],
            }
        },
        // įjungti testus mobiliųjų telefonų atvaizdavime > 
        // npx playwright test --project="iPhone15-pro-landscape" -g "Serial tests"
        // npx playwright test order-history-and-tracking  --project='iPhone15-pro-landscape'
        // {
        //   name: 'iPhone15-pro-landscape',
        //   use: {
        //     ...devices['iPhone 15 Pro landscape'],
        //     // headless: false,
        //   }
        // }
    ]
});
// // @ts-check
// import { defineConfig, devices } from '@playwright/test';
// export default defineConfig({
//   testDir: './tests',
//   fullyParallel: true,
//   reporter: 'html',
//   timeout: 45000, 
//   expect: {
//     timeout:10000,
//   },
//   use: {
//     trace: 'on-first-retry',
//     browserName: 'chromium',
//     headless: false,
//   },
// });
// require('dotenv').config();
// import { defineConfig } from '@playwright/test';
// import dotenv from 'dotenv';
// dotenv.config();
// export default defineConfig({
//     testDir: './tests',
//     fullyParallel: true,
//     reporter: 'html',
//     timeout: 45000,
//     expect: {
//         timeout: 10000,
//     },
//     use: {
//         trace: 'on-first-retry',
//         browserName: 'chromium',
//         headless: false,
//     },
// });
/* Configure projects for major browsers */
// projects: [
//   {
//     name: 'chromium',
//     use: { ...devices['Desktop Chrome'] },
//   },
//   {
//     name: 'firefox',
//     use: { ...devices['Desktop Firefox'] },
//   },
//   {
//     name: 'webkit',
//     use: { ...devices['Desktop Safari'] },
//   },
//   /* Test against mobile viewports. */
//   // {
//   //   name: 'Mobile Chrome',
//   //   use: { ...devices['Pixel 5'] },
//   // },
//   // {
//   //   name: 'Mobile Safari',
//   //   use: { ...devices['iPhone 12'] },
//   // },
//   /* Test against branded browsers. */
//   // {
//   //   name: 'Microsoft Edge',
//   //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
//   // },
//   // {
//   //   name: 'Google Chrome',
//   //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
//   // },
// ],
/* Run your local dev server before starting the tests */
// webServer: {
//   command: 'npm run start',
//   url: 'http://localhost:3000',
//   reuseExistingServer: !process.env.CI,
// },
//# sourceMappingURL=playwright.config.js.map