import mongoose from 'mongoose';
import Wallet from '../models/Wallet';
import Transaction from '../models/Transaction';

/**
 * Perform an atomic balance transfer with transaction logging.
 * @param userId User's ID
 * @param amount Amount to deduct (positive value)
 * @param type Transaction type
 * @param description Description
 * @param tripId Optional Trip ID
 */
export const deductBalance = async (
  userId: string | mongoose.Types.ObjectId,
  amount: number,
  type: 'DEBIT' | 'REFUND' | 'COMMISSION' | 'TOPUP',
  description: string,
  tripId?: string | mongoose.Types.ObjectId
) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const wallet = await Wallet.findOne({ userId }).session(session);
    if (!wallet) throw new Error('Wallet not found');
    if (wallet.balance < amount) throw new Error('Insufficient balance');

    const balanceBefore = wallet.balance;
    wallet.balance -= amount;
    await wallet.save({ session });

    await Transaction.create([{
      userId,
      tripId,
      amount,
      type,
      description,
      balanceBefore,
      balanceAfter: wallet.balance,
      status: 'SUCCESS'
    }], { session });

    await session.commitTransaction();
    return wallet;
  } catch (error) {
    await session.abortTransaction();
    throw error;
  } finally {
    session.endSession();
  }
};

/**
 * Perform an atomic balance addition with transaction logging.
 */
export const addBalance = async (
  userId: string | mongoose.Types.ObjectId,
  amount: number,
  type: 'CREDIT' | 'TOPUP' | 'REFUND',
  description: string,
  tripId?: string | mongoose.Types.ObjectId
) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const wallet = await Wallet.findOne({ userId }).session(session);
    if (!wallet) throw new Error('Wallet not found');

    const balanceBefore = wallet.balance;
    wallet.balance += amount;
    await wallet.save({ session });

    await Transaction.create([{
      userId,
      tripId,
      amount,
      type,
      description,
      balanceBefore,
      balanceAfter: wallet.balance,
      status: 'SUCCESS'
    }], { session });

    await session.commitTransaction();
    return wallet;
  } catch (error) {
    await session.abortTransaction();
    throw error;
  } finally {
    session.endSession();
  }
};
