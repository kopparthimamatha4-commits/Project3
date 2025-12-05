// Example: How to integrate FareEstimateCard into your rider booking flow

import { useState } from "react";
import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";
import { setRideType, setPickup, setDrop } from "../../store/bookingSlice";
import RideTypeSelector from "../../components/rider/RideTypeSelector";
import { LocationSearchInput } from "../../components/map/LocationSearchInput";
import FareEstimateCard from "../../components/rider/FareEstimateCard";
import { bookingService } from "../../services/booking.service";

export default function RiderBookPage() {
    const dispatch = useAppDispatch();
    const { rideType, pickup, drop } = useAppSelector((state) => state.booking);

    // State for fare estimate
    const [showFareEstimate, setShowFareEstimate] = useState(false);
    const [fareDetails, setFareDetails] = useState({
        distance: "0 km",
        time: "0 mins",
        baseFare: 0,
        taxes: 0,
        discount: 0,
    });

    // Calculate fare when locations are selected
    const handleCalculateFare = () => {
        if (!pickup || !drop) {
            alert("Please select pickup & drop location");
            return;
        }

        // TODO: Replace with actual API call to calculate fare
        // const response = await fareService.calculateFare({ pickup, drop, rideType });

        // Mock calculation for now
        const mockDistance = 12.5;
        const mockTime = 25;
        const mockBaseFare = 250;
        const mockTaxes = 37.50;

        setFareDetails({
            distance: `${mockDistance} km`,
            time: `${mockTime} mins`,
            baseFare: mockBaseFare,
            taxes: mockTaxes,
            discount: 0,
        });

        setShowFareEstimate(true);
    };

    // Handle booking confirmation
    const handleProceed = async (paymentMethod: string) => {
        const payload = {
            rideType,
            pickup,
            drop,
            paymentMethod,
            fareDetails,
        };

        console.log("Booking Payload:", payload);

        try {
            const response = await bookingService.createBooking(payload);
            console.log("Booking Successful:", response.data);
            // Redirect to tracking page or show success message
        } catch (error) {
            console.error("Booking Failed:", error);
        }
    };

    // Handle coupon application
    const handleApplyCoupon = () => {
        // TODO: Validate coupon with backend
        // For now, apply a mock discount
        setFareDetails(prev => ({
            ...prev,
            discount: 50, // ₹50 discount
        }));
    };

    return (
        <div className="booking-page">
            {/* Your existing booking form */}
            {!showFareEstimate ? (
                <>
                    {/* Ride Type Selector */}
                    <RideTypeSelector
                        value={rideType}
                        onChange={(v) => dispatch(setRideType(v))}
                    />

                    {/* Location inputs */}
                    <div className="booking-form">
                        <LocationSearchInput
                            placeholder="Pickup location"
                            onSelect={(loc) => dispatch(setPickup(loc))}
                        />
                        <LocationSearchInput
                            placeholder="Drop location"
                            onSelect={(loc) => dispatch(setDrop(loc))}
                        />

                        {/* Calculate Fare Button */}
                        <button
                            onClick={handleCalculateFare}
                            disabled={!pickup || !drop}
                        >
                            View Fare Estimate
                        </button>
                    </div>
                </>
            ) : (
                <>
                    {/* Fare Estimate Card */}
                    <FareEstimateCard
                        distance={fareDetails.distance}
                        time={fareDetails.time}
                        baseFare={fareDetails.baseFare}
                        taxes={fareDetails.taxes}
                        discount={fareDetails.discount}
                        onProceed={handleProceed}
                        onApplyCoupon={handleApplyCoupon}
                    />

                    {/* Back button to edit locations */}
                    <button onClick={() => setShowFareEstimate(false)}>
                        ← Edit Locations
                    </button>
                </>
            )}
        </div>
    );
}
