import React, { useState } from "react";
import FareEstimateCard from "../components/rider/FareEstimateCard";

export default function FareEstimateDemo() {
  const [discount, setDiscount] = useState(0);

  const distance = "200 kms";
  const time = "8 hours";
  const rideCharge = 2000;
  const gstRate = 0.05;
  const taxes = rideCharge * gstRate;

  const pickupAddress = "Hyderabad";
  const dropAddress = "Ongole";

  const handleProceed = (paymentMethod: string) => {
    const total = rideCharge + taxes - discount;
    console.log("✅ Booking Confirmed!");
    console.log("Payment Method:", paymentMethod);
    console.log("Total Amount:", total);
    alert("Booking Confirmed! (Redirect removed)");
  };

  const handleApplyCoupon = (code: string) => {
    console.log("Applying coupon:", code);
    const coupons: { [key: string]: number } = {
      FIRST50: 50,
      SAVE20: 20,
      RIDE10: 10,
      WELCOME100: 100,
    };
    const discountAmount = coupons[code.toUpperCase()] || 0;
    if (discountAmount > 0) {
      setDiscount(discountAmount);
      console.log("✅ Coupon applied! Discount:", discountAmount);
    } else {
      alert("Invalid coupon code!");
      console.log("❌ Invalid coupon");
    }
  };

  const handleWalletTopUp = () => {
    console.log("💰 Wallet top-up clicked");
  };

  return (
    <div className="demo-container">
      <div className="demo-content">
        <FareEstimateCard
          distance={distance}
          time={time}
          baseFare={rideCharge}
          taxes={taxes}
          discount={discount}
          pickupAddress={pickupAddress}
          dropAddress={dropAddress}
          onProceed={handleProceed}
          onApplyCoupon={handleApplyCoupon}
          onWalletTopUp={handleWalletTopUp}
        />
      </div>

      <style jsx>{`
        .demo-container {
          min-height: 100vh;
          background: #F4F4F4;
          padding: 40px 20px;
          font-family: "Inter", -apple-system, BlinkMacSystemFont, sans-serif;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .demo-content {
          max-width: 480px;
          width: 100%;
        }

        @media (max-width: 640px) {
          .demo-container {
            padding: 24px 16px;
          }
        }
      `}</style>
    </div>
  );
}
