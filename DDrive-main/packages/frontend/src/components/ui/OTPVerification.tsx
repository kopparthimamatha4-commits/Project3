import React, { useState, useRef, useEffect } from 'react';
import { Button } from './Button';

interface OTPVerificationProps {
    onVerify: (otp: string) => void;
    onResend: () => void;
    phoneOrEmail: string;
    loading?: boolean;
}

export const OTPVerification: React.FC<OTPVerificationProps> = ({
    onVerify,
    onResend,
    phoneOrEmail,
    loading = false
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
            <h2 
                className="text-2xl font-semibold mb-2 text-center"
                style={{ color: '#1A3A86' }}
            >
                Verify OTP
            </h2>
            <p 
                className="text-sm mb-2 text-center"
                style={{ color: '#333333' }}
            >
                Enter the 6-digit code sent to
            </p>
            <p 
                className="text-sm mb-6 text-center font-medium"
                style={{ color: '#1A3A86' }}
            >
                {phoneOrEmail}
            </p>

            <div className="flex justify-center gap-2 mb-6">
                {otp.map((digit, index) => (
                    <input
                        key={index}
                        ref={(el) => (inputRefs.current[index] = el)}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleChange(index, e.target.value)}
                        onKeyDown={(e) => handleKeyDown(index, e)}
                        onPaste={handlePaste}
                        className="w-12 h-12 text-center text-lg font-semibold border rounded-lg focus:outline-none transition-all"
                        style={{
                            borderColor: digit ? '#1A3A86' : '#E5E5E5',
                            backgroundColor: '#FFFFFF',
                            color: '#333333'
                        }}
                        onFocus={(e) => {
                            e.target.style.borderColor = '#1A3A86';
                            e.target.style.boxShadow = '0 0 0 3px rgba(26, 58, 134, 0.1)';
                        }}
                        onBlur={(e) => {
                            e.target.style.borderColor = digit ? '#1A3A86' : '#E5E5E5';
                            e.target.style.boxShadow = 'none';
                        }}
                    />
                ))}
            </div>

            <Button
                variant="primary"
                className="w-full mb-4"
                onClick={handleVerify}
                disabled={!isComplete || loading}
            >
                {loading ? 'Verifying...' : 'Verify OTP'}
            </Button>

            <div className="text-center">
                <button
                    onClick={onResend}
                    className="text-sm font-medium hover:underline"
                    style={{ color: '#1A3A86' }}
                    disabled={loading}
                >
                    Resend OTP
                </button>
            </div>
        </div>
    );
};

