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
exports.writeDataToFile = writeDataToFile;
exports.readDataFromFile = readDataFromFile;
exports.readCSV = readCSV;
const fs_1 = require("fs");
const fileSys = __importStar(require("fs"));
const path = __importStar(require("path"));
const sync_1 = require("csv-parse/sync");
async function writeDataToFile(filename, data, encoding = 'utf8') {
    try {
        const filepath = path.join(process.cwd(), 'testdata', filename);
        await fs_1.promises.writeFile(filepath, data, encoding);
        console.log(`File with name ${filename} written successfully`);
    }
    catch (error) {
        console.log(`Error writing the file ${filename}`, error);
        throw error;
    }
}
async function readDataFromFile(filename, encoding = 'utf8') {
    try {
        const filepath = path.join(process.cwd(), 'testdata', filename);
        const data = await fs_1.promises.readFile(filepath, encoding);
        console.log(`Successfully read data from file ${filename}`);
        return data;
    }
    catch (error) {
        console.log(`Error reading the file ${filename}`, error);
        throw error;
    }
}
// return anu T > type
function readCSV(filename, encoding = 'utf8') {
    try {
        const filepath = path.join(process.cwd(), 'testdata', filename);
        console.log(filepath);
        const csvFileContent = fileSys.readFileSync(filepath, encoding);
        return (0, sync_1.parse)(csvFileContent, {
            columns: true,
            skip_empty_lines: true
        });
    }
    catch (error) {
        console.log(`Error reading CSV file ${filename}`, error);
        return [];
    }
}
//# sourceMappingURL=fileUtils.js.map