import React, { useState, useRef, useEffect } from 'react';
import { Button } from './Button';

interface OTPVerificationProps {
    onVerify: (otp: string) => void;
    onResend: () => void;
    phoneOrEmail: string;
    loading?: boolean;
    onBack?: () => void;
}

export const OTPVerification: React.FC<OTPVerificationProps> = ({
    onVerify,
    onResend,
    phoneOrEmail,
    loading = false,
    onBack
}) => {
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

    useEffect(() => {
        inputRefs.current[0]?.focus();
    }, []);

    const handleChange = (index: number, value: string) => {
        if (value.length > 1) return;

        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        // Auto-focus next input
        if (value && index < 5) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    const handlePaste = (e: React.ClipboardEvent) => {
        e.preventDefault();
        const pastedData = e.clipboardData.getData('text').slice(0, 6).split('');
        const newOtp = [...otp];

        pastedData.forEach((char, index) => {
            if (index < 6 && /^\d$/.test(char)) {
                newOtp[index] = char;
            }
        });

        setOtp(newOtp);
        const nextIndex = Math.min(pastedData.length, 5);
        inputRefs.current[nextIndex]?.focus();
    };

    const handleVerify = () => {
        const otpString = otp.join('');
        if (otpString.length === 6) {
            onVerify(otpString);
        }
    };

    const isComplete = otp.every(digit => digit !== '');

    return (
        <div className="w-full">
            <div className="flex justify-center gap-2 mb-6">
                {otp.map((digit, index) => (
                    <input
                        key={index}
                        ref={(el) => { inputRefs.current[index] = el; }}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleChange(index, e.target.value)}
                        onKeyDown={(e) => handleKeyDown(index, e)}
                        onPaste={handlePaste}
                        className={`w-12 h-12 text-center text-lg font-semibold border rounded-lg outline-none transition-all ${digit
                            ? 'border-blue-600 bg-blue-50/10 text-slate-900'
                            : 'border-slate-300 bg-white text-slate-500'
                            } focus:border-blue-600 focus:ring-2 focus:ring-blue-100`}
                    />
                ))}
            </div>

            <Button
                variant="primary"
                className="w-full mb-4 py-3"
                onClick={handleVerify}
                disabled={!isComplete || loading}
            >
                {loading ? 'Verifying...' : 'Verify OTP'}
            </Button>

            <div className="text-center mt-4">
                <button
                    onClick={onResend}
                    className="text-sm font-medium text-blue-600 hover:text-blue-700 hover:underline transition-colors"
                    disabled={loading}
                >
                    Resend OTP
                </button>
                {onBack && (
                    <div className="mt-2">
                        <button
                            onClick={onBack}
                            className="text-sm text-slate-500 hover:text-slate-700 transition-colors"
                            disabled={loading}
                        >
                            Back to Signup
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

