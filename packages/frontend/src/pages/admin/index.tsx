import React, { useState } from 'react';
import { FiTrendingUp, FiUsers, FiDollarSign, FiXCircle, FiBarChart2, FiPieChart, FiActivity, FiMapPin, FiCalendar, FiDownload, FiRefreshCw } from 'react-icons/fi';
import { BRAND_COLORS, SPACING, TYPOGRAPHY, BORDER_RADIUS, SHADOWS, TRANSITIONS } from '../../styles/brand-colors';

export default function AdminDashboard() {
    const [timeRange, setTimeRange] = useState<'week' | 'month'>('week');
    const [selectedZone, setSelectedZone] = useState<number | null>(null);
    const [selectedStat, setSelectedStat] = useState<string | null>(null);
    const [selectedDay, setSelectedDay] = useState<number | null>(null);
    const [hoveredSegment, setHoveredSegment] = useState<string | null>(null);
    const [isRefreshing, setIsRefreshing] = useState(false);


    const dataSets = {
        week: {
            stats: {
                totalRides: { value: '12,847', change: '+12.5%', trend: 'up', desc: 'Completed trips across all zones' },
                activeDrivers: { value: '1,234', change: '+8.2%', trend: 'up', desc: 'Currently online and available' },
                earnings: { value: '₹3,45,230', change: '+15.3%', trend: 'up', desc: 'Net revenue after partner payouts' },
                cancellations: { value: '2.1%', change: '-0.5%', trend: 'down', desc: '% of total bookings cancelled' }
            },
            barData: [45, 70, 55, 85, 60, 90, 75],
            days: ['M', 'T', 'W', 'T', 'F', 'S', 'S']
        },
        month: {
            stats: {
                totalRides: { value: '54,320', change: '+18.2%', trend: 'up', desc: 'Completed trips across all zones' },
                activeDrivers: { value: '1,456', change: '+12.4%', trend: 'up', desc: 'Currently online and available' },
                earnings: { value: '₹14,82,450', change: '+22.1%', trend: 'up', desc: 'Net revenue after partner payouts' },
                cancellations: { value: '1.8%', change: '-0.8%', trend: 'down', desc: '% of total bookings cancelled' }
            },
            barData: [65, 58, 72, 68, 80, 75, 85, 78, 90, 82, 88, 92, 85, 95, 88, 92, 87, 94, 90, 96, 92, 98, 94, 100, 96, 98, 95, 100, 97, 99],
            days: Array.from({ length: 30 }, (_, i) => `${i + 1}`)
        }
    };

    const currentData = dataSets[timeRange];
    const stats = currentData.stats;

    const cityRegions = [
        { id: 0, name: 'Hyderabad Central', drivers: 45, demand: 'High', rides: 234 },
        { id: 1, name: 'Bangalore East', drivers: 32, demand: 'Medium', rides: 156 },
        { id: 2, name: 'Mumbai West', drivers: 28, demand: 'Low', rides: 89 },
        { id: 3, name: 'Delhi South', drivers: 51, demand: 'Very High', rides: 312 },
        { id: 4, name: 'Chennai Airport', drivers: 38, demand: 'High', rides: 198 },
        { id: 5, name: 'Pune Tech Hub', drivers: 42, demand: 'High', rides: 245 },
    ];

    const handleRefresh = () => {
        setIsRefreshing(true);
        setTimeout(() => setIsRefreshing(false), 1500);
    };

    const handleExport = () => {
        const data = `Time Range: ${timeRange}\nTotal Rides: ${stats.totalRides.value}\nActive Drivers: ${stats.activeDrivers.value}\nEarnings: ${stats.earnings.value}\nCancellations: ${stats.cancellations.value}`;
        const blob = new Blob([data], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `dashboard-${timeRange}-${Date.now()}.txt`;
        a.click();
    };

    return (
        <div className="admin-dashboard">
            <div className="dashboard-container">

                <div className="dashboard-header">
                    <div className="header-content">
                        <h1>Analytics Dashboard</h1>
                        <p>Real-time business intelligence and performance metrics</p>
                    </div>
                    <div className="header-actions">
                        <div className="time-range-selector">
                            <FiCalendar size={16} />
                            <select
                                value={timeRange}
                                onChange={(e) => setTimeRange(e.target.value as 'week' | 'month')}
                                className="time-select"
                            >
                                <option value="week">This Week</option>
                                <option value="month">This Month</option>
                            </select>
                        </div>
                        <button className="action-icon-btn" onClick={handleRefresh} title="Refresh Data">
                            <FiRefreshCw size={18} className={isRefreshing ? 'spinning' : ''} />
                        </button>
                        <button className="action-icon-btn" onClick={handleExport} title="Export Data">
                            <FiDownload size={18} />
                        </button>
                    </div>
                </div>


                <div className="stats-grid animate-fade-in-up">
                    {Object.entries(stats).map(([key, stat]) => (
                        <div
                            key={key}
                            className={`stat-card accent-${key === 'totalRides' ? 'blue' : key === 'activeDrivers' ? 'teal' : key === 'earnings' ? 'purple' : 'red'} ${selectedStat === key ? 'selected' : ''}`}
                            onClick={() => setSelectedStat(selectedStat === key ? null : key)}
                        >
                            <div className="stat-header">
                                <div className={`stat-icon-wrapper ${key === 'totalRides' ? 'blue' : key === 'activeDrivers' ? 'teal' : key === 'earnings' ? 'purple' : 'red'}`}>
                                    {key === 'totalRides' && <FiTrendingUp size={24} />}
                                    {key === 'activeDrivers' && <FiUsers size={24} />}
                                    {key === 'earnings' && <FiDollarSign size={24} />}
                                    {key === 'cancellations' && <FiXCircle size={24} />}
                                </div>
                                <span className={`stat-badge ${stat.trend}`}>{stat.change}</span>
                            </div>
                            <div className="stat-content">
                                <h2 className="stat-value">{stat.value}</h2>
                                <span className="stat-label">
                                    {key === 'totalRides' ? 'Total Rides' :
                                        key === 'activeDrivers' ? 'Active Drivers' :
                                            key === 'earnings' ? 'Total Earnings' : 'Cancellations'}
                                </span>
                                <p className="stat-desc">{stat.desc}</p>
                            </div>
                            {selectedStat === key && (
                                <div className="stat-expanded">
                                    <div className="expanded-metric">
                                        <span>Peak Hour</span>
                                        <strong>6-8 PM</strong>
                                    </div>
                                    <div className="expanded-metric">
                                        <span>Avg/Day</span>
                                        <strong>{Math.round(parseInt(stat.value.replace(/[^0-9]/g, '')) / 7)}</strong>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {/* Chart Placeholders with Enhanced Visuals */}
                <div className="charts-grid animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                    {/* Interactive Bar Chart */}
                    <div className="chart-placeholder">
                        <div className="placeholder-header">
                            <FiActivity size={20} />
                            <div>
                                <h3>Ride Volume Trends</h3>
                                <p className="chart-subtitle">Daily performance metrics</p>
                            </div>
                        </div>
                        <div className="chart-visual bar-chart">
                            <div className="bars-container">
                                {currentData.barData.slice(0, 7).map((height, i) => (
                                    <div
                                        key={i}
                                        className="bar-wrapper"
                                        onClick={() => setSelectedDay(selectedDay === i ? null : i)}
                                    >
                                        <div
                                            className={`bar ${selectedDay === i ? 'selected' : ''}`}
                                            style={{ height: `${height}%` }}
                                        >
                                            <div className="bar-tooltip">{Math.round(height * 12)} Rides</div>
                                        </div>
                                        <span className="bar-label">{currentData.days[i]}</span>
                                    </div>
                                ))}
                            </div>
                            {selectedDay !== null && (
                                <div className="day-details">
                                    <strong>{currentData.days[selectedDay]}</strong>: {Math.round(currentData.barData[selectedDay] * 12)} rides
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Enhanced Donut Chart */}
                    <div className="chart-placeholder">
                        <div className="placeholder-header">
                            <FiUsers size={20} />
                            <h3>User Demographics</h3>
                        </div>
                        <div className="chart-visual donut-chart">
                            <div className="donut-container">
                                <div
                                    className="donut-ring"
                                    onMouseEnter={() => setHoveredSegment('riders')}
                                    onMouseLeave={() => setHoveredSegment(null)}
                                >
                                    <div className="donut-hole">
                                        <span className="donut-value">
                                            {hoveredSegment === 'riders' ? '65%' :
                                                hoveredSegment === 'drivers' ? '35%' :
                                                    timeRange === 'week' ? '14K' : '58K'}
                                        </span>
                                        <span className="donut-label">
                                            {hoveredSegment || 'Total'}
                                        </span>
                                    </div>
                                </div>
                            </div>
                            <div className="chart-legend">
                                <div
                                    className="legend-item"
                                    onMouseEnter={() => setHoveredSegment('riders')}
                                    onMouseLeave={() => setHoveredSegment(null)}
                                >
                                    <span className="legend-dot blue"></span>
                                    <span>Riders (65%)</span>
                                </div>
                                <div
                                    className="legend-item"
                                    onMouseEnter={() => setHoveredSegment('drivers')}
                                    onMouseLeave={() => setHoveredSegment(null)}
                                >
                                    <span className="legend-dot teal"></span>
                                    <span>Drivers (35%)</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* City Heatmap Visual - Single Select */}
                <div className="heatmap-section animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                    <div className="section-header">
                        <FiMapPin size={20} />
                        <div>
                            <h2>Regional Performance Map</h2>
                            <p className="section-subtitle">City-wise demand distribution</p>
                        </div>
                    </div>
                    <div className="heatmap-placeholder">
                        <div className="heatmap-grid-visual">
                            {Array.from({ length: 24 }).map((_, i) => {
                                const opacity = Math.random() * 0.7 + 0.1;
                                const isSelected = selectedZone === i;
                                return (
                                    <div
                                        key={i}
                                        className={`heatmap-cell ${isSelected ? 'selected' : ''}`}
                                        style={{
                                            backgroundColor: `rgba(26, 58, 134, ${opacity})`
                                        }}
                                        onClick={() => setSelectedZone(i)}
                                        title={`Region ${i + 1} - Activity: ${Math.round(opacity * 100)}%`}
                                    ></div>
                                );
                            })}
                        </div>

                        {selectedZone !== null ? (
                            <div className="zone-details-panel">
                                <div className="zone-details-header">
                                    <h3>{cityRegions[selectedZone % 6]?.name || `Region ${selectedZone + 1}`}</h3>
                                    <button onClick={() => setSelectedZone(null)} className="close-btn">×</button>
                                </div>
                                <div className="zone-stats">
                                    <div className="zone-stat">
                                        <span className="zone-stat-label">Active Drivers</span>
                                        <span className="zone-stat-value">{cityRegions[selectedZone % 6]?.drivers || 0}</span>
                                    </div>
                                    <div className="zone-stat">
                                        <span className="zone-stat-label">Demand Level</span>
                                        <span className="zone-stat-value demand">{cityRegions[selectedZone % 6]?.demand || 'N/A'}</span>
                                    </div>
                                    <div className="zone-stat">
                                        <span className="zone-stat-label">Rides Today</span>
                                        <span className="zone-stat-value">{cityRegions[selectedZone % 6]?.rides || 0}</span>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="heatmap-overlay">
                                <div className="overlay-content">
                                    <h3>Regional Activity Overview</h3>
                                    <p>Click any city region to view detailed metrics</p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <style jsx>{`
                .admin-dashboard {
                    min-height: 100vh;
                    background-color: ${BRAND_COLORS.lightGray};
                    padding: ${SPACING.xl};
                    font-family: 'Inter', sans-serif;
                }

                .dashboard-container {
                    max-width: 1200px;
                    margin: 0 auto;
                    display: flex;
                    flex-direction: column;
                    gap: ${SPACING.xl};
                }

                /* Header */
                .dashboard-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: ${SPACING.lg};
                    flex-wrap: wrap;
                    gap: ${SPACING.md};
                }

                .header-content {
                    text-align: left;
                }

                .dashboard-header h1 {
                    font-size: 24px;
                    font-weight: 700;
                    color: ${BRAND_COLORS.black};
                    margin: 0 0 ${SPACING.xs};
                    letter-spacing: -0.5px;
                }

                .dashboard-header p {
                    color: ${BRAND_COLORS.mediumGray};
                    font-size: 14px;
                    margin: 0;
                }

                .header-actions {
                    display: flex;
                    gap: ${SPACING.sm};
                    align-items: center;
                }

                .time-range-selector {
                    display: flex;
                    align-items: center;
                    gap: ${SPACING.sm};
                    background: ${BRAND_COLORS.white};
                    padding: ${SPACING.sm} ${SPACING.md};
                    border-radius: ${BORDER_RADIUS.md};
                    border: 1px solid ${BRAND_COLORS.border};
                    box-shadow: ${SHADOWS.card};
                    color: ${BRAND_COLORS.deepBlue};
                }

                .time-select {
                    border: none;
                    background: transparent;
                    font-size: 14px;
                    font-weight: 600;
                    color: ${BRAND_COLORS.black};
                    cursor: pointer;
                    outline: none;
                    padding: 4px;
                }

                .action-icon-btn {
                    background: ${BRAND_COLORS.white};
                    border: 1px solid ${BRAND_COLORS.border};
                    border-radius: ${BORDER_RADIUS.md};
                    padding: ${SPACING.sm};
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    transition: all ${TRANSITIONS.normal};
                    color: ${BRAND_COLORS.deepBlue};
                }

                .action-icon-btn:hover {
                    background: ${BRAND_COLORS.deepBlue};
                    color: ${BRAND_COLORS.white};
                    transform: translateY(-2px);
                }

                .spinning {
                    animation: spin 1s linear infinite;
                }

                @keyframes spin {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }

                /* Stats Grid - Enhanced */
                .stats-grid {
                    display: grid;
                    grid-template-columns: repeat(4, 1fr);
                    gap: ${SPACING.lg};
                }

                .stat-card {
                    background: ${BRAND_COLORS.white};
                    padding: ${SPACING.lg};
                    border-radius: ${BORDER_RADIUS.lg};
                    box-shadow: ${SHADOWS.card};
                    border: 1px solid ${BRAND_COLORS.border};
                    display: flex;
                    flex-direction: column;
                    gap: ${SPACING.md};
                    transition: all ${TRANSITIONS.normal};
                    position: relative;
                    overflow: hidden;
                    cursor: pointer;
                }

                .stat-card:hover {
                    transform: translateY(-4px);
                    box-shadow: 0 12px 24px rgba(0,0,0,0.08);
                }

                .stat-card.selected {
                    border-color: ${BRAND_COLORS.deepBlue};
                    box-shadow: 0 0 0 2px ${BRAND_COLORS.deepBlue}20;
                }

                /* Accents */
                .stat-card.accent-blue { border-bottom: 4px solid ${BRAND_COLORS.deepBlue}; }
                .stat-card.accent-teal { border-bottom: 4px solid ${BRAND_COLORS.tealGreen}; }
                .stat-card.accent-purple { border-bottom: 4px solid ${BRAND_COLORS.deepBlue}; }
                .stat-card.accent-red { border-bottom: 4px solid ${BRAND_COLORS.error}; }

                .stat-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: flex-start;
                }

                .stat-icon-wrapper {
                    width: 48px;
                    height: 48px;
                    border-radius: ${BORDER_RADIUS.md};
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }

                .stat-icon-wrapper.blue { background: ${BRAND_COLORS.deepBlue}15; color: ${BRAND_COLORS.deepBlue}; }
                .stat-icon-wrapper.teal { background: ${BRAND_COLORS.tealGreen}15; color: ${BRAND_COLORS.tealGreen}; }
                .stat-icon-wrapper.purple { background: ${BRAND_COLORS.deepBlue}15; color: ${BRAND_COLORS.deepBlue}; }
                .stat-icon-wrapper.red { background: ${BRAND_COLORS.error}15; color: ${BRAND_COLORS.error}; }

                .stat-badge {
                    font-size: 12px;
                    font-weight: 700;
                    padding: 4px 8px;
                    border-radius: ${BORDER_RADIUS.full};
                }

                .stat-badge.up { background: ${BRAND_COLORS.tealGreen}15; color: ${BRAND_COLORS.tealGreen}; }
                .stat-badge.down { background: ${BRAND_COLORS.error}15; color: ${BRAND_COLORS.error}; }

                .stat-content {
                    display: flex;
                    flex-direction: column;
                }

                .stat-value {
                    font-size: 28px;
                    font-weight: 800;
                    color: ${BRAND_COLORS.black};
                    margin: 0;
                    line-height: 1.2;
                }

                .stat-label {
                    font-size: 13px;
                    font-weight: 600;
                    color: ${BRAND_COLORS.mediumGray};
                    text-transform: uppercase;
                    letter-spacing: 0.5px;
                    margin-top: 4px;
                }
                
                .stat-desc {
                    font-size: 12px;
                    color: ${BRAND_COLORS.lightTextGray};
                    margin: 4px 0 0 0;
                    line-height: 1.4;
                }

                .stat-expanded {
                    display: flex;
                    gap: ${SPACING.md};
                    padding-top: ${SPACING.md};
                    margin-top: ${SPACING.sm};
                    border-top: 1px solid ${BRAND_COLORS.border};
                    animation: slideDown 0.3s ease-out;
                }

                @keyframes slideDown {
                    from {
                        opacity: 0;
                        transform: translateY(-10px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                .expanded-metric {
                    flex: 1;
                    display: flex;
                    flex-direction: column;
                    gap: 4px;
                }

                .expanded-metric span {
                    font-size: 11px;
                    color: ${BRAND_COLORS.mediumGray};
                }

                .expanded-metric strong {
                    font-size: 16px;
                    color: ${BRAND_COLORS.black};
                }

                /* Charts Grid */
                .charts-grid {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: ${SPACING.lg};
                }

                .chart-placeholder {
                    background: ${BRAND_COLORS.white};
                    border-radius: ${BORDER_RADIUS.lg};
                    border: 1px solid ${BRAND_COLORS.border};
                    box-shadow: ${SHADOWS.card};
                    padding: ${SPACING.lg};
                    min-height: 320px;
                    display: flex;
                    flex-direction: column;
                }

                .placeholder-header {
                    display: flex;
                    align-items: center;
                    gap: ${SPACING.sm};
                    margin-bottom: ${SPACING.lg};
                    color: ${BRAND_COLORS.deepBlue};
                }

                .placeholder-header h3 {
                    font-size: 18px;
                    font-weight: 700;
                    color: ${BRAND_COLORS.black};
                    margin: 0;
                }

                .chart-subtitle {
                    font-size: 12px;
                    color: ${BRAND_COLORS.mediumGray};
                    margin: 2px 0 0 0;
                }

                /* Bar Chart Visual */
                .chart-visual {
                    flex: 1;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    position: relative;
                }

                .bars-container {
                    display: flex;
                    align-items: flex-end;
                    gap: 12px;
                    height: 180px;
                    width: 100%;
                    padding-bottom: 20px;
                    border-bottom: 1px solid ${BRAND_COLORS.border};
                }

                .bar-wrapper {
                    flex: 1;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    height: 100%;
                    justify-content: flex-end;
                    position: relative;
                    cursor: pointer;
                }

                .bar {
                    width: 100%;
                    max-width: 30px;
                    background: linear-gradient(180deg, ${BRAND_COLORS.deepBlue}, #3B82F6);
                    border-radius: 4px 4px 0 0;
                    transition: all 0.3s;
                    position: relative;
                }

                .bar.selected {
                    background: linear-gradient(180deg, ${BRAND_COLORS.tealGreen}, #10B981);
                    transform: scaleY(1.05);
                }
                
                .bar:hover .bar-tooltip {
                    opacity: 1;
                    transform: translateX(-50%) translateY(-5px);
                }
                
                .bar-tooltip {
                    position: absolute;
                    bottom: 100%;
                    left: 50%;
                    transform: translateX(-50%);
                    background: ${BRAND_COLORS.black};
                    color: ${BRAND_COLORS.white};
                    padding: 4px 8px;
                    border-radius: 4px;
                    font-size: 10px;
                    white-space: nowrap;
                    opacity: 0;
                    transition: all 0.2s;
                    pointer-events: none;
                }

                .bar-label {
                    margin-top: 8px;
                    font-size: 12px;
                    color: ${BRAND_COLORS.mediumGray};
                    font-weight: 600;
                }

                .day-details {
                    margin-top: ${SPACING.md};
                    padding: ${SPACING.sm} ${SPACING.md};
                    background: ${BRAND_COLORS.tealGreen}10;
                    border-radius: ${BORDER_RADIUS.md};
                    color: ${BRAND_COLORS.black};
                    font-size: 14px;
                }

                /* Donut Chart Visual */
                .donut-chart {
                    flex-direction: column;
                    gap: ${SPACING.lg};
                }

                .donut-container {
                    position: relative;
                    width: 160px;
                    height: 160px;
                }

                .donut-ring {
                    width: 100%;
                    height: 100%;
                    border-radius: 50%;
                    background: conic-gradient(
                        ${BRAND_COLORS.deepBlue} 0% 65%, 
                        ${BRAND_COLORS.tealGreen} 65% 100%
                    );
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    transition: transform 0.3s;
                }

                .donut-ring:hover {
                    transform: scale(1.05);
                }

                .donut-hole {
                    width: 70%;
                    height: 70%;
                    background: ${BRAND_COLORS.white};
                    border-radius: 50%;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                }

                .donut-value {
                    font-size: 24px;
                    font-weight: 800;
                    color: ${BRAND_COLORS.black};
                    transition: all 0.3s;
                }

                .donut-label {
                    font-size: 12px;
                    color: ${BRAND_COLORS.mediumGray};
                    text-transform: capitalize;
                }

                .chart-legend {
                    display: flex;
                    gap: ${SPACING.lg};
                }

                .legend-item {
                    display: flex;
                    align-items: center;
                    gap: 6px;
                    font-size: 13px;
                    color: ${BRAND_COLORS.darkGray};
                    font-weight: 500;
                    cursor: pointer;
                    transition: all 0.2s;
                }

                .legend-item:hover {
                    color: ${BRAND_COLORS.black};
                    transform: translateX(4px);
                }

                .legend-dot {
                    width: 10px;
                    height: 10px;
                    border-radius: 50%;
                }

                .legend-dot.blue { background: ${BRAND_COLORS.deepBlue}; }
                .legend-dot.teal { background: ${BRAND_COLORS.tealGreen}; }

                /* Heatmap Section */
                .heatmap-section {
                    display: flex;
                    flex-direction: column;
                    gap: ${SPACING.md};
                }

                .section-header {
                    display: flex;
                    align-items: center;
                    gap: ${SPACING.sm};
                    color: ${BRAND_COLORS.deepBlue};
                }

                .section-header h2 {
                    font-size: 20px;
                    font-weight: 700;
                    color: ${BRAND_COLORS.black};
                    margin: 0;
                }

                .section-subtitle {
                    font-size: 13px;
                    color: ${BRAND_COLORS.mediumGray};
                    margin: 2px 0 0 0;
                }

                .heatmap-placeholder {
                    background: ${BRAND_COLORS.white};
                    border-radius: ${BORDER_RADIUS.lg};
                    border: 1px solid ${BRAND_COLORS.border};
                    box-shadow: ${SHADOWS.card};
                    padding: ${SPACING.lg};
                    min-height: 300px;
                    position: relative;
                    overflow: hidden;
                }

                .heatmap-grid-visual {
                    display: grid;
                    grid-template-columns: repeat(8, 1fr);
                    grid-template-rows: repeat(3, 1fr);
                    gap: 4px;
                    height: 100%;
                    min-height: 260px;
                    opacity: 0.6;
                }

                .heatmap-cell {
                    border-radius: 4px;
                    transition: all 0.3s;
                    cursor: pointer;
                }
                
                .heatmap-cell:hover {
                    opacity: 1 !important;
                    transform: scale(1.05);
                    box-shadow: 0 2px 8px rgba(0,0,0,0.2);
                }

                .heatmap-cell.selected {
                    opacity: 1 !important;
                    border: 2px solid ${BRAND_COLORS.white};
                    box-shadow: 0 0 0 2px ${BRAND_COLORS.deepBlue};
                }

                .heatmap-overlay {
                    position: absolute;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background: linear-gradient(to bottom, transparent 0%, rgba(255,255,255,0.9) 100%);
                    display: flex;
                    align-items: flex-end;
                    justify-content: center;
                    padding-bottom: ${SPACING.xl};
                    pointer-events: none;
                }

                .overlay-content {
                    text-align: center;
                    background: ${BRAND_COLORS.white};
                    padding: ${SPACING.lg} ${SPACING.xl};
                    border-radius: ${BORDER_RADIUS.lg};
                    box-shadow: ${SHADOWS.modal};
                    border: 1px solid ${BRAND_COLORS.border};
                }

                .overlay-content h3 {
                    font-size: 18px;
                    font-weight: 700;
                    color: ${BRAND_COLORS.black};
                    margin: 0 0 4px 0;
                }

                .overlay-content p {
                    color: ${BRAND_COLORS.mediumGray};
                    margin: 0;
                    font-size: 14px;
                }

                /* Zone Details Panel */
                .zone-details-panel {
                    position: absolute;
                    bottom: ${SPACING.lg};
                    right: ${SPACING.lg};
                    background: ${BRAND_COLORS.white};
                    border-radius: ${BORDER_RADIUS.lg};
                    box-shadow: ${SHADOWS.modal};
                    border: 2px solid ${BRAND_COLORS.deepBlue};
                    padding: ${SPACING.lg};
                    min-width: 280px;
                    animation: slideIn 0.3s ease-out;
                }

                @keyframes slideIn {
                    from {
                        opacity: 0;
                        transform: translateY(20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                .zone-details-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: ${SPACING.md};
                    padding-bottom: ${SPACING.sm};
                    border-bottom: 1px solid ${BRAND_COLORS.border};
                }

                .zone-details-header h3 {
                    font-size: 16px;
                    font-weight: 700;
                    color: ${BRAND_COLORS.black};
                    margin: 0;
                }

                .close-btn {
                    background: none;
                    border: none;
                    font-size: 24px;
                    color: ${BRAND_COLORS.mediumGray};
                    cursor: pointer;
                    padding: 0;
                    width: 24px;
                    height: 24px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    transition: color ${TRANSITIONS.normal};
                }

                .close-btn:hover {
                    color: ${BRAND_COLORS.error};
                }

                .zone-stats {
                    display: flex;
                    flex-direction: column;
                    gap: ${SPACING.md};
                }

                .zone-stat {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }

                .zone-stat-label {
                    font-size: 13px;
                    color: ${BRAND_COLORS.mediumGray};
                    font-weight: 500;
                }

                .zone-stat-value {
                    font-size: 16px;
                    font-weight: 700;
                    color: ${BRAND_COLORS.black};
                }

                .zone-stat-value.demand {
                    color: ${BRAND_COLORS.deepBlue};
                }

                /* Animations */
                .animate-fade-in-up {
                    animation: fadeInUp 0.6s ease-out forwards;
                    opacity: 0;
                    transform: translateY(20px);
                }

                @keyframes fadeInUp {
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                /* Responsive */
                @media (max-width: 1024px) {
                    .stats-grid {
                        grid-template-columns: repeat(2, 1fr);
                    }
                }

                @media (max-width: 768px) {
                    .stats-grid, .charts-grid {
                        grid-template-columns: 1fr;
                    }
                    .admin-dashboard {
                        padding: ${SPACING.md};
                    }
                    .heatmap-grid-visual {
                        grid-template-columns: repeat(4, 1fr);
                        grid-template-rows: repeat(6, 1fr);
                    }
                    .zone-details-panel {
                        left: ${SPACING.lg};
                        right: ${SPACING.lg};
                        bottom: ${SPACING.lg};
                    }
                    .dashboard-header {
                        flex-direction: column;
                        align-items: flex-start;
                    }
                    .header-actions {
                        width: 100%;
                        justify-content: space-between;
                    }
                }
            `}</style>
        </div>
    );
}
