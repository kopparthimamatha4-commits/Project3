import React, { useState } from "react";
import {
  FiClock,
  FiNavigation,
  FiChevronRight,
  FiTag,
  FiX
} from "react-icons/fi";
import {
  MdAccountBalanceWallet,
  MdPayment
} from "react-icons/md";
import {
  FaCreditCard,
  FaMoneyBillWave,
  FaWallet
} from "react-icons/fa";
import { FiEdit2 } from "react-icons/fi";

// Types
interface FareEstimateProps {
  distance: string;
  time: string;
  baseFare: number;
  taxes: number;
  discount?: number;
  pickupAddress?: string;
  dropAddress?: string;
  onProceed?: (paymentMethod: string) => void;
  onApplyCoupon?: (code: string) => void;
  onChangeLocation?: () => void;
  onWalletTopUp?: () => void;
}

interface PaymentMethod {
  id: string;
  name: string;
  icon: React.ReactNode;
}

export default function FareEstimateCard({
  distance,
  time,
  baseFare,
  taxes,
  discount = 0,
  pickupAddress,
  dropAddress,
  onProceed,
  onApplyCoupon,
  onChangeLocation,
  onWalletTopUp,
}: FareEstimateProps) {
  const [selectedPayment, setSelectedPayment] = useState<string>("cash");
  const [showCouponModal, setShowCouponModal] = useState(false);
  const [appliedCoupon, setAppliedCoupon] = useState<string>("");
  const [upiId, setUpiId] = useState("");
  const [upiValidation, setUpiValidation] = useState<'idle' | 'valid' | 'invalid'>('idle');

  // Alert Modal State
  const [showAlertModal, setShowAlertModal] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");

  // Location Editing State
  const [isEditingPickup, setIsEditingPickup] = useState(false);
  const [pickupLocation, setPickupLocation] = useState(pickupAddress || "");

  // Card Form State
  const [showCardForm, setShowCardForm] = useState(false);
  const [cardDetails, setCardDetails] = useState({
    name: '',
    number: '',
    expiry: '',
    cvv: ''
  });

  // Update local state when prop changes
  React.useEffect(() => {
    if (pickupAddress) setPickupLocation(pickupAddress);
  }, [pickupAddress]);

  const cgst = taxes / 2;
  const sgst = taxes / 2;
  const total = baseFare + taxes - discount;

  // Custom SVG Icons
  const CashIcon = () => (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <rect x="2" y="8" width="24" height="14" rx="2" stroke="#10B981" strokeWidth="2" />
      <circle cx="14" cy="15" r="3" stroke="#10B981" strokeWidth="2" />
      <path d="M6 12V10C6 8.89543 6.89543 8 8 8H20C21.1046 8 22 8.89543 22 10V12" stroke="#10B981" strokeWidth="2" />
      <circle cx="14" cy="15" r="2" fill="#10B981" opacity="0.2" />
    </svg>
  );

  const WalletIcon = () => (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <path d="M4 8C4 6.89543 4.89543 6 6 6H22C23.1046 6 24 6.89543 24 8V20C24 21.1046 23.1046 22 22 22H6C4.89543 22 4 21.1046 4 20V8Z" stroke="#8B5CF6" strokeWidth="2" />
      <rect x="16" y="12" width="6" height="4" rx="1" stroke="#8B5CF6" strokeWidth="2" fill="#8B5CF6" fillOpacity="0.2" />
      <path d="M4 10H24" stroke="#8B5CF6" strokeWidth="2" />
    </svg>
  );

  const UPIIcon = () => (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <rect x="3" y="6" width="22" height="16" rx="3" stroke="#F59E0B" strokeWidth="2" />
      <path d="M8 14H20M8 18H16" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
      <circle cx="18" cy="11" r="1.5" fill="#F59E0B" />
      <rect x="3" y="6" width="22" height="16" rx="3" fill="#F59E0B" fillOpacity="0.1" />
    </svg>
  );

  const CardIcon = () => (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <rect x="3" y="7" width="22" height="14" rx="2" stroke="#3B82F6" strokeWidth="2" />
      <path d="M3 11H25" stroke="#3B82F6" strokeWidth="2" />
      <rect x="6" y="15" width="6" height="3" rx="1" fill="#3B82F6" />
      <rect x="3" y="7" width="22" height="4" rx="2" fill="#3B82F6" fillOpacity="0.2" />
    </svg>
  );

  const paymentMethods: PaymentMethod[] = [
    {
      id: "cash",
      name: "Cash",
      icon: <CashIcon />,
    },
    {
      id: "wallet",
      name: "Wallet",
      icon: <WalletIcon />,
    },
    {
      id: "phpay",
      name: "UPI",
      icon: <UPIIcon />,
    },
    {
      id: "card",
      name: "Card",
      icon: <CardIcon />,
    },
  ];

  const handlePaymentSelect = (methodId: string) => {
    setSelectedPayment(methodId);
  };

  const handleProceed = () => {
    if (onProceed) {
      onProceed(selectedPayment);
    }
  };

  const handleApplyCoupon = (code: string) => {
    setAppliedCoupon(code);
    setShowCouponModal(false);
    if (onApplyCoupon) {
      onApplyCoupon(code);
    }
  };

  const handleVerifyUPI = () => {
    if (!upiId.trim()) {
      setAlertMessage("Please enter a UPI ID");
      setShowAlertModal(true);
      return;
    }

    // Simple UPI validation (format: username@bank)
    const upiRegex = /^[a-zA-Z0-9.\-_]{2,}@[a-zA-Z]{2,}$/;

    if (upiRegex.test(upiId)) {
      setUpiValidation('valid');
      console.log("✓ UPI ID is valid:", upiId);
      setAlertMessage(`✓ UPI ID verified successfully!\n${upiId}`);
    } else {
      setUpiValidation('invalid');
      console.log("✗ Invalid UPI ID format");
      setAlertMessage("✗ Invalid UPI ID format\nPlease use format: username@bank");
    }
    setShowAlertModal(true);
  };

  const handleAddCard = () => {
    console.log("Add new card clicked");
    setShowCardForm(true);
  };

  const handleSaveCard = () => {
    if (!cardDetails.name || !cardDetails.number || !cardDetails.expiry || !cardDetails.cvv) {
      setAlertMessage("Please fill all card details");
      setShowAlertModal(true);
      return;
    }
    console.log("Saving card:", cardDetails);
    setAlertMessage("✓ Card added successfully!");
    setShowAlertModal(true);
    setShowCardForm(false);
  };

  const handleChangeLocationClick = () => {
    setIsEditingPickup(true);
  };

  const handleLocationSave = () => {
    setIsEditingPickup(false);
    if (pickupLocation !== pickupAddress) {
      setAlertMessage(`Location updated to:\n${pickupLocation}`);
      setShowAlertModal(true);
    }
  };

  return (
    <>
      <div className="estimate-card">
        {/* Header */}
        <div className="card-header">
          <h2 className="card-title">Fare Estimate</h2>
          <span className="estimate-badge">Estimated</span>
        </div>

        {/* Trip Details */}
        <div className="trip-details-container">
          <div className="trip-stats-row">
            <div className="detail-box">
              <FiNavigation className="detail-icon" />
              <div className="detail-info">
                <span className="detail-value">{distance}</span>
                <span className="detail-label">Distance</span>
              </div>
            </div>
            <div className="detail-divider"></div>
            <div className="detail-box">
              <FiClock className="detail-icon" />
              <div className="detail-info">
                <span className="detail-value">{time}</span>
                <span className="detail-label">Duration</span>
              </div>
            </div>
          </div>

          {(pickupAddress || dropAddress) && (
            <div className="route-details">
              <div className="route-line-container">
                <div className="route-line"></div>
              </div>

              {pickupAddress && (
                <div className="route-row">
                  <div className="route-dot pickup"></div>
                  <div className="route-content">
                    <span className="route-label">PICKUP</span>
                    {isEditingPickup ? (
                      <input
                        type="text"
                        className="route-input"
                        value={pickupLocation}
                        onChange={(e) => setPickupLocation(e.target.value)}
                        onBlur={handleLocationSave}
                        onKeyPress={(e) => {
                          if (e.key === 'Enter') {
                            handleLocationSave();
                          }
                        }}
                        autoFocus
                      />
                    ) : (
                      <span className="route-text">{pickupLocation}</span>
                    )}
                  </div>
                </div>
              )}

              {dropAddress && (
                <div className="route-row">
                  <div className="route-dot drop"></div>
                  <div className="route-content">
                    <span className="route-label">DROP</span>
                    <span className="route-text">{dropAddress}</span>
                  </div>
                </div>
              )}

              {!isEditingPickup && (
                <button className="change-location-btn" onClick={handleChangeLocationClick}>
                  <FiEdit2 size={14} />
                  <span>Change Location</span>
                </button>
              )}
            </div>
          )}
        </div>

        {/* Fare Breakdown */}
        <div className="fare-section">
          <h3 className="section-heading">Fare Breakdown</h3>

          <div className="fare-list">
            <div className="fare-item">
              <span className="fare-name">Base Fare</span>
              <span className="fare-amount">₹{baseFare.toFixed(2)}</span>
            </div>

            <div className="fare-item tax-item">
              <span className="fare-name">CGST (2.5%)</span>
              <span className="fare-amount">₹{cgst.toFixed(2)}</span>
            </div>

            <div className="fare-item tax-item">
              <span className="fare-name">SGST (2.5%)</span>
              <span className="fare-amount">₹{sgst.toFixed(2)}</span>
            </div>

            {discount > 0 && (
              <div className="fare-item discount-item">
                <span className="fare-name">
                  Discount {appliedCoupon && `(${appliedCoupon})`}
                </span>
                <span className="fare-amount">-₹{discount.toFixed(2)}</span>
              </div>
            )}
          </div>

          <div className="total-section">
            <span className="total-label">Total Payable</span>
            <span className="total-value">₹{total.toFixed(2)}</span>
          </div>
        </div>

        {/* Promo Code */}
        <div className="promo-container">
          <div className="promo-btn" onClick={() => setShowCouponModal(true)}>
            <div className="promo-content">
              <FiTag className="promo-icon" />
              <span className="promo-label">
                {appliedCoupon ? `Applied: ${appliedCoupon}` : "Apply Promo Code"}
              </span>
            </div>
            <FiChevronRight className="promo-arrow" />
          </div>
        </div>

        <div className="payment-section">
          <h3 className="section-heading">Select Payment</h3>

          <div className="payment-options">
            {paymentMethods.map((method) => (
              <div
                key={method.id}
                className={`payment-item ${selectedPayment === method.id ? "selected" : ""}`}
                onClick={() => handlePaymentSelect(method.id)}
              >
                <div className="payment-icon-wrapper">{method.icon}</div>
                <span className="payment-label">{method.name}</span>
                <div className="payment-radio">
                  {selectedPayment === method.id && <div className="radio-fill"></div>}
                </div>
              </div>
            ))}
          </div>

          {/* Wallet Details */}
          {selectedPayment === 'wallet' && (
            <div className="payment-details-box">
              <div className="wallet-info">
                <span className="wallet-label">Wallet Balance</span>
                <span className="wallet-amount">₹450.00</span>
              </div>
              <button
                className="add-money-btn"
                onClick={onWalletTopUp}
              >
                Top Up Wallet
              </button>
            </div>
          )}

          {/* PHPay UPI Details */}
          {selectedPayment === 'phpay' && (
            <div className="payment-details-box">
              <div className="upi-input-container">
                <label className="upi-label">Enter UPI ID</label>
                <div className="upi-input-wrapper">
                  <input
                    type="text"
                    className={`upi-input ${upiValidation === 'valid' ? 'valid' : upiValidation === 'invalid' ? 'invalid' : ''}`}
                    placeholder="e.g. user@upi"
                    value={upiId}
                    onChange={(e) => {
                      setUpiId(e.target.value);
                      setUpiValidation('idle');
                    }}
                  />
                  <button
                    className="upi-verify-btn"
                    onClick={handleVerifyUPI}
                  >
                    Verify
                  </button>
                </div>
                {upiValidation === 'valid' && (
                  <div className="validation-message valid">
                    ✓ Valid UPI ID
                  </div>
                )}
                {upiValidation === 'invalid' && (
                  <div className="validation-message invalid">
                    ✗ Invalid format. Use: username@bank
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Card Details */}
          {selectedPayment === 'card' && !showCardForm && (
            <div className="payment-details-box">
              <div className="saved-card">
                <FaCreditCard className="card-icon-small" />
                <span className="card-number">•••• •••• •••• 4242</span>
              </div>
              <button
                className="add-card-btn"
                onClick={handleAddCard}
              >
                Add New Card
              </button>
            </div>
          )}

          {/* Card Form */}
          {selectedPayment === 'card' && showCardForm && (
            <div className="payment-details-box">
              <div className="card-form">
                <h4 className="card-form-title">Add New Card</h4>

                <div className="form-group">
                  <label className="form-label">Cardholder Name</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="John Doe"
                    value={cardDetails.name}
                    onChange={(e) => setCardDetails({ ...cardDetails, name: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Card Number</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="1234 5678 9012 3456"
                    maxLength={19}
                    value={cardDetails.number}
                    onChange={(e) => {
                      const value = e.target.value.replace(/\s/g, '');
                      const formatted = value.match(/.{1,4}/g)?.join(' ') || value;
                      setCardDetails({ ...cardDetails, number: formatted });
                    }}
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Expiry Date</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="MM/YY"
                      maxLength={5}
                      value={cardDetails.expiry}
                      onChange={(e) => {
                        let value = e.target.value.replace(/\D/g, '');
                        if (value.length >= 2) {
                          value = value.slice(0, 2) + '/' + value.slice(2, 4);
                        }
                        setCardDetails({ ...cardDetails, expiry: value });
                      }}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">CVV</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="123"
                      maxLength={3}
                      value={cardDetails.cvv}
                      onChange={(e) => {
                        const value = e.target.value.replace(/\D/g, '');
                        setCardDetails({ ...cardDetails, cvv: value });
                      }}
                    />
                  </div>
                </div>

                <div className="card-form-actions">
                  <button
                    className="cancel-card-btn"
                    onClick={() => setShowCardForm(false)}
                  >
                    Cancel
                  </button>
                  <button
                    className="save-card-btn"
                    onClick={handleSaveCard}
                  >
                    Save Card
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Confirm Button */}
        <div className="button-container">
          <button className="confirm-button" onClick={handleProceed}>
            <span>Confirm Booking</span>
            <span className="button-amount">₹{total.toFixed(2)}</span>
          </button>
        </div>
      </div>

      {/* Coupon Modal */}
      {showCouponModal && (
        <div className="modal-backdrop" onClick={() => setShowCouponModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">Apply Promo Code</h3>
              <button className="close-button" onClick={() => setShowCouponModal(false)}>
                <FiX size={24} />
              </button>
            </div>

            <div className="modal-body">
              <div className="code-input-group">
                <input
                  type="text"
                  className="code-input"
                  placeholder="Enter promo code"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      handleApplyCoupon((e.target as HTMLInputElement).value);
                    }
                  }}
                />
                <button
                  className="code-apply-btn"
                  onClick={(e) => {
                    const input = e.currentTarget.previousElementSibling as HTMLInputElement;
                    handleApplyCoupon(input.value);
                  }}
                >
                  Apply
                </button>
              </div>

              <div className="available-offers">
                <h4 className="offers-heading">Available Offers</h4>

                {[
                  {
                    code: "FIRST50",
                    desc: "Get ₹50 off on your first ride",
                    payment: "All",
                    terms: "Valid for new users only. Minimum booking ₹200."
                  },
                  {
                    code: "CARD20",
                    desc: "Save ₹20 on card payments",
                    payment: "Card",
                    terms: "Valid on card payments only. Minimum booking ₹150."
                  },
                  {
                    code: "UPI30",
                    desc: "₹30 off on UPI payments",
                    payment: "UPI",
                    terms: "Valid on UPI payments. Minimum booking ₹250."
                  },
                  {
                    code: "WALLET15",
                    desc: "₹15 cashback to wallet",
                    payment: "Wallet",
                    terms: "Cashback credited within 24 hours. Minimum booking ₹100."
                  },
                  {
                    code: "SAVE20",
                    desc: "Save ₹20 on rides above ₹200",
                    payment: "All",
                    terms: "Valid on all payment methods. Maximum discount ₹20."
                  },
                ].map((offer) => (
                  <div
                    key={offer.code}
                    className="offer-item"
                    onClick={() => handleApplyCoupon(offer.code)}
                  >
                    <div className="offer-details">
                      <FiTag className="offer-tag-icon" />
                      <div className="offer-text">
                        <div className="offer-header">
                          <span className="offer-code-text">{offer.code}</span>
                          <span className="offer-payment-badge">{offer.payment}</span>
                        </div>
                        <span className="offer-description">{offer.desc}</span>
                        <span className="offer-terms">T&C: {offer.terms}</span>
                      </div>
                    </div>
                    <span className="offer-apply-text">Apply</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Alert Modal */}
      {showAlertModal && (
        <div className="modal-backdrop" onClick={() => setShowAlertModal(false)}>
          <div className="alert-modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="alert-icon">
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                <circle cx="24" cy="24" r="22" fill="#20B59A" opacity="0.1" />
                <path d="M20 24L22 26L28 20" stroke="#20B59A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <p className="alert-message">{alertMessage}</p>
            <button className="alert-ok-btn" onClick={() => setShowAlertModal(false)}>
              OK
            </button>
          </div>
        </div>
      )}

      <style jsx>{`
        .estimate-card {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          max-width: 440px;
          margin: 0 auto;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(20px);
          border-radius: 32px;
          box-shadow: 
            0 20px 40px -10px rgba(0, 0, 0, 0.1),
            0 0 0 1px rgba(0, 0, 0, 0.02);
          overflow: hidden;
          transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
          animation: slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .estimate-card:hover {
          transform: translateY(-5px);
          box-shadow: 
            0 30px 60px -12px rgba(0, 0, 0, 0.12),
            0 0 0 1px rgba(0, 0, 0, 0.02);
        }

        @keyframes slideUp {
          from { opacity: 0; transform: translateY(40px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }

        /* Header */
        .card-header {
          padding: 28px 32px;
          background: linear-gradient(135deg, #ffffff 0%, #f8f9ff 100%);
          border-bottom: 1px solid rgba(0,0,0,0.03);
          display: flex;
          align-items: center;
          justify-content: space-between;
          position: relative;
        }

        .card-title {
          font-size: 24px;
          font-weight: 700;
          color: #000000;
          margin: 0;
          letter-spacing: -0.5px;
        }

        .estimate-badge {
          background: rgba(32, 181, 154, 0.08);
          color: #20B59A;
          font-size: 11px;
          font-weight: 800;
          padding: 8px 14px;
          border-radius: 100px;
          text-transform: uppercase;
          letter-spacing: 1px;
          border: 1px solid rgba(32, 181, 154, 0.1);
          animation: pulse 2s infinite;
        }

        @keyframes pulse {
          0% { box-shadow: 0 0 0 0 rgba(32, 181, 154, 0.2); }
          70% { box-shadow: 0 0 0 6px rgba(32, 181, 154, 0); }
          100% { box-shadow: 0 0 0 0 rgba(32, 181, 154, 0); }
        }

        /* Trip Details */
        .trip-details-container {
          padding: 32px;
          background: #FFFFFF;
          border-bottom: 1px solid #F4F4F4;
        }

        .trip-stats-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 12px;
        }

        .detail-box {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .detail-icon {
          font-size: 24px;
          color: #20B59A;
          filter: drop-shadow(0 4px 8px rgba(32, 181, 154, 0.2));
        }

        .detail-info {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .detail-value {
          font-size: 20px;
          color: #000000;
          font-weight: 700;
          letter-spacing: -0.5px;
        }

        .detail-label {
          font-size: 11px;
          color: #999999;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .detail-divider {
          width: 1px;
          height: 40px;
          background: #E0E0E0;
        }

        .route-details {
          margin-top: 28px;
          padding-top: 28px;
          border-top: 1px dashed #E0E0E0;
          display: flex;
          flex-direction: column;
          gap: 24px;
          position: relative;
        }

        .route-line-container {
          position: absolute;
          top: 42px;
          left: 7px;
          bottom: 50px;
          width: 2px;
          z-index: 0;
        }

        .route-line {
          width: 2px;
          height: 100%;
          background: linear-gradient(to bottom, #20B59A 0%, #FF6B6B 100%);
          opacity: 0.3;
        }

        .route-row {
          display: flex;
          align-items: flex-start;
          gap: 20px;
          position: relative;
          z-index: 1;
        }

        .route-dot {
          width: 16px;
          height: 16px;
          border-radius: 50%;
          margin-top: 4px;
          flex-shrink: 0;
          border: 4px solid #FFFFFF;
          box-shadow: 0 4px 10px rgba(0,0,0,0.1);
          transition: transform 0.3s ease;
        }

        .route-row:hover .route-dot {
          transform: scale(1.2);
        }

        .route-dot.pickup {
          background: #20B59A;
        }

        .route-dot.drop {
          background: #FF6B6B;
        }

        .route-content {
          display: flex;
          flex-direction: column;
          gap: 4px;
          flex: 1;
        }

        .route-label {
          font-size: 10px;
          color: #999999;
          font-weight: 800;
          letter-spacing: 0.5px;
        }

        .route-text {
          font-size: 14px;
          color: #333333;
          line-height: 1.5;
          font-weight: 600;
        }

        .route-input {
          font-size: 14px;
          color: #333333;
          font-weight: 600;
          border: 1px solid #20B59A;
          border-radius: 4px;
          padding: 4px 8px;
          width: 100%;
          outline: none;
          background: #FFFFFF;
          font-family: inherit;
        }

        .change-location-btn {
          position: absolute;
          top: 28px;
          right: 0;
          z-index: 10;
          background: rgba(32, 181, 154, 0.05);
          border: 1px solid rgba(32, 181, 154, 0.1);
          color: #20B59A;
          font-size: 11px;
          font-weight: 700;
          padding: 8px 16px;
          border-radius: 100px;
          cursor: pointer;
          transition: all 0.2s cubic-bezier(0.2, 0.8, 0.2, 1);
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .change-location-btn:hover {
          background: rgba(32, 181, 154, 0.1);
          border-color: #20B59A;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(32, 181, 154, 0.15);
        }

        /* Fare Section */
        .fare-section {
          padding: 32px;
          background: #FAFAFA;
        }

        .section-heading {
          font-size: 18px;
          font-weight: 600;
          color: #000000;
          margin: 0 0 20px 0;
          letter-spacing: 0;
        }

        .fare-list {
          display: flex;
          flex-direction: column;
          gap: 0;
          margin-bottom: 24px;
          background: #FFFFFF;
          border-radius: 20px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.02);
          border: 1px solid rgba(0,0,0,0.02);
          overflow: hidden;
        }

        .fare-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 16px 24px;
          border-bottom: 1px solid #F8F9FA;
        }

        .fare-item:last-child {
          border-bottom: none;
        }

        .fare-item:nth-child(even) {
          background: #FAFAFA;
        }

        .fare-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .fare-name {
          font-size: 14px;
          color: #444444;
          font-weight: 500;
        }

        .fare-amount {
          font-size: 15px;
          color: #111111;
          font-weight: 700;
        }

        .tax-item .fare-name {
          font-size: 13px;
          color: #888888;
        }

        .tax-item .fare-amount {
          font-size: 14px;
          color: #666666;
        }

        .discount-item .fare-name,
        .discount-item .fare-amount {
          color: #20B59A;
          font-weight: 700;
        }

        .total-section {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 24px 28px;
          background: #FFFFFF;
          border-radius: 20px;
          border: 1px solid rgba(26, 58, 134, 0.08);
          box-shadow: 0 10px 30px rgba(26, 58, 134, 0.06);
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }

        .total-section::before {
          content: '';
          position: absolute;
          left: 0;
          top: 0;
          height: 100%;
          width: 4px;
          background: #1A3A86;
        }

        .total-section:hover {
          transform: translateY(-2px);
          box-shadow: 0 15px 40px rgba(26, 58, 134, 0.1);
        }

        .total-label {
          font-size: 16px;
          color: #1A3A86;
          font-weight: 800;
        }

        .total-value {
          font-size: 28px;
          color: #1A3A86;
          font-weight: 900;
          letter-spacing: -0.5px;
        }

        /* Promo Container */
        .promo-container {
          padding: 0 28px 28px 28px;
          background: #FAFAFA;
          border-bottom: 1px solid #F0F0F0;
        }

        .promo-btn {
          padding: 18px 20px;
          background: #FFFFFF;
          border: 1px dashed #F59E0B;
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
          box-shadow: 0 2px 8px rgba(245, 158, 11, 0.05);
        }

        .promo-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(245, 158, 11, 0.15);
          border-color: #F59E0B;
          background: #FFFBF2;
        }

        .promo-content {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .promo-icon {
          font-size: 20px;
          color: #F59E0B;
        }

        .promo-label {
          font-size: 14px;
          color: #D97706;
          font-weight: 700;
        }

        .promo-arrow {
          font-size: 20px;
          color: #F59E0B;
          transition: transform 0.3s ease;
        }

        .promo-btn:hover .promo-arrow {
          transform: translateX(4px);
        }

        /* Payment Section */
        .payment-section {
          padding: 28px;
          background: #FFFFFF;
        }

        .payment-options {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 12px;
        }

        .payment-item {
          position: relative;
          padding: 20px 12px;
          background: #F8F9FA;
          border: 2px solid transparent;
          border-radius: 20px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
        }

        .payment-item:hover {
          background: #FFFFFF;
          box-shadow: 0 8px 20px rgba(0,0,0,0.05);
          transform: translateY(-4px);
        }

        .payment-item.selected {
          background: linear-gradient(135deg, #F0FDF9 0%, #E6FFFA 100%);
          border-color: #20B59A;
          box-shadow: 0 12px 24px rgba(32, 181, 154, 0.15);
          transform: translateY(-4px);
        }

        .payment-icon-wrapper {
          font-size: 28px;
          color: #999999;
          transition: all 0.3s ease;
          filter: grayscale(100%);
        }

        .payment-item:hover .payment-icon-wrapper {
          filter: grayscale(0%);
          color: #666666;
        }

        .payment-item.selected .payment-icon-wrapper {
          color: #20B59A;
          filter: grayscale(0%);
          transform: scale(1.1);
        }

        .payment-label {
          font-size: 12px;
          color: #666666;
          font-weight: 700;
          transition: color 0.3s ease;
        }

        .payment-item.selected .payment-label {
          color: #20B59A;
        }

        .payment-radio {
          position: absolute;
          top: 10px;
          right: 10px;
          width: 18px;
          height: 18px;
          border: 2px solid #D0D0D0;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
          opacity: 0;
        }

        .payment-item.selected .payment-radio {
          opacity: 1;
          border-color: #20B59A;
          background: #FFFFFF;
        }

        .radio-fill {
          width: 10px;
          height: 10px;
          background: #20B59A;
          border-radius: 50%;
          animation: popIn 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }

        @keyframes popIn {
          from { transform: scale(0); }
          to { transform: scale(1); }
        }

        /* Button Container */
        .button-container {
          padding: 0 28px 28px 28px;
        }

        .confirm-button {
          width: 100%;
          padding: 14px 24px;
          background: #20B59A;
          color: #FFFFFF;
          border: none;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: space-between;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: 0 4px 12px rgba(32, 181, 154, 0.15);
          position: relative;
          overflow: hidden;
        }

        .confirm-button::after {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 50%;
          height: 100%;
          background: linear-gradient(
            to right,
            rgba(255, 255, 255, 0) 0%,
            rgba(255, 255, 255, 0.3) 50%,
            rgba(255, 255, 255, 0) 100%
          );
          transform: skewX(-25deg);
          animation: shimmer 3s infinite;
        }

        @keyframes shimmer {
          0% { left: -100%; }
          20% { left: 200%; }
          100% { left: 200%; }
        }

        .confirm-button:hover {
          background: #1a9d85;
          transform: translateY(-2px);
          box-shadow: 0 6px 16px rgba(32, 181, 154, 0.25);
        }

        .confirm-button:active {
          transform: translateY(0);
          box-shadow: 0 4px 12px rgba(32, 181, 154, 0.2);
        }

        .button-amount {
          font-size: 15px;
          font-weight: 700;
          background: rgba(0,0,0,0.1);
          padding: 4px 10px;
          border-radius: 6px;
        }

        /* Modal */
        .modal-backdrop {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.6);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          padding: 20px;
          animation: fadeIn 0.3s ease;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .modal-content {
          background: #FFFFFF;
          border-radius: 24px;
          width: 100%;
          max-width: 440px;
          max-height: 90vh;
          overflow-y: auto;
          box-shadow: 0 20px 60px rgba(0,0,0,0.2);
          animation: slideUpModal 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }

        @keyframes slideUpModal {
          from { transform: translateY(40px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }

        .modal-header {
          padding: 24px 28px;
          border-bottom: 1px solid #F0F0F0;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .modal-title {
          font-size: 20px;
          font-weight: 800;
          color: #1A3A86;
          margin: 0;
        }

        .close-button {
          background: #F4F4F4;
          border: none;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          color: #666666;
          transition: all 0.2s ease;
        }

        .close-button:hover {
          background: #E0E0E0;
          transform: rotate(90deg);
        }

        .modal-body {
          padding: 28px;
        }

        .code-input-group {
          display: flex;
          gap: 12px;
          margin-bottom: 28px;
        }

        .code-input {
          flex: 1;
          padding: 16px 20px;
          border: 2px solid #E0E0E0;
          border-radius: 16px;
          font-size: 16px;
          font-weight: 600;
          text-transform: uppercase;
          transition: all 0.2s ease;
        }

        .code-input:focus {
          outline: none;
          border-color: #20B59A;
          box-shadow: 0 0 0 4px rgba(32, 181, 154, 0.1);
        }

        .code-apply-btn {
          padding: 16px 32px;
          background: #1A3A86;
          color: #FFFFFF;
          border: none;
          border-radius: 16px;
          font-size: 15px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .code-apply-btn:hover {
          background: #153070;
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(26, 58, 134, 0.2);
        }

        .offers-heading {
          font-size: 15px;
          font-weight: 700;
          color: #666666;
          margin: 0 0 16px 0;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .available-offers {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .offer-item {
          padding: 20px;
          background: #FFFFFF;
          border: 1px solid #E0E0E0;
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .offer-item:hover {
          border-color: #20B59A;
          background: #F8FDFB;
          transform: translateX(4px);
          box-shadow: 0 4px 12px rgba(0,0,0,0.05);
        }

        .offer-details {
          display: flex;
          align-items: flex-start;
          gap: 16px;
          flex: 1;
        }

        .offer-tag-icon {
          font-size: 24px;
          color: #F59E0B;
          flex-shrink: 0;
          margin-top: 4px;
        }

        .offer-text {
          display: flex;
          flex-direction: column;
          gap: 6px;
          flex: 1;
        }

        .offer-header {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .offer-code-text {
          font-size: 16px;
          font-weight: 800;
          color: #1A3A86;
        }

        .offer-payment-badge {
          font-size: 10px;
          font-weight: 700;
          padding: 4px 8px;
          border-radius: 6px;
          background: #F0FDF4;
          color: #10B981;
          border: 1px solid #10B981;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .offer-description {
          font-size: 13px;
          color: #666666;
          line-height: 1.4;
        }

        .offer-terms {
          font-size: 11px;
          color: #999;
          font-style: italic;
          line-height: 1.4;
        }

        .offer-apply-text {
          font-size: 14px;
          font-weight: 700;
          color: #20B59A;
          flex-shrink: 0;
        }

        /* Offer Filters */
        .offer-filters {
          margin-bottom: 24px;
          padding-bottom: 20px;
          border-bottom: 1px solid #E0E0E0;
        }

        .filter-label {
          font-size: 12px;
          font-weight: 700;
          color: #666;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          display: block;
          margin-bottom: 12px;
        }

        .filter-chips {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }

        .filter-chip {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 8px 12px;
          background: #F8F9FA;
          border: 1px solid #E0E0E0;
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.2s;
          font-size: 12px;
          font-weight: 600;
          color: #666;
        }

        .filter-chip svg {
          width: 18px;
          height: 18px;
        }

        .filter-chip:hover {
          background: #FFFFFF;
          border-color: #20B59A;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(32, 181, 154, 0.15);
        }

        .filter-chip.active {
          background: #F0FDF9;
          border-color: #20B59A;
          color: #20B59A;
        }

        /* Change Location Button Enhancement */
        .change-location-btn {
          position: absolute;
          top: 28px;
          right: 0;
          z-index: 10;
          background: linear-gradient(135deg, rgba(32, 181, 154, 0.1) 0%, rgba(32, 181, 154, 0.05) 100%);
          border: 1px solid rgba(32, 181, 154, 0.3);
          color: #20B59A;
          font-size: 11px;
          font-weight: 700;
          padding: 8px 16px;
          border-radius: 100px;
          cursor: pointer;
          transition: all 0.2s cubic-bezier(0.2, 0.8, 0.2, 1);
          text-transform: uppercase;
          letter-spacing: 0.5px;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .change-location-btn:hover {
          background: linear-gradient(135deg, rgba(32, 181, 154, 0.15) 0%, rgba(32, 181, 154, 0.1) 100%);
          border-color: #20B59A;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(32, 181, 154, 0.2);
        }

        /* Responsive Design */
        
        /* Tablet (768px and below) */
        @media (max-width: 768px) {
          .estimate-card {
            max-width: 100%;
            border-radius: 24px;
          }

          .card-header {
            padding: 24px;
          }

          .card-title {
            font-size: 20px;
          }

          .trip-details-container {
            padding: 24px;
          }

          .trip-stats-row {
            padding: 0;
          }

          .detail-value {
            font-size: 18px;
          }

          .fare-section {
            padding: 24px;
          }

          .payment-section {
            padding: 24px;
          }

          .payment-options {
            grid-template-columns: repeat(2, 1fr);
            gap: 10px;
          }

          .payment-item {
            padding: 16px 10px;
          }

          .payment-icon-wrapper {
            font-size: 24px;
          }

          .button-container {
            padding: 0 24px 24px 24px;
          }

          .confirm-button {
            padding: 18px 24px;
            font-size: 16px;
          }

          .button-amount {
            font-size: 20px;
          }
        }

        /* Mobile (480px and below) */
        @media (max-width: 480px) {
          .estimate-card {
            border-radius: 0;
            box-shadow: none;
            max-width: 100%;
          }

          .estimate-card:hover {
            transform: none;
          }

          .card-header {
            padding: 20px 16px;
            flex-direction: column;
            align-items: flex-start;
            gap: 12px;
          }

          .card-title {
            font-size: 18px;
          }

          .estimate-badge {
            font-size: 10px;
            padding: 6px 12px;
          }

          .trip-details-container {
            padding: 20px 16px;
          }

          .trip-stats-row {
            flex-direction: column;
            gap: 16px;
            align-items: flex-start;
          }

          .detail-divider {
            display: none;
          }

          .detail-box {
            width: 100%;
          }

          .route-details {
            margin-top: 20px;
            padding-top: 20px;
          }

          .change-location-btn {
            position: static;
            margin-top: 12px;
            width: 100%;
          }

          .fare-section {
            padding: 20px 16px;
          }

          .section-heading {
            font-size: 12px;
            margin-bottom: 16px;
          }

          .fare-item {
            padding: 14px 16px;
          }

          .fare-name {
            font-size: 13px;
          }

          .fare-amount {
            font-size: 14px;
          }

          .total-section {
            padding: 20px;
          }

          .total-label {
            font-size: 14px;
          }

          .total-value {
            font-size: 24px;
          }

          .promo-container {
            padding: 0 16px 20px 16px;
          }

          .promo-btn {
            padding: 14px 16px;
          }

          .promo-label {
            font-size: 13px;
          }

          .payment-section {
            padding: 20px 16px;
          }

          .payment-options {
            grid-template-columns: repeat(2, 1fr);
            gap: 8px;
          }

          .payment-item {
            padding: 14px 8px;
            gap: 8px;
          }

          .payment-icon-wrapper {
            font-size: 22px;
          }

          .payment-label {
            font-size: 11px;
          }

          .payment-details-box {
            margin-top: 16px;
            padding: 16px;
          }

          .wallet-info, .saved-card {
            padding: 12px;
            margin-bottom: 12px;
          }

          .wallet-label {
            font-size: 11px;
          }

          .wallet-amount {
            font-size: 16px;
          }

          .card-number {
            font-size: 13px;
          }

          .add-money-btn, .add-card-btn {
            padding: 10px;
            font-size: 13px;
          }

          .upi-input-wrapper {
            flex-direction: column;
          }

          .upi-verify-btn {
            width: 100%;
            padding: 12px;
          }

          .button-container {
            padding: 0 16px 20px 16px;
          }

          .confirm-button {
            padding: 16px 20px;
            font-size: 15px;
            flex-direction: column;
            gap: 8px;
          }

          .button-amount {
            font-size: 18px;
            background: none;
            padding: 0;
          }

          .modal-content {
            width: 95%;
            max-width: none;
            border-radius: 20px;
          }

          .modal-header {
            padding: 20px;
          }

          .modal-title {
            font-size: 18px;
          }

          .modal-body {
            padding: 20px;
          }

          .code-input-group {
            flex-direction: column;
          }

          .code-input {
            padding: 14px 16px;
            font-size: 15px;
          }

          .code-apply-btn {
            width: 100%;
            padding: 14px;
          }

          .offer-item {
            padding: 16px;
          }

          .offer-code-text {
            font-size: 15px;
          }

          .offer-description {
            font-size: 12px;
          }

          .alert-modal-content {
            width: 85%;
            padding: 24px;
          }

          .alert-message {
            font-size: 15px;
          }
        }

        /* Small Mobile (360px and below) */
        @media (max-width: 360px) {
          .card-title {
            font-size: 16px;
          }

          .detail-value {
            font-size: 16px;
          }

          .detail-label {
            font-size: 10px;
          }

          .payment-options {
            grid-template-columns: 1fr;
          }

          .payment-item {
            flex-direction: row;
            justify-content: flex-start;
            padding: 12px 16px;
          }

          .payment-radio {
            position: static;
            margin-left: auto;
          }
        }
        .route-text-wrapper {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .edit-icon-btn {
          background: none;
          border: none;
          color: #999;
          cursor: pointer;
          padding: 4px;
          border-radius: 50%;
          transition: all 0.2s;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .edit-icon-btn:hover {
          background: #f0f0f0;
          color: #20B59A;
        }

        .route-input {
          font-size: 14px;
          color: #333;
          font-weight: 600;
          padding: 8px 12px;
          background: #F8F9FA;
          border: 1px solid #E0E0E0;
          border-radius: 8px;
          width: 100%;
          outline: none;
          font-family: inherit;
          transition: all 0.2s ease;
        }

        .route-input:focus {
          background: #FFFFFF;
          border-color: #20B59A;
          box-shadow: 0 0 0 3px rgba(32, 181, 154, 0.1);
        }

        /* Payment Details Box */
        .payment-details-box {
          margin-top: 24px;
          padding: 20px;
          background: #FFFFFF;
          border-radius: 20px;
          border: 1px solid rgba(0,0,0,0.04);
          box-shadow: 0 10px 30px rgba(0,0,0,0.04);
          animation: slideDown 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }

        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .wallet-info {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 16px;
          padding: 16px;
          background: linear-gradient(135deg, #F0FDF9 0%, #E6FFFA 100%);
          border-radius: 12px;
          border: 1px solid rgba(32, 181, 154, 0.1);
        }

        .saved-card {
          display: flex;
          align-items: center;
          margin-bottom: 16px;
          padding: 16px;
          background: linear-gradient(135deg, #2C3E50 0%, #000000 100%);
          border-radius: 12px;
          color: white;
          box-shadow: 0 8px 20px rgba(0,0,0,0.15);
        }

        .wallet-label {
          font-size: 13px;
          color: #20B59A;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .wallet-amount {
          font-size: 18px;
          color: #1A3A86;
          font-weight: 800;
        }

        .card-icon-small {
          color: rgba(255,255,255,0.9);
          font-size: 24px;
        }

        .card-number {
          font-size: 15px;
          color: #FFFFFF;
          font-weight: 600;
          flex: 1;
          margin-left: 16px;
          font-family: 'Roboto Mono', monospace;
          letter-spacing: 1px;
        }

        .add-money-btn, .add-card-btn {
          width: 100%;
          padding: 12px;
          background: #FFFFFF;
          border: 1px solid #20B59A;
          color: #20B59A;
          border-radius: 12px;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s;
        }

        .add-money-btn:hover, .add-card-btn:hover {
          background: #20B59A;
          color: #FFFFFF;
          box-shadow: 0 4px 12px rgba(32, 181, 154, 0.2);
        }

        /* UPI Input Styles */
        .upi-input-container {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .upi-label {
          font-size: 12px;
          color: #666;
          font-weight: 700;
          text-transform: uppercase;
        }

        .upi-input-wrapper {
          display: flex;
          gap: 8px;
        }

        .upi-input {
          flex: 1;
          padding: 12px;
          border: 1px solid #E0E0E0;
          border-radius: 12px;
          font-size: 14px;
          font-weight: 600;
          outline: none;
          transition: all 0.2s;
        }

        .upi-input:focus {
          border-color: #20B59A;
          box-shadow: 0 0 0 3px rgba(32, 181, 154, 0.1);
        }

        .upi-input.valid {
          border-color: #10B981;
          background: #F0FDF4;
        }

        .upi-input.invalid {
          border-color: #EF4444;
          background: #FEF2F2;
        }

        .validation-message {
          margin-top: 8px;
          padding: 8px 12px;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 600;
          animation: slideDown 0.3s ease-out;
        }

        .validation-message.valid {
          background: #F0FDF4;
          color: #10B981;
          border: 1px solid #10B981;
        }

        .validation-message.invalid {
          background: #FEF2F2;
          color: #EF4444;
          border: 1px solid #EF4444;
        }

        .upi-verify-btn {
          padding: 0 20px;
          background: #1A3A86;
          color: white;
          border: none;
          border-radius: 12px;
          font-weight: 700;
          font-size: 13px;
          cursor: pointer;
          transition: all 0.2s;
        }

        .upi-verify-btn:hover {
          background: #153070;
          transform: translateY(-1px);
        }

        /* Card Form Styles */
        .card-form {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .card-form-title {
          font-size: 16px;
          font-weight: 800;
          color: #1A3A86;
          margin: 0;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .form-label {
          font-size: 12px;
          font-weight: 700;
          color: #666;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .form-input {
          padding: 12px;
          border: 1px solid #E0E0E0;
          border-radius: 12px;
          font-size: 14px;
          font-weight: 600;
          outline: none;
          transition: all 0.2s;
        }

        .form-input:focus {
          border-color: #20B59A;
          box-shadow: 0 0 0 3px rgba(32, 181, 154, 0.1);
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
        }

        .card-form-actions {
          display: flex;
          gap: 12px;
          margin-top: 8px;
        }

        .cancel-card-btn, .save-card-btn {
          flex: 1;
          padding: 12px;
          border-radius: 12px;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s;
        }

        .cancel-card-btn {
          background: #F3F4F6;
          border: 1px solid #D1D5DB;
          color: #6B7280;
        }

        .cancel-card-btn:hover {
          background: #E5E7EB;
        }

        .save-card-btn {
          background: linear-gradient(135deg, #20B59A 0%, #178a74 100%);
          border: none;
          color: white;
        }

        .save-card-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(32, 181, 154, 0.3);
        }

        /* Alert Modal Styles */
        .alert-modal-content {
          background: #FFFFFF;
          border-radius: 24px;
          width: 90%;
          max-width: 360px;
          padding: 32px;
          box-shadow: 0 20px 60px rgba(0,0,0,0.2);
          animation: slideUpModal 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 20px;
        }

        .alert-icon {
          animation: scaleIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }

        @keyframes scaleIn {
          from { transform: scale(0); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }

        .alert-message {
          font-size: 16px;
          color: #333;
          text-align: center;
          margin: 0;
          font-weight: 600;
          line-height: 1.5;
        }

        .alert-ok-btn {
          width: 100%;
          padding: 14px;
          background: linear-gradient(135deg, #20B59A 0%, #178a74 100%);
          color: white;
          border: none;
          border-radius: 16px;
          font-size: 15px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s;
        }

        .alert-ok-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(32, 181, 154, 0.3);
        }

        .route-input {
          font-size: 14px;
          color: #333;
          font-weight: 600;
          padding: 8px 12px;
          background: #F8F9FA;
          border: 1px solid #E0E0E0;
          border-radius: 8px;
          width: 100%;
          outline: none;
          font-family: inherit;
          transition: all 0.2s ease;
        }

        .route-input:focus {
          background: #FFFFFF;
          border-color: #20B59A;
          box-shadow: 0 0 0 3px rgba(32, 181, 154, 0.1);
        }
      `}</style>
    </>
  );
}

