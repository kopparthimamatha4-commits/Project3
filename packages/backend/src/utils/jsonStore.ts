import fs from 'fs/promises';
import path from 'path';

const DATA_DIR = path.join(process.cwd(), 'data');

export class JsonStore<T> {
    private filePath: string;

    constructor(fileName: string) {
        this.filePath = path.join(DATA_DIR, fileName);
    }

    async read(): Promise<T> {
        try {
            const data = await fs.readFile(this.filePath, 'utf-8');
            try {
                return JSON.parse(data);
            } catch (parseError) {
                console.error(`❌ Error parsing JSON file ${this.filePath}:`, parseError);
                // Return default/empty structure if file is corrupt
                return [] as any;
            }
        } catch (error: any) {
            if (error.code === 'ENOENT') {
                // Return default empty structure if file doesn't exist
                // Assuming array by default for most collections, but explicit handling might be needed
                return [] as any;
            }
            throw error;
        }
    }

    async write(data: T): Promise<void> {
        await fs.mkdir(DATA_DIR, { recursive: true });
        await fs.writeFile(this.filePath, JSON.stringify(data, null, 2));
    }

    async update(updater: (data: T) => T): Promise<T> {
        const data = await this.read();
        const updatedData = updater(data);
        await this.write(updatedData);
        return updatedData;
    }
}
