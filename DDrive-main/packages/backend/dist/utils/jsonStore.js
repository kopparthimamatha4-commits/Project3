"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.JsonStore = void 0;
const promises_1 = __importDefault(require("fs/promises"));
const path_1 = __importDefault(require("path"));
const DATA_DIR = path_1.default.join(process.cwd(), 'data');
class JsonStore {
    constructor(fileName) {
        this.filePath = path_1.default.join(DATA_DIR, fileName);
    }
    async read() {
        try {
            const data = await promises_1.default.readFile(this.filePath, 'utf-8');
            try {
                return JSON.parse(data);
            }
            catch (parseError) {
                console.error(`❌ Error parsing JSON file ${this.filePath}:`, parseError);
                // Return default/empty structure if file is corrupt
                return [];
            }
        }
        catch (error) {
            if (error.code === 'ENOENT') {
                // Return default empty structure if file doesn't exist
                // Assuming array by default for most collections, but explicit handling might be needed
                return [];
            }
            throw error;
        }
    }
    async write(data) {
        await promises_1.default.mkdir(DATA_DIR, { recursive: true });
        await promises_1.default.writeFile(this.filePath, JSON.stringify(data, null, 2));
    }
    async update(updater) {
        const data = await this.read();
        const updatedData = updater(data);
        await this.write(updatedData);
        return updatedData;
    }
}
exports.JsonStore = JsonStore;
