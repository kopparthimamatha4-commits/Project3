import React from 'react';
import { EarningsCard } from '../../components/ui/EarningsCard';
import { EarningsGraph } from '../../components/driver/EarningsGraph';
import { BookingCard } from '../../components/ui/BookingCard';
import { BRAND_COLORS, SPACING } from '../../styles/brand-colors';
import { CarIcon, StarIcon, ClockIcon, MapPinIcon, DollarSignIcon, GiftIcon, TrophyIcon } from '../../components/ui/icons';

export default function DriverEarnings() {
  const graphData = [
    { day: 'Mon', amount: 450, label: 'Mon' },
    { day: 'Tue', amount: 320, label: 'Tue' },
    { day: 'Wed', amount: 550, label: 'Wed' },
    { day: 'Thu', amount: 480, label: 'Thu' },
    { day: 'Fri', amount: 600, label: 'Fri' },
    { day: 'Sat', amount: 580, label: 'Sat' },
    { day: 'Sun', amount: 520, label: 'Sun' },
  ];

  return (
    <>
      <div className="earnings-container">
        <div className="earnings-content">
          {/* Page Header */}
          <div className="page-header">
            <h1 className="page-title">Driver Earnings</h1>
            <p className="page-subtitle">Track your daily and weekly earnings</p>
          </div>

          {/* Today's Earnings */}
          <div className="section">
            <h2 className="section-title">Today's Earnings</h2>
            <div className="earnings-grid">
              <EarningsCard
                title="Total Earned"
                amount={1850}
                subtitle="From 8 trips"
                trend={{ value: '+12%', direction: 'up' }}
                color="teal"
              />
              <EarningsCard
                title="Base Fare"
                amount={1520}
                subtitle="Trip earnings"
                color="blue"
              />
              <EarningsCard
                title="Tips"
                amount={230}
                subtitle="Customer tips"
                color="teal"
              />
              <EarningsCard
                title="Bonus"
                amount={100}
                subtitle="Peak hour bonus"
                color="teal"
              />
            </div>
          </div>

          {/* Earnings Breakdown */}
          <div className="section">
            <h2 className="section-title">Earnings Breakdown</h2>
            <div className="breakdown-card">
              <div className="breakdown-row">
                <span className="breakdown-label">Base Fare</span>
                <span className="breakdown-value">₹12,450</span>
              </div>
              <div className="breakdown-row">
                <span className="breakdown-label">Surge Bonus</span>
                <span className="breakdown-value">₹1,200</span>
              </div>
              <div className="breakdown-row">
                <span className="breakdown-label">Incentives</span>
                <span className="breakdown-value">₹850</span>
              </div>
              <div className="breakdown-divider"></div>
              <div className="breakdown-row">
                <span className="breakdown-label">Platform Fee (20%)</span>
                <span className="breakdown-value negative">-₹2,900</span>
              </div>
              <div className="breakdown-row">
                <span className="breakdown-label">CGST (2.5%)</span>
                <span className="breakdown-value negative">-₹362</span>
              </div>
              <div className="breakdown-row">
                <span className="breakdown-label">SGST (2.5%)</span>
                <span className="breakdown-value negative">-₹362</span>
              </div>
              <div className="breakdown-divider"></div>
              <div className="breakdown-row total">
                <span className="breakdown-label">Net Earnings</span>
                <span className="breakdown-value">₹10,876</span>
              </div>
            </div>
          </div>

          {/* Earnings Trend */}
          <div className="section">
            <h2 className="section-title">Earnings Trend</h2>
            <div className="graph-wrapper">
              <EarningsGraph data={graphData} />
            </div>
          </div>

          {/* Trip Count & Stats */}
          <div className="section">
            <h2 className="section-title">Trip Statistics</h2>
            <div className="stats-grid">
              <div className="stat-box">
                <CarIcon size={32} className="stat-icon" />
                <div className="stat-value">42</div>
                <div className="stat-label">Total Trips</div>
              </div>
              <div className="stat-box">
                <StarIcon size={32} className="stat-icon" filled color="#F59E0B" />
                <div className="stat-value">4.8</div>
                <div className="stat-label">Avg Rating</div>
              </div>
              <div className="stat-box">
                <ClockIcon size={32} className="stat-icon" />
                <div className="stat-value">28h</div>
                <div className="stat-label">Online Time</div>
              </div>
              <div className="stat-box">
                <MapPinIcon size={32} className="stat-icon" />
                <div className="stat-value">420km</div>
                <div className="stat-label">Distance</div>
              </div>
            </div>
          </div>

          {/* Bonus & Tips Section */}
          <div className="section">
            <h2 className="section-title">Bonus & Tips</h2>
            <div className="bonus-grid">
              <div className="bonus-card">
                <div className="bonus-header">
                  <DollarSignIcon size={24} className="bonus-icon" />
                  <span className="bonus-title">Peak Hour Bonus</span>
                </div>
                <div className="bonus-amount">₹450</div>
                <div className="bonus-subtitle">Earned during rush hours</div>
              </div>
              <div className="bonus-card">
                <div className="bonus-header">
                  <GiftIcon size={24} className="bonus-icon" />
                  <span className="bonus-title">Customer Tips</span>
                </div>
                <div className="bonus-amount">₹680</div>
                <div className="bonus-subtitle">From 15 customers</div>
              </div>
              <div className="bonus-card">
                <div className="bonus-header">
                  <TrophyIcon size={24} className="bonus-icon" />
                  <span className="bonus-title">Weekly Bonus</span>
                </div>
                <div className="bonus-amount">₹320</div>
                <div className="bonus-subtitle">Completed 40+ trips</div>
              </div>
            </div>
          </div>

          {/* Recent Trips */}
          <div className="section">
            <h2 className="section-title">Recent Trips</h2>
            <div className="trips-grid">
              <BookingCard
                bookingId="TRIP-8921"
                pickupLocation="Hitech City, Hyderabad"
                dropLocation="Jubilee Hills, Hyderabad"
                status="completed"
                fare={450}
                time="Today, 10:30 AM"
              />
              <BookingCard
                bookingId="TRIP-8920"
                pickupLocation="Gachibowli, Hyderabad"
                dropLocation="Airport, Hyderabad"
                status="completed"
                fare={850}
                time="Today, 8:15 AM"
              />
              <BookingCard
                bookingId="TRIP-8919"
                pickupLocation="Banjara Hills, Hyderabad"
                dropLocation="Secunderabad Station"
                status="completed"
                fare={320}
                time="Yesterday, 6:45 PM"
              />
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .earnings-container {
          min-height: 100vh;
          background: ${BRAND_COLORS.lightGray};
          padding: ${SPACING.xl};
        }

        .earnings-content {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: ${SPACING.xl};
        }

        .page-header {
          text-align: center;
          margin-bottom: ${SPACING.md};
        }

        .page-title {
          font-size: 24px;
          font-weight: 700;
          color: ${BRAND_COLORS.black};
          margin: 0 0 ${SPACING.xs};
        }

        .page-subtitle {
          font-size: 14px;
          color: ${BRAND_COLORS.mediumGray};
          margin: 0;
        }

        .section {
          display: flex;
          flex-direction: column;
          gap: ${SPACING.md};
        }

        .section-title {
          font-size: 18px;
          font-weight: 600;
          color: ${BRAND_COLORS.black};
          margin: 0;
        }

        .earnings-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: ${SPACING.lg};
        }

        .breakdown-card {
          background: ${BRAND_COLORS.white};
          border-radius: 12px;
          padding: 20px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.04);
        }

        .breakdown-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 12px 0;
        }

        .breakdown-label {
          font-size: 14px;
          color: ${BRAND_COLORS.darkGray};
          font-weight: 500;
        }

        .breakdown-value {
          font-size: 16px;
          font-weight: 600;
          color: ${BRAND_COLORS.black};
        }

        .breakdown-value.negative {
          color: ${BRAND_COLORS.error || '#EF4444'};
        }

        .breakdown-divider {
          height: 1px;
          background: ${BRAND_COLORS.lightGray};
          margin: 8px 0;
        }

        .breakdown-row.total {
          padding-top: 16px;
        }

        .breakdown-row.total .breakdown-label {
          font-weight: 600;
          color: ${BRAND_COLORS.black};
        }

        .breakdown-row.total .breakdown-value {
          font-size: 20px;
          color: ${BRAND_COLORS.tealGreen};
        }

        .graph-wrapper {
          background: ${BRAND_COLORS.white};
          border-radius: 12px;
          padding: 24px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.04);
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: ${SPACING.lg};
        }

        .stat-box {
          background: ${BRAND_COLORS.white};
          border-radius: 12px;
          padding: 24px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.04);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          transition: all 0.3s ease;
        }

        .stat-box:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0,0,0,0.08);
        }

        /* stat-icon font-size removed */

        .stat-value {
          font-size: 28px;
          font-weight: 700;
          color: ${BRAND_COLORS.black};
        }

        .stat-label {
          font-size: 13px;
          color: ${BRAND_COLORS.mediumGray};
          font-weight: 500;
        }

        .bonus-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: ${SPACING.lg};
        }

        .bonus-card {
          background: ${BRAND_COLORS.white};
          border-radius: 12px;
          padding: 20px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.04);
          transition: all 0.3s ease;
        }

        .bonus-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0,0,0,0.08);
        }

        .bonus-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 12px;
        }

        /* bonus-icon font-size removed */

        .bonus-title {
          font-size: 14px;
          font-weight: 600;
          color: ${BRAND_COLORS.darkGray};
        }

        .bonus-amount {
          font-size: 24px;
          font-weight: 700;
          color: ${BRAND_COLORS.tealGreen};
          margin-bottom: 4px;
        }

        .bonus-subtitle {
          font-size: 12px;
          color: ${BRAND_COLORS.mediumGray};
        }

        .trips-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: ${SPACING.lg};
        }

        @media (max-width: 768px) {
          .earnings-container {
            padding: ${SPACING.lg};
          }

          .earnings-grid,
          .stats-grid,
          .bonus-grid,
          .trips-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </>
  );
}


