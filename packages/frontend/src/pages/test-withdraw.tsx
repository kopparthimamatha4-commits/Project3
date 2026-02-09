import React, { useState } from 'react';
import { X, Wallet, AlertCircle } from 'lucide-react';

export default function TestWithdraw() {
    const [showModal, setShowModal] = useState(false);
    const [amount, setAmount] = useState('');

    return (
        <div style={{ padding: '40px', backgroundColor: '#f8fafc', minHeight: '100vh' }}>
            <h1 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '20px' }}>
                Test Withdraw Button
            </h1>

            <button
                onClick={() => {
                    console.log('Button clicked!');
                    setShowModal(true);
                }}
                style={{
                    padding: '12px 24px',
                    backgroundColor: '#0f172a',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    fontSize: '16px',
                    fontWeight: 'bold',
                    cursor: 'pointer'
                }}
            >
                Open Withdraw Modal
            </button>

            {showModal && (
                <div
                    style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        backgroundColor: 'rgba(0, 0, 0, 0.5)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        zIndex: 99999
                    }}
                    onClick={() => setShowModal(false)}
                >
                    <div
                        style={{
                            backgroundColor: 'white',
                            borderRadius: '16px',
                            padding: '32px',
                            maxWidth: '400px',
                            width: '90%',
                            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)'
                        }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                            <h2 style={{ fontSize: '20px', fontWeight: 'bold', margin: 0 }}>
                                Withdraw Funds
                            </h2>
                            <button
                                onClick={() => setShowModal(false)}
                                style={{
                                    padding: '8px',
                                    backgroundColor: '#f1f5f9',
                                    border: 'none',
                                    borderRadius: '50%',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <div style={{
                            padding: '16px',
                            backgroundColor: '#f8fafc',
                            borderRadius: '8px',
                            marginBottom: '24px',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center'
                        }}>
                            <div>
                                <p style={{ fontSize: '12px', color: '#64748b', marginBottom: '4px' }}>
                                    Available Balance
                                </p>
                                <p style={{ fontSize: '24px', fontWeight: 'bold', margin: 0 }}>
                                    ₹850
                                </p>
                            </div>
                            <Wallet size={32} color="#cbd5e1" />
                        </div>

                        <div style={{ marginBottom: '24px' }}>
                            <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '8px', color: '#334155' }}>
                                Enter Amount
                            </label>
                            <div style={{ position: 'relative' }}>
                                <span style={{
                                    position: 'absolute',
                                    left: '12px',
                                    top: '50%',
                                    transform: 'translateY(-50%)',
                                    fontSize: '18px',
                                    fontWeight: 'bold',
                                    color: '#94a3b8'
                                }}>
                                    ₹
                                </span>
                                <input
                                    type="number"
                                    value={amount}
                                    onChange={(e) => setAmount(e.target.value)}
                                    style={{
                                        width: '100%',
                                        paddingLeft: '32px',
                                        paddingRight: '80px',
                                        paddingTop: '12px',
                                        paddingBottom: '12px',
                                        border: '2px solid #e2e8f0',
                                        borderRadius: '8px',
                                        fontSize: '18px',
                                        fontWeight: 'bold',
                                        outline: 'none'
                                    }}
                                    placeholder="0"
                                />
                                <button
                                    onClick={() => setAmount('850')}
                                    style={{
                                        position: 'absolute',
                                        right: '8px',
                                        top: '50%',
                                        transform: 'translateY(-50%)',
                                        padding: '6px 12px',
                                        backgroundColor: '#f1f5f9',
                                        border: 'none',
                                        borderRadius: '4px',
                                        fontSize: '12px',
                                        fontWeight: 'bold',
                                        cursor: 'pointer',
                                        color: '#64748b'
                                    }}
                                >
                                    MAX
                                </button>
                            </div>
                            <p style={{ fontSize: '12px', color: '#94a3b8', marginTop: '8px' }}>
                                Minimum withdrawal: ₹100
                            </p>
                        </div>

                        <button
                            onClick={() => {
                                if (!amount || Number(amount) < 100) {
                                    alert('Please enter at least ₹100');
                                    return;
                                }
                                if (Number(amount) > 850) {
                                    alert('Amount exceeds available balance');
                                    return;
                                }
                                alert(`Withdrawal of ₹${amount} successful!`);
                                setShowModal(false);
                                setAmount('');
                            }}
                            style={{
                                width: '100%',
                                padding: '14px',
                                backgroundColor: '#0f172a',
                                color: 'white',
                                border: 'none',
                                borderRadius: '8px',
                                fontSize: '16px',
                                fontWeight: 'bold',
                                cursor: 'pointer'
                            }}
                        >
                            Confirm Withdrawal
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
