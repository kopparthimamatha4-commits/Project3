import { Request, Response } from 'express';
import { User, Transaction } from '../models';
import mongoose from 'mongoose';

export const getWalletData = async (req: Request, res: Response) => {
    try {
        const userId = req.params.userId || (req as any).user?.id || 'ac4d8488-3f67-4929-b5a0-0f6f4628ad83';

        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ error: 'User/Wallet not found' });
        }

        const transactions = await Transaction.find({ userId: new mongoose.Types.ObjectId(userId) }).sort({ createdAt: -1 });

        res.json({
            userId: user._id,
            balance: user.walletBalance || 0,
            currency: 'INR',
            status: 'active',
            paymentMethods: user.paymentMethods || [],
            transactions: transactions.map(t => ({
                id: t._id,
                type: t.type,
                amount: t.amount,
                title: t.title,
                description: t.description,
                status: t.status,
                timestamp: t.createdAt,
                method: t.method
            }))
        });
    } catch (error) {
        console.error('getWalletData error:', error);
        res.status(500).json({ error: 'Failed to fetch wallet data' });
    }
};

export const addMoney = async (req: Request, res: Response) => {
    try {
        const { amount, paymentMethod } = req.body;
        const userId = (req as any).user?.id || 'ac4d8488-3f67-4929-b5a0-0f6f4628ad83';

        if (!amount || amount <= 0) {
            return res.status(400).json({ error: 'Invalid amount' });
        }

        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        // Update balance
        user.walletBalance = (user.walletBalance || 0) + amount;
        await user.save();

        // Add transaction
        const transaction = new Transaction({
            userId: user._id,
            type: 'credit',
            amount,
            title: 'Wallet Top-up',
            description: `Added via ${paymentMethod || 'UPI'}`,
            method: paymentMethod || 'UPI',
            status: 'completed'
        });

        await transaction.save();

        res.json({
            success: true,
            newBalance: user.walletBalance,
            transaction: {
                id: transaction._id,
                type: transaction.type,
                amount: transaction.amount,
                title: transaction.title,
                status: transaction.status,
                timestamp: transaction.createdAt
            }
        });
    } catch (error) {
        console.error('addMoney error:', error);
        res.status(500).json({ error: 'Failed to add money' });
    }
};

export const getTransactions = async (req: Request, res: Response) => {
    try {
        const userId = req.params.userId || (req as any).user?.id || 'ac4d8488-3f67-4929-b5a0-0f6f4628ad83';
        const { type, limit } = req.query;

        const query: any = { userId: new mongoose.Types.ObjectId(userId) };
        if (type) query.type = type;

        let transactionsQuery = Transaction.find(query).sort({ createdAt: -1 });
        if (limit) transactionsQuery = transactionsQuery.limit(parseInt(limit as string));

        const transactions = await transactionsQuery;

        res.json(transactions);
    } catch (error) {
        console.error('getTransactions error:', error);
        res.status(500).json({ error: 'Failed to fetch transactions' });
    }
};

export const addPaymentMethod = async (req: Request, res: Response) => {
    try {
        const { type, provider, identifier, cardNumber, cardType, expiryDate } = req.body;
        const userId = (req as any).user?.id || 'ac4d8488-3f67-4929-b5a0-0f6f4628ad83';

        const user = await User.findById(userId);
        if (!user) return res.status(404).json({ error: 'User not found' });

        const newPaymentMethod = {
            id: `PM-${Date.now().toString().slice(-6)}`,
            type,
            provider,
            identifier,
            cardNumber: cardNumber ? `**** **** **** ${cardNumber.slice(-4)}` : undefined,
            cardType,
            expiryDate,
            isDefault: (user.paymentMethods || []).length === 0,
            isVerified: true,
            addedDate: new Date().toISOString()
        };

        if (!user.paymentMethods) user.paymentMethods = [];
        user.paymentMethods.push(newPaymentMethod);
        await user.save();

        res.json({ success: true, paymentMethod: newPaymentMethod });
    } catch (error) {
        console.error('addPaymentMethod error:', error);
        res.status(500).json({ error: 'Failed to add payment method' });
    }
};

export const removePaymentMethod = async (req: Request, res: Response) => {
    try {
        const { methodId } = req.params;
        const userId = (req as any).user?.id || 'ac4d8488-3f67-4929-b5a0-0f6f4628ad83';

        const user = await User.findById(userId);
        if (!user) return res.status(404).json({ error: 'User not found' });

        user.paymentMethods = (user.paymentMethods || []).filter((m: any) => m.id !== methodId);
        await user.save();

        res.json({ success: true, message: 'Payment method removed' });
    } catch (error) {
        console.error('removePaymentMethod error:', error);
        res.status(500).json({ error: 'Failed to remove payment method' });
    }
};

export const withdraw = async (req: Request, res: Response) => {
    try {
        const { amount, bankDetails } = req.body;
        const userId = (req as any).user?.id;

        if (!userId) {
            return res.status(401).json({ error: 'Unauthorized' });
        }

        if (!amount || amount <= 0) {
            return res.status(400).json({ error: 'Invalid amount' });
        }

        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        if ((user.walletBalance || 0) < amount) {
            return res.status(400).json({ error: 'Insufficient balance' });
        }

        // Deduct balance
        user.walletBalance -= amount;
        await user.save();

        // Create transaction
        const transaction = new Transaction({
            userId: user._id,
            type: 'debit',
            amount,
            title: 'Withdrawal',
            description: `Withdrawal to bank account ${bankDetails?.accountNumber?.slice(-4) || ''}`,
            method: 'bank_transfer',
            status: 'completed' // Usually pending, but completing for simplicity in this flow
        });

        await transaction.save();

        res.json({
            success: true,
            newBalance: user.walletBalance,
            transaction: {
                id: transaction._id,
                amount: transaction.amount,
                status: transaction.status,
                timestamp: transaction.createdAt
            }
        });
    } catch (error) {
        console.error('Withdraw error:', error);
        res.status(500).json({ error: 'Failed to process withdrawal' });
    }
};

export const setDefaultPaymentMethod = async (req: Request, res: Response) => {
    try {
        const { methodId } = req.params;
        const userId = (req as any).user?.id || 'ac4d8488-3f67-4929-b5a0-0f6f4628ad83';

        const user = await User.findById(userId);
        if (!user) return res.status(404).json({ error: 'User not found' });

        if (!user.paymentMethods) return res.status(404).json({ error: 'No payment methods found' });

        user.paymentMethods.forEach((m: any) => {
            m.isDefault = m.id === methodId;
        });

        // Mark as modified if it's a mixed type or nested
        user.markModified('paymentMethods');
        await user.save();

        res.json({ success: true, message: 'Default payment method updated' });
    } catch (error) {
        console.error('setDefaultPaymentMethod error:', error);
        res.status(500).json({ error: 'Failed to update default payment method' });
    }
};
