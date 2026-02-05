import React from "react";
import { RIDE_OPTIONS } from "../../constants/ride-options";
import { FaStar } from 'react-icons/fa';
import { BsDot } from 'react-icons/bs';

type Props = {
  value: string;
  onChange: (value: string) => void;
};

export default function RideTypeSelector({ value, onChange }: Props) {
  return (
    <div className="selector-wrapper">
      <div className="cards-grid">
        {RIDE_OPTIONS.map((ride, index) => {
          const isSelected = value === ride.label;
          return (
            <button
              key={ride.label}
              onClick={() => onChange(ride.label)}
              className={`ride-card ${isSelected ? 'selected' : ''}`}
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              {/* Selection Indicator */}
              <div className="selection-ring">
                {isSelected && <div className="selection-dot" />}
              </div>

              {/* Badge */}
              {ride.badge && (
                <span className="badge">{ride.badge}</span>
              )}

              {/* Icon */}
              <div className="icon-wrapper">
                {ride.icon}
              </div>

              {/* Content */}
              <div className="card-content">
                <h3 className="title">{ride.label}</h3>

                <div className="stats-row">
                  <span className="rating">
                    <span className="star"><FaStar size={12} /></span> {ride.rating}
                  </span>
                  <span className="dot"><BsDot size={16} /></span>
                  <span className="eta">{ride.eta}</span>
                </div>

                <div className="price">{ride.price}</div>
                <p className="description">{ride.description}</p>
              </div>
            </button>
          );
        })}
      </div>

      <style jsx>{`
        .selector-wrapper {
          padding: 20px 0;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          width: 100%;
        }

        .cards-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
          gap: 16px;
          max-width: 1200px;
          margin: 0 auto;
        }

        .ride-card {
          position: relative;
          background: #FFFFFF;
          border: 1px solid #E0E0E0; /* Lighter border for unselected */
          border-radius: 16px;
          padding: 24px 16px;
          text-align: center;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          /* Removed default shadow for cleaner look */
          display: flex;
          flex-direction: column;
          align-items: center;
          animation: fadeInUp 0.4s ease backwards;
          overflow: hidden;
          height: 100%;
        }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .ride-card:hover {
          transform: translateY(-4px);
          border-color: #20B59A; /* Teal border on hover */
          box-shadow: 0 12px 32px rgba(32, 181, 154, 0.15); /* Teal glow */
        }

        .ride-card.selected {
          border-color: #1A3A86;
          border-width: 2px; /* Thicker border for selected */
          background: #F8FAFC;
          box-shadow: 0 8px 24px rgba(26, 58, 134, 0.2); /* Deep Blue glow */
          padding: 23px 15px; /* Adjust padding for border width to prevent layout shift */
        }

        /* Selection Ring */
        .selection-ring {
          position: absolute;
          top: 12px;
          left: 12px;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          border: 2px solid #E0E0E0;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
        }

        .ride-card:hover .selection-ring {
          border-color: #20B59A;
        }

        .ride-card.selected .selection-ring {
          border-color: #1A3A86;
          background: #FFFFFF;
        }

        .selection-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: #1A3A86;
          animation: scaleIn 0.2s ease;
          box-shadow: 0 0 0 2px rgba(26, 58, 134, 0.2);
        }

        @keyframes scaleIn {
          from { transform: scale(0); }
          to { transform: scale(1); }
        }

        /* Badge */
        .badge {
          position: absolute;
          top: 0;
          right: 0;
          background: #1A3A86;
          color: #FFFFFF;
          font-size: 10px;
          font-weight: 700;
          padding: 4px 10px;
          border-bottom-left-radius: 12px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          box-shadow: -2px 2px 4px rgba(0,0,0,0.1);
        }

        /* Icon */
        .icon-wrapper {
          font-size: 48px;
          color: #1A3A86;
          margin-bottom: 16px;
          transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1); /* Bouncy transition */
          display: flex;
          align-items: center;
          justify-content: center;
          height: 60px;
        }

        .ride-card:hover .icon-wrapper {
          color: #20B59A;
          transform: scale(1.15) rotate(5deg);
        }

        .ride-card.selected .icon-wrapper {
          color: #20B59A;
          transform: scale(1.1);
        }

        .icon-wrapper :global(svg) {
          width: 48px;
          height: 48px;
          filter: drop-shadow(0 4px 6px rgba(0,0,0,0.05));
        }

        /* Content */
        .card-content {
          width: 100%;
        }

        .title {
          font-size: 16px;
          font-weight: 700;
          color: #333333;
          margin: 0 0 8px 0;
        }

        .stats-row {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          font-size: 12px;
          color: #666666;
          margin-bottom: 12px;
        }

        .star { color: #F59E0B; display: flex; align-items: center; }
        .dot { color: #D1D5DB; display: flex; align-items: center; }
        .eta { font-weight: 600; color: #20B59A; }

        .price {
          font-size: 20px;
          font-weight: 800;
          color: #333333;
          margin-bottom: 8px;
          transition: color 0.2s;
        }

        .ride-card.selected .price {
          color: #1A3A86;
        }

        .description {
          font-size: 12px;
          color: #999999;
          margin: 0;
          line-height: 1.4;
        }

        @media (min-width: 1024px) {
          .cards-grid {
            grid-template-columns: repeat(5, 1fr);
          }
        }

        @media (max-width: 640px) {
          .cards-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 12px;
          }
          
          .ride-card {
            padding: 16px 12px;
          }

          .icon-wrapper {
            font-size: 36px;
            height: 44px;
            margin-bottom: 12px;
          }

          .icon-wrapper :global(svg) {
            width: 36px;
            height: 36px;
          }

          .title { font-size: 14px; }
          .price { font-size: 18px; }
        }
      `}</style>
    </div>
  );
}
