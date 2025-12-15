"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.setDefaultPaymentMethod = exports.removePaymentMethod = exports.addPaymentMethod = exports.getTransactions = exports.addMoney = exports.getWalletData = void 0;
const jsonStore_1 = require("../utils/jsonStore");
const walletStore = new jsonStore_1.JsonStore('wallet.json');
const getWalletData = async (req, res) => {
    try {
        const userId = req.params.userId || '1';
        const walletData = await walletStore.read();
        if (walletData.userId !== userId) {
            return res.status(404).json({ error: 'Wallet not found' });
        }
        res.json(walletData);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch wallet data' });
    }
};
exports.getWalletData = getWalletData;
const addMoney = async (req, res) => {
    try {
        const { amount, paymentMethod } = req.body;
        if (!amount || amount <= 0) {
            return res.status(400).json({ error: 'Invalid amount' });
        }
        const walletData = await walletStore.read();
        // Update balance
        walletData.balance += amount;
        // Add transaction
        const newTransaction = {
            id: `TXN-${Date.now()}`,
            type: 'credit',
            category: 'topup',
            amount,
            title: 'Wallet Top-up',
            description: `Added via ${paymentMethod || 'UPI'}`,
            paymentMethod: paymentMethod || 'UPI',
            status: 'completed',
            timestamp: new Date().toISOString()
        };
        walletData.transactions.unshift(newTransaction);
        await walletStore.write(walletData);
        res.json({
            success: true,
            newBalance: walletData.balance,
            transaction: newTransaction
        });
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to add money' });
    }
};
exports.addMoney = addMoney;
const getTransactions = async (req, res) => {
    try {
        const userId = req.params.userId || '1';
        const { type, category, limit } = req.query;
        const walletData = await walletStore.read();
        if (walletData.userId !== userId) {
            return res.status(404).json({ error: 'Wallet not found' });
        }
        let transactions = walletData.transactions;
        // Filter by type
        if (type) {
            transactions = transactions.filter((t) => t.type === type);
        }
        // Filter by category
        if (category) {
            transactions = transactions.filter((t) => t.category === category);
        }
        // Limit results
        if (limit) {
            transactions = transactions.slice(0, parseInt(limit));
        }
        res.json(transactions);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch transactions' });
    }
};
exports.getTransactions = getTransactions;
const addPaymentMethod = async (req, res) => {
    try {
        const { type, provider, identifier, cardNumber, cardType, expiryDate } = req.body;
        const walletData = await walletStore.read();
        const newPaymentMethod = {
            id: `PM-${Date.now().toString().slice(-6)}`,
            type,
            provider,
            identifier: identifier || undefined,
            cardNumber: cardNumber || undefined,
            cardType: cardType || undefined,
            expiryDate: expiryDate || undefined,
            isDefault: walletData.paymentMethods.length === 0,
            isVerified: true,
            addedDate: new Date().toISOString()
        };
        walletData.paymentMethods.push(newPaymentMethod);
        await walletStore.write(walletData);
        res.json({ success: true, paymentMethod: newPaymentMethod });
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to add payment method' });
    }
};
exports.addPaymentMethod = addPaymentMethod;
const removePaymentMethod = async (req, res) => {
    try {
        const { methodId } = req.params;
        const walletData = await walletStore.read();
        const methodIndex = walletData.paymentMethods.findIndex((m) => m.id === methodId);
        if (methodIndex === -1) {
            return res.status(404).json({ error: 'Payment method not found' });
        }
        walletData.paymentMethods.splice(methodIndex, 1);
        await walletStore.write(walletData);
        res.json({ success: true, message: 'Payment method removed' });
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to remove payment method' });
    }
};
exports.removePaymentMethod = removePaymentMethod;
const setDefaultPaymentMethod = async (req, res) => {
    try {
        const { methodId } = req.params;
        const walletData = await walletStore.read();
        // Set all to non-default
        walletData.paymentMethods.forEach((m) => {
            m.isDefault = false;
        });
        // Set selected as default
        const method = walletData.paymentMethods.find((m) => m.id === methodId);
        if (!method) {
            return res.status(404).json({ error: 'Payment method not found' });
        }
        method.isDefault = true;
        await walletStore.write(walletData);
        res.json({ success: true, message: 'Default payment method updated' });
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to update default payment method' });
    }
};
exports.setDefaultPaymentMethod = setDefaultPaymentMethod;
