import React from 'react';
import { BRAND_COLORS } from '../../styles/brand-colors';
import { CarIcon, StarIcon, PhoneIcon } from './icons';

interface DriverInfoCardProps {
  name: string;
  photo?: string;
  rating: number;
  totalTrips: number;
  vehicleType: string;
  vehicleNumber: string;
  status: 'available' | 'busy' | 'offline';
  phone?: string;
}

export function DriverInfoCard({
  name,
  photo,
  rating,
  totalTrips,
  vehicleType,
  vehicleNumber,
  status,
  phone
}: DriverInfoCardProps) {
  const statusConfig = {
    available: { color: '#10B981', label: 'Available' },
    busy: { color: '#F59E0B', label: 'Busy' },
    offline: { color: '#6B7280', label: 'Offline' }
  };

  const currentStatus = statusConfig[status];

  return (
    <>
      <div className="driver-info-card">
        <div className="driver-header">
          <div className="photo-wrapper">
            {photo ? (
              <img src={photo} alt={name} className="driver-photo" />
            ) : (
              <div className="photo-placeholder">
                {name.split(' ').map(n => n[0]).join('').toUpperCase()}
              </div>
            )}
            <div className="status-indicator" style={{ background: currentStatus.color }}></div>
          </div>
          <div className="driver-details">
            <div className="driver-name">{name}</div>
            <div className="status-badge" style={{
              background: `${currentStatus.color}20`,
              color: currentStatus.color
            }}>
              {currentStatus.label}
            </div>
          </div>
        </div>

        <div className="vehicle-info">
          <CarIcon size={24} className="vehicle-icon" />
          <div className="vehicle-details">
            <div className="vehicle-type">{vehicleType}</div>
            <div className="vehicle-number">{vehicleNumber}</div>
          </div>
        </div>

        <div className="stats-row">
          <div className="stat-item">
            <StarIcon size={20} className="stat-icon" filled color="#F59E0B" />
            <div className="stat-content">
              <div className="stat-value">{rating.toFixed(1)}</div>
              <div className="stat-label">Rating</div>
            </div>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <CarIcon size={20} className="stat-icon" />
            <div className="stat-content">
              <div className="stat-value">{totalTrips}</div>
              <div className="stat-label">Trips</div>
            </div>
          </div>
        </div>

        {phone && (
          <button className="call-button">
            <PhoneIcon size={16} className="call-icon" />
            <span className="call-text">Call Driver</span>
          </button>
        )}
      </div>

      <style jsx>{`
        .driver-info-card {
          background: ${BRAND_COLORS.white};
          border-radius: 12px;
          padding: 20px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.04);
          display: flex;
          flex-direction: column;
          gap: 16px;
          transition: all 0.3s ease;
        }

        .driver-info-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0,0,0,0.08);
        }

        .driver-header {
          display: flex;
          gap: 12px;
          align-items: center;
        }

        .photo-wrapper {
          position: relative;
        }

        .driver-photo,
        .photo-placeholder {
          width: 56px;
          height: 56px;
          border-radius: 50%;
        }

        .driver-photo {
          object-fit: cover;
        }

        .photo-placeholder {
          background: linear-gradient(135deg, ${BRAND_COLORS.deepBlue}, ${BRAND_COLORS.tealGreen});
          color: ${BRAND_COLORS.white};
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 20px;
          font-weight: 700;
        }

        .status-indicator {
          position: absolute;
          bottom: 2px;
          right: 2px;
          width: 14px;
          height: 14px;
          border-radius: 50%;
          border: 3px solid ${BRAND_COLORS.white};
        }

        .driver-details {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .driver-name {
          font-size: 16px;
          font-weight: 600;
          color: ${BRAND_COLORS.black};
        }

        .status-badge {
          font-size: 11px;
          font-weight: 600;
          padding: 4px 10px;
          border-radius: 6px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          width: fit-content;
        }

        .vehicle-info {
          display: flex;
          gap: 12px;
          padding: 12px;
          background: ${BRAND_COLORS.lightGray};
          border-radius: 8px;
        }

        /* vehicle-icon font-size removed */

        .vehicle-details {
          flex: 1;
        }

        .vehicle-type {
          font-size: 14px;
          font-weight: 600;
          color: ${BRAND_COLORS.black};
          margin-bottom: 2px;
        }

        .vehicle-number {
          font-size: 12px;
          color: ${BRAND_COLORS.mediumGray};
          font-weight: 500;
        }

        .stats-row {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .stat-item {
          flex: 1;
          display: flex;
          gap: 10px;
          align-items: center;
        }

        /* stat-icon font-size removed */

        .stat-content {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .stat-value {
          font-size: 18px;
          font-weight: 700;
          color: ${BRAND_COLORS.black};
        }

        .stat-label {
          font-size: 11px;
          color: ${BRAND_COLORS.mediumGray};
          font-weight: 500;
        }

        .stat-divider {
          width: 1px;
          height: 32px;
          background: ${BRAND_COLORS.lightGray};
        }

        .call-button {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 12px;
          background: ${BRAND_COLORS.tealGreen};
          color: ${BRAND_COLORS.white};
          border: none;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .call-button:hover {
          background: #1a9d85;
          transform: translateY(-1px);
        }

        /* call-icon font-size removed */
      `}</style>
    </>
  );
}
