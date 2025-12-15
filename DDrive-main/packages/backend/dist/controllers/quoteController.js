"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllQuotes = exports.getRandomQuote = void 0;
const jsonStore_1 = require("../utils/jsonStore");
const quotesStore = new jsonStore_1.JsonStore('quotes.json');
const getRandomQuote = async (req, res) => {
    try {
        const data = await quotesStore.read();
        const quotes = data.quotes || [];
        if (quotes.length === 0) {
            return res.json({ quote: 'Your journey, our priority' });
        }
        const randomIndex = Math.floor(Math.random() * quotes.length);
        res.json({ quote: quotes[randomIndex] });
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch quote' });
    }
};
exports.getRandomQuote = getRandomQuote;
const getAllQuotes = async (req, res) => {
    try {
        const data = await quotesStore.read();
        res.json(data);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch quotes' });
    }
};
exports.getAllQuotes = getAllQuotes;
