import React from 'react';

type Props = {
  isOnline: boolean;
  onToggle: () => void;
};

export default function OnlineOfflineToggle({ isOnline, onToggle }: Props) {
  return (
    <div className="toggle-wrapper">
      <button
        className={`toggle-pill ${isOnline ? 'online' : 'offline'}`}
        onClick={onToggle}
        aria-label={isOnline ? "Go Offline" : "Go Online"}
      >
        <div className="status-indicator">
          <div className="pulse-dot"></div>
        </div>
        <span className="status-text">{isOnline ? 'Online' : 'Offline'}</span>
      </button>

      <style jsx>{`
        .toggle-wrapper {
          display: flex;
          justify-content: center;
          padding: 20px 0;
        }

        .toggle-pill {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 8px 20px;
          border-radius: 30px;
          border: none;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
          min-width: 120px;
          justify-content: center;
        }

        .toggle-pill:hover {
          transform: translateY(-1px);
          box-shadow: 0 6px 16px rgba(0, 0, 0, 0.12);
        }

        .toggle-pill:active {
          transform: translateY(0);
        }

        /* Offline State */
        .toggle-pill.offline {
          background: #FFFFFF;
          border: 2px solid #1A3A86; /* Blue Default */
        }

        .toggle-pill.offline .status-text {
          color: #1A3A86; /* Blue Text */
        }

        .toggle-pill.offline .pulse-dot {
          background: #1A3A86;
        }

        /* Online State */
        .toggle-pill.online {
          background: #20B59A;
          border: 2px solid #20B59A;
        }

        .toggle-pill.online .status-text {
          color: #FFFFFF;
        }

        .toggle-pill.online .pulse-dot {
          background: #FFFFFF;
          box-shadow: 0 0 0 0 rgba(255, 255, 255, 0.7);
          animation: pulse 2s infinite;
        }

        /* Status Text */
        .status-text {
          font-size: 14px;
          font-weight: 600;
          letter-spacing: 0.3px;
        }

        /* Indicator */
        .status-indicator {
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .pulse-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          transition: all 0.3s ease;
        }

        @keyframes pulse {
          0% {
            transform: scale(0.95);
            box-shadow: 0 0 0 0 rgba(32, 181, 154, 0.7);
          }
          70% {
            transform: scale(1);
            box-shadow: 0 0 0 6px rgba(32, 181, 154, 0);
          }
          100% {
            transform: scale(0.95);
            box-shadow: 0 0 0 0 rgba(32, 181, 154, 0);
          }
        }
      `}</style>
    </div>
  );
}
