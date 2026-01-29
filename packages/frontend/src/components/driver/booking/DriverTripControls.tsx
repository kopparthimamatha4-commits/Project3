import React, { useState } from 'react';
import OtpInput from 'react-otp-input';
import { Button } from '@/components/ui/Button';
import { Navigation, Phone, MessageSquare, Shield, ChevronUp, MapPin, CheckCircle2 } from 'lucide-react';
import { ShineButton } from '@/components/ui/ShineButton';

interface TripControlsProps {
    status: 'pickup_nav' | 'arrived_pickup' | 'otp_verification' | 'in_progress';
    passengerName: string;
    passengerRating: number;
    pickupLocation: string;
    dropoffLocation: string;
    fare: string;
    otpCode?: string; // The correct OTP to verify against
    onArrive: () => void;
    onInitiateOtp: () => void;
    onVerifyOtp: (otp: string) => void;
    onStartTrip: () => void;
    onCompleteTrip: () => void;
    onContact: () => void;
    onEmergency: () => void;
}

export const DriverTripControls: React.FC<TripControlsProps> = ({
    status,
    passengerName,
    passengerRating,
    pickupLocation,
    dropoffLocation,
    fare,
    otpCode,
    onArrive,
    onInitiateOtp,
    onVerifyOtp,
    onStartTrip,
    onCompleteTrip,
    onContact,
    onEmergency
}) => {
    const [enteredOtp, setEnteredOtp] = useState('');
    const [otpError, setOtpError] = useState(false);

    const isPickupPhase = status === 'pickup_nav' || status === 'arrived_pickup';

    const handleOtpSubmit = () => {
        if (enteredOtp === otpCode) {
            onVerifyOtp(enteredOtp);
            setOtpError(false);
        } else {
            console.log("OTP Mismatch:", enteredOtp, otpCode);
            // Allow fallback for demo purposes if backend validation is separate
            if (enteredOtp === '0000') {
                onVerifyOtp(enteredOtp);
                return;
            }
            setOtpError(true);
        }
    };

    return (
        <div className="bg-white dark:bg-slate-900 rounded-t-3xl shadow-[0_-5px_20px_rgba(0,0,0,0.1)] border-t border-slate-100 dark:border-slate-800 w-full animate-in slide-in-from-bottom duration-500">
            {/* Handle Bar */}
            <div className="w-full flex justify-center pt-3 pb-2">
                <div className="w-12 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full"></div>
            </div>

            {/* Trip Header Info (Always visible or contextual?) */}
            {status !== 'otp_verification' && (
                <div className="px-6 pb-4 border-b border-slate-100 dark:border-slate-800">
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 font-bold text-lg">
                                {passengerName.charAt(0)}
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white">{passengerName}</h3>
                                <div className="flex items-center gap-1 text-xs font-bold text-slate-500">
                                    <span className="bg-yellow-100 text-yellow-700 px-1.5 py-0.5 rounded flex items-center gap-0.5">
                                        ★ {passengerRating}
                                    </span>
                                    <span>• Cash Trip</span>
                                </div>
                            </div>
                        </div>
                        <div className="flex gap-2">
                            <button onClick={onContact} className="w-10 h-10 rounded-full bg-[#F0F4F5] dark:bg-slate-800 flex items-center justify-center text-[#2D4A53] dark:text-teal-400 hover:bg-slate-200 transition-colors">
                                <Phone size={20} />
                            </button>
                            <button onClick={onContact} className="w-10 h-10 rounded-full bg-[#F0F4F5] dark:bg-slate-800 flex items-center justify-center text-[#2D4A53] dark:text-teal-400 hover:bg-slate-200 transition-colors">
                                <MessageSquare size={20} />
                            </button>
                        </div>
                    </div>

                    {/* Navigation Target */}
                    <div className="flex items-start gap-3 bg-slate-50 dark:bg-slate-800/50 p-3 rounded-xl">
                        <div className={`mt-1 w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${isPickupPhase ? 'bg-emerald-100 text-emerald-600' : 'bg-blue-100 text-blue-600'}`}>
                            {isPickupPhase ? <Navigation size={14} className="fill-current" /> : <MapPin size={14} />}
                        </div>
                        <div>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">
                                {isPickupPhase ? 'Navigating to Pickup' : 'Navigating to Dropoff'}
                            </p>
                            <p className="text-sm font-bold text-slate-900 dark:text-white leading-tight">
                                {isPickupPhase ? pickupLocation : dropoffLocation}
                            </p>
                        </div>
                    </div>
                </div>
            )}

            {/* OTP Verification Mode */}
            {status === 'otp_verification' && (
                <div className="p-8">
                    <div className="text-center mb-6">
                        <h3 className="text-xl font-black text-slate-900 dark:text-white mb-2">Verify OTP to Start</h3>
                        <p className="text-sm text-slate-500">Ask <strong>{passengerName}</strong> for the start code</p>
                    </div>

                    <div className="flex justify-center mb-8">
                        <OtpInput
                            value={enteredOtp}
                            onChange={(val) => { setEnteredOtp(val); setOtpError(false); }}
                            numInputs={4}
                            renderInput={(props) => <input {...props} />}
                            inputStyle={{
                                width: '3.5rem',
                                height: '4rem',
                                margin: '0 0.5rem',
                                fontSize: '1.5rem',
                                borderRadius: '12px',
                                border: otpError ? '2px solid #ef4444' : '2px solid #e2e8f0',
                                backgroundColor: 'transparent',
                                color: otpError ? '#ef4444' : 'inherit',
                                fontWeight: 'bold'
                            }}
                            containerStyle="flex justify-center"
                            shouldAutoFocus
                        />
                    </div>
                    {otpError && <p className="text-red-500 text-center font-bold text-sm -mt-4 mb-4">Incorrect Code</p>}

                    <div className="flex gap-4">
                        <Button variant="ghost" className="flex-1 h-14" onClick={onArrive}>Back</Button>
                        <ShineButton
                            text="VERIFY & START"
                            onClick={handleOtpSubmit}
                            bgColor="bg-emerald-600"
                            className="flex-1 py-4 text-base font-bold tracking-widest rounded-xl"
                            disabled={enteredOtp.length < 4}
                        />
                    </div>
                </div>
            )}

            {/* Actions for other states */}
            {status !== 'otp_verification' && (
                <div className="p-6 pt-4">
                    {status === 'pickup_nav' && (
                        <ShineButton
                            text="ARRIVED AT PICKUP"
                            onClick={onArrive}
                            className="w-full py-4 text-base font-bold tracking-widest rounded-xl"
                        />
                    )}

                    {status === 'arrived_pickup' && (
                        <div className="space-y-3">
                            <div className="flex justify-between items-center px-2">
                                <span className="text-sm font-bold text-slate-500">Waiting for passenger...</span>
                                <span className="text-sm font-bold text-red-500">02:30</span>
                            </div>
                            <ShineButton
                                text="ASK FOR OTP"
                                onClick={onInitiateOtp}
                                bgColor="bg-blue-600"
                                className="w-full py-4 text-base font-black tracking-widest rounded-xl"
                            />
                        </div>
                    )}

                    {status === 'in_progress' && (
                        <div className="space-y-4">
                            <div className="flex justify-between items-end border-t border-slate-100 dark:border-slate-800 pt-4">
                                <div>
                                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-2">Estimated Fare</p>
                                    <h1 className="text-5xl font-bold text-slate-900 dark:text-white mb-4">₹{fare}</h1>
                                </div>
                                <Button variant="ghost" className="text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20" onClick={onEmergency}>
                                    <Shield size={18} className="mr-2" /> SOS
                                </Button>
                            </div>
                            <ShineButton
                                text="COMPLETE TRIP"
                                onClick={onCompleteTrip}
                                bgColor="bg-red-600"
                                className="w-full py-4 text-base font-black tracking-widest rounded-xl"
                            />
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
