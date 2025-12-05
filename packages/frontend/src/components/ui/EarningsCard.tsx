import React from 'react';
import { BRAND_COLORS, SPACING } from '../../styles/brand-colors';

interface EarningsCardProps {
    title: string;
    amount: number;
    subtitle?: string;
    trend?: {
        value: string;
        direction: 'up' | 'down';
    };
    color?: 'teal' | 'blue' | 'purple';
}

export function EarningsCard({ title, amount, subtitle, trend, color = 'teal' }: EarningsCardProps) {
    const accentColor = color === 'teal' ? BRAND_COLORS.tealGreen :
        color === 'blue' ? BRAND_COLORS.deepBlue :
            '#8B5CF6';

    return (
        <>
            <div className="earnings-card">
                <div className="card-header">
                    <span className="card-title">{title}</span>
                    {trend && (
                        <span className={`trend-badge ${trend.direction}`}>
                            {trend.direction === 'up' ? '↑' : '↓'} {trend.value}
                        </span>
                    )}
                </div>
                <div className="card-amount">₹{amount.toLocaleString()}</div>
                {subtitle && <div className="card-subtitle">{subtitle}</div>}
                <div className="card-accent" style={{ background: accentColor }}></div>
            </div>

            <style jsx>{`
        .earnings-card {
          background: ${BRAND_COLORS.white};
          border-radius: 12px;
          padding: 20px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.04);
          position: relative;
          overflow: hidden;
          transition: all 0.3s ease;
        }

        .earnings-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0,0,0,0.08);
        }

        .card-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 12px;
        }

        .card-title {
          font-size: 14px;
          font-weight: 600;
          color: ${BRAND_COLORS.darkGray};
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

        .card-amount {
          font-size: 28px;
          font-weight: 700;
          color: ${BRAND_COLORS.black};
          margin-bottom: 4px;
        }

        .card-subtitle {
          font-size: 12px;
          color: ${BRAND_COLORS.mediumGray};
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
