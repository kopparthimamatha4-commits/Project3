import React from 'react';
import { BRAND_COLORS } from '../../styles/brand-colors';
import { ClockIcon, CreditCardIcon } from './icons';

interface BookingCardProps {
  bookingId: string;
  pickupLocation: string;
  dropLocation: string;
  fare: number;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled' | 'active';
  time: string;
  distance?: string;
  paymentMethod?: string;
}

export function BookingCard({
  bookingId,
  pickupLocation,
  dropLocation,
  fare,
  status,
  time,
  distance,
  paymentMethod
}: BookingCardProps) {
  const statusConfig = {
    pending: { color: '#F59E0B', label: 'Pending' },
    confirmed: { color: '#10B981', label: 'Confirmed' },
    completed: { color: '#6B7280', label: 'Completed' },
    cancelled: { color: '#EF4444', label: 'Cancelled' },
    active: { color: '#3B82F6', label: 'Active' }
  };

  const currentStatus = statusConfig[status as keyof typeof statusConfig] || statusConfig.pending;

  return (
    <>
      <div className="booking-card">
        <div className="booking-header">
          <span className="booking-id">#{bookingId}</span>
          <span className="status-badge" style={{
            background: `${currentStatus.color}20`,
            color: currentStatus.color
          }}>
            {currentStatus.label}
          </span>
        </div>

        <div className="route-section">
          <div className="route-point">
            <div className="route-dot pickup"></div>
            <div className="route-info">
              <div className="route-label">PICKUP</div>
              <div className="route-location">{pickupLocation}</div>
            </div>
          </div>
          <div className="route-line"></div>
          <div className="route-point">
            <div className="route-dot drop"></div>
            <div className="route-info">
              <div className="route-label">DROP</div>
              <div className="route-location">{dropLocation}</div>
            </div>
          </div>
        </div>

        <div className="booking-footer">
          <div className="footer-info">
            <ClockIcon size={14} className="info-icon" />
            <span className="info-text">{time}</span>
            {distance && (
              <>
                <span className="info-separator">•</span>
                <span className="info-text">{distance}</span>
              </>
            )}
          </div>
          <div className="fare-amount">₹{fare}</div>
        </div>

        {paymentMethod && (
          <div className="payment-info">
            <CreditCardIcon size={16} className="payment-icon" />
            <span className="payment-text">{paymentMethod}</span>
          </div>
        )}
      </div>

      <style jsx>{`
        .booking-card {
          background: ${BRAND_COLORS.white};
          border-radius: 12px;
          padding: 16px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.04);
          display: flex;
          flex-direction: column;
          gap: 16px;
          transition: all 0.3s ease;
        }

        .booking-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0,0,0,0.08);
        }

        .booking-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .booking-id {
          font-size: 13px;
          font-weight: 600;
          color: ${BRAND_COLORS.darkGray};
        }

        .status-badge {
          font-size: 11px;
          font-weight: 600;
          padding: 4px 10px;
          border-radius: 6px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .route-section {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .route-point {
          display: flex;
          gap: 12px;
          align-items: flex-start;
        }

        .route-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          margin-top: 4px;
          flex-shrink: 0;
        }

        .route-dot.pickup {
          background: ${BRAND_COLORS.tealGreen};
          box-shadow: 0 0 0 3px ${BRAND_COLORS.tealGreen}20;
        }

        .route-dot.drop {
          background: ${BRAND_COLORS.error};
          box-shadow: 0 0 0 3px ${BRAND_COLORS.error}20;
        }

        .route-info {
          flex: 1;
        }

        .route-label {
          font-size: 10px;
          font-weight: 700;
          color: ${BRAND_COLORS.lightTextGray};
          letter-spacing: 0.5px;
          margin-bottom: 2px;
        }

        .route-location {
          font-size: 14px;
          font-weight: 500;
          color: ${BRAND_COLORS.black};
        }

        .route-line {
          width: 2px;
          height: 16px;
          background: linear-gradient(to bottom, ${BRAND_COLORS.tealGreen}40, ${BRAND_COLORS.error}40);
          margin-left: 4px;
        }

        .booking-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 12px;
          border-top: 1px solid ${BRAND_COLORS.lightGray};
        }

        .footer-info {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 12px;
          color: ${BRAND_COLORS.mediumGray};
        }

        /* info-icon font-size removed */

        .info-text {
          font-weight: 500;
        }

        .info-separator {
          color: ${BRAND_COLORS.lightTextGray};
        }

        .fare-amount {
          font-size: 18px;
          font-weight: 700;
          color: ${BRAND_COLORS.tealGreen};
        }

        .payment-info {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 12px;
          background: ${BRAND_COLORS.lightGray};
          border-radius: 8px;
        }

        /* payment-icon font-size removed */

        .payment-text {
          font-size: 12px;
          font-weight: 500;
          color: ${BRAND_COLORS.darkGray};
        }
      `}</style>
    </>
  );
}
