import React from 'react';
import { BRAND_COLORS } from '../../styles/brand-colors';

interface StatsCardProps {
  icon: React.ReactNode;
  value: string | number;
  label: string;
  trend?: {
    value: string;
    direction: 'up' | 'down';
  };
  accentColor?: 'teal' | 'blue' | 'purple';
}

export function StatsCard({
  icon,
  value,
  label,
  trend,
  accentColor = 'teal'
}: StatsCardProps) {
  const color = accentColor === 'teal' ? BRAND_COLORS.tealGreen :
    accentColor === 'blue' ? BRAND_COLORS.deepBlue :
      '#8B5CF6';

  return (
    <>
      <div className="stats-card">
        <div className="card-icon" style={{ color }}>
          {icon}
        </div>
        <div className="card-content">
          <div className="card-header">
            <div className="card-value">{value}</div>
            {trend && (
              <span className={`trend-badge ${trend.direction}`}>
                {trend.direction === 'up' ? '↑' : '↓'} {trend.value}
              </span>
            )}
          </div>
          <div className="card-label">{label}</div>
        </div>
        <div className="card-accent" style={{ background: color }}></div>
      </div>

      <style jsx>{`
        .stats-card {
          background: ${BRAND_COLORS.white};
          border-radius: 12px;
          padding: 20px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.04);
          display: flex;
          gap: 16px;
          position: relative;
          overflow: hidden;
          transition: all 0.3s ease;
        }

        .stats-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0,0,0,0.08);
        }

        .card-icon {
          font-size: 24px;
          flex-shrink: 0;
        }

        .card-content {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .card-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .card-value {
          font-size: 28px;
          font-weight: 700;
          color: ${BRAND_COLORS.black};
        }

        .trend-badge {
          font-size: 12px;
          font-weight: 600;
          padding: 4px 8px;
          border-radius: 6px;
        }

        .trend-badge.up {
          background: #10B98120;
          color: #10B981;
        }

        .trend-badge.down {
          background: #EF444420;
          color: #EF4444;
        }

        .card-label {
          font-size: 13px;
          font-weight: 500;
          color: ${BRAND_COLORS.darkGray};
        }

        .card-accent {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 4px;
        }
      `}</style>
    </>
  );
}
