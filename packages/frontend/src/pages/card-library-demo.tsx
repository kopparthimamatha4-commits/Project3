import React from 'react';
import { StatsCard } from '../components/ui/StatsCard';
import { UserInfoCard } from '../components/ui/UserInfoCard';
import { BookingCard } from '../components/ui/BookingCard';
import { DriverInfoCard } from '../components/ui/DriverInfoCard';
import { TrendingUpIcon, UsersIcon, DollarSignIcon, CarIcon } from '../components/ui/icons';
import { BRAND_COLORS, SPACING } from '../styles/brand-colors';

export default function CardLibraryDemo() {
  return (
    <>
      <div className="demo-container">
        {/* Page Header */}
        <div className="page-header">
          <h1 className="page-title">Card Library</h1>
          <p className="page-subtitle">Reusable card components with professional design</p>
        </div>

        {/* Stats Cards Section */}
        <section className="demo-section">
          <h2 className="section-title">Stats Cards</h2>
          <div className="cards-grid four-col">
            <StatsCard
              icon={<TrendingUpIcon size={24} />}
              value="12,847"
              label="Total Rides"
              trend={{ value: '+12.5%', direction: 'up' }}
              accentColor="blue"
            />
            <StatsCard
              icon={<UsersIcon size={24} />}
              value="1,234"
              label="Active Drivers"
              trend={{ value: '+8.2%', direction: 'up' }}
              accentColor="teal"
            />
            <StatsCard
              icon={<DollarSignIcon size={24} />}
              value="₹3,45,230"
              label="Total Earnings"
              trend={{ value: '+15.3%', direction: 'up' }}
              accentColor="teal"
            />
            <StatsCard
              icon={<CarIcon size={24} />}
              value="2.1%"
              label="Cancellations"
              trend={{ value: '-0.5%', direction: 'down' }}
              accentColor="blue"
            />
          </div>
        </section>

        {/* User Info Cards Section */}
        <section className="demo-section">
          <h2 className="section-title">User Info Cards</h2>
          <div className="cards-grid three-col">
            <UserInfoCard
              name="Rajesh Kumar"
              role="rider"
              phone="+91 98765 43210"
              email="rajesh.kumar@example.com"
              rating={4.8}
              status="online"
            />
            <UserInfoCard
              name="Priya Sharma"
              role="driver"
              phone="+91 98765 43211"
              rating={4.9}
              status="busy"
            />
            <UserInfoCard
              name="Admin User"
              role="admin"
              email="admin@ddrive.com"
              status="online"
            />
          </div>
        </section>

        {/* Booking Cards Section */}
        <section className="demo-section">
          <h2 className="section-title">Booking Cards</h2>
          <div className="cards-grid two-col">
            <BookingCard
              bookingId="BK12345"
              pickupLocation="Jubilee Hills, Hyderabad"
              dropLocation="Charminar, Old City"
              status="active"
              fare={450}
              time="Today, 2:30 PM"
            />
            <BookingCard
              bookingId="BK12346"
              pickupLocation="Tirumala Temple, Tirupati"
              dropLocation="Hyderabad Airport"
              status="completed"
              fare={2500}
              time="Yesterday, 6:00 AM"
            />
          </div>
        </section>

        {/* Driver Info Cards Section */}
        <section className="demo-section">
          <h2 className="section-title">Driver Info Cards</h2>
          <div className="cards-grid three-col">
            <DriverInfoCard
              name="Suresh Reddy"
              vehicleType="Toyota Innova"
              vehicleNumber="TS 09 AB 1234"
              rating={4.7}
              totalTrips={1245}
              status="available"
              phone="+91 98765 43212"
            />
            <DriverInfoCard
              name="Venkat Rao"
              vehicleType="Maruti Ertiga"
              vehicleNumber="TS 10 CD 5678"
              rating={4.9}
              totalTrips={2340}
              status="busy"
              phone="+91 98765 43213"
            />
            <DriverInfoCard
              name="Krishna Murthy"
              vehicleType="Honda City"
              vehicleNumber="TS 11 EF 9012"
              rating={4.5}
              totalTrips={890}
              status="offline"
            />
          </div>
        </section>
      </div>

      <style jsx>{`
        .demo-container {
          min-height: 100vh;
          background: ${BRAND_COLORS.lightGray};
          padding: ${SPACING.xl};
          font-family: 'Inter', sans-serif;
        }

        .page-header {
          max-width: 1200px;
          margin: 0 auto ${SPACING.xl};
          text-align: center;
        }

        .page-title {
          font-size: 24px;
          font-weight: 700;
          color: ${BRAND_COLORS.black};
          margin: 0 0 ${SPACING.xs};
        }

        .page-subtitle {
          font-size: 14px;
          font-weight: 400;
          color: ${BRAND_COLORS.mediumGray};
          margin: 0;
        }

        .demo-section {
          max-width: 1200px;
          margin: 0 auto ${SPACING['2xl']};
        }

        .section-title {
          font-size: 18px;
          font-weight: 600;
          color: ${BRAND_COLORS.black};
          margin: 0 0 ${SPACING.xs};
        }

        .cards-grid {
          display: grid;
          gap: ${SPACING.lg};
        }

        .cards-grid.four-col {
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        }

        .cards-grid.three-col {
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
        }

        .cards-grid.two-col {
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
        }

        @media (max-width: 768px) {
          .cards-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </>
  );
}
