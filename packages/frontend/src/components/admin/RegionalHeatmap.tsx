import React, { useState } from 'react';
import { FiMapPin, FiTrendingUp } from 'react-icons/fi';
import { BRAND_COLORS, BORDER_RADIUS, SPACING, SHADOWS, TRANSITIONS, TYPOGRAPHY } from '../../styles/brand-colors';

interface CityData {
    city: string;
    rides: number;
    revenue: number;
    growth: string;
    zone: string;
}

interface ZoneData {
    id: string;
    label: string;
    cities: string[];
}

interface RegionalHeatmapProps {
    zones: ZoneData[];
    cityData: CityData[];
}

export const RegionalHeatmap: React.FC<RegionalHeatmapProps> = ({ zones, cityData }) => {
    const [hoveredZone, setHoveredZone] = useState<string | null>(null);

    // Helper to get zone stats
    const getZoneStats = (zone: ZoneData) => {
        const zoneCities = cityData.filter(c => zone.cities.includes(c.city));
        const totalRides = zoneCities.reduce((sum, c) => sum + c.rides, 0);
        const totalRevenue = zoneCities.reduce((sum, c) => sum + c.revenue, 0);
        return { totalRides, totalRevenue, cityCount: zoneCities.length };
    };

    // Find max rides for normalization
    const maxRides = Math.max(...zones.map(z => getZoneStats(z).totalRides), 1);

    // Grid positions for 3x3 layout (North-West to South-East)
    const gridPositions: Record<string, string> = {
        'north-west': '1 / 1', 'north': '1 / 2', 'north-east': '1 / 3',
        'west': '2 / 1', 'central': '2 / 2', 'east': '2 / 3',
        'south-west': '3 / 1', 'south': '3 / 2', 'south-east': '3 / 3'
    };

    return (
        <div className="heatmap-grid-container">
            <div className="heatmap-grid">
                {zones.map((zone) => {
                    const stats = getZoneStats(zone);
                    const intensity = stats.totalRides / maxRides;
                    const isHovered = hoveredZone === zone.id;
                    const hasActivity = stats.totalRides > 0;

                    // Calculate background color based on intensity
                    // Base is white, max is deepBlue
                    // We'll use an opacity overlay approach for simplicity and performance

                    return (
                        <div
                            key={zone.id}
                            className={`heatmap-cell ${hasActivity ? 'active' : 'inactive'} ${isHovered ? 'hovered' : ''}`}
                            style={{
                                gridArea: gridPositions[zone.id],
                                backgroundColor: hasActivity
                                    ? `rgba(26, 58, 134, ${0.05 + (intensity * 0.8)})` // DeepBlue with dynamic opacity
                                    : BRAND_COLORS.lightGray
                            }}
                            onMouseEnter={() => setHoveredZone(zone.id)}
                            onMouseLeave={() => setHoveredZone(null)}
                        >
                            <div className="cell-content">
                                <span className="zone-label">{zone.label}</span>
                                {hasActivity && (
                                    <div className="zone-stats">
                                        <span className="ride-count">{stats.totalRides.toLocaleString()}</span>
                                        <span className="ride-label">Rides</span>
                                    </div>
                                )}
                            </div>

                            {/* Tooltip / Overlay Details */}
                            {isHovered && hasActivity && (
                                <div className="cell-tooltip">
                                    <div className="tooltip-header">
                                        <span className="tooltip-title">{zone.label} Region</span>
                                        <span className="growth-indicator">
                                            <FiTrendingUp size={12} />
                                            High Activity
                                        </span>
                                    </div>
                                    <div className="tooltip-stats">
                                        <div className="t-stat">
                                            <span className="t-label">Revenue</span>
                                            <span className="t-value">₹{(stats.totalRevenue / 1000).toFixed(1)}K</span>
                                        </div>
                                        <div className="t-stat">
                                            <span className="t-label">Active Cities</span>
                                            <span className="t-value">{stats.cityCount}</span>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>

            <style jsx>{`
                .heatmap-grid-container {
                    width: 100%;
                    height: 100%;
                    min-height: 400px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    background: ${BRAND_COLORS.white};
                    border-radius: ${BORDER_RADIUS.lg};
                    overflow: hidden;
                }

                .heatmap-grid {
                    display: grid;
                    grid-template-columns: repeat(3, 1fr);
                    grid-template-rows: repeat(3, 1fr);
                    gap: ${SPACING.sm};
                    width: 100%;
                    height: 100%;
                    padding: ${SPACING.md};
                    aspect-ratio: 1; 
                    max-width: 500px; /* Limit max size for better visuals */
                }

                .heatmap-cell {
                    border-radius: ${BORDER_RADIUS.md};
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    text-align: center;
                    transition: all ${TRANSITIONS.normal};
                    position: relative;
                    cursor: default;
                    border: 1px solid transparent;
                }

                .heatmap-cell.active {
                    cursor: pointer;
                    border-color: rgba(255,255,255,0.2);
                }

                .heatmap-cell.inactive {
                    opacity: 0.5;
                    background-image: repeating-linear-gradient(
                        45deg,
                        transparent,
                        transparent 10px,
                        rgba(0,0,0,0.03) 10px,
                        rgba(0,0,0,0.03) 20px
                    );
                }

                .heatmap-cell.hovered {
                    transform: scale(1.05);
                    z-index: 10;
                    box-shadow: ${SHADOWS.card};
                    border-color: ${BRAND_COLORS.deepBlue};
                }

                .cell-content {
                    display: flex;
                    flex-direction: column;
                    gap: 4px;
                    z-index: 1;
                }

                .zone-label {
                    font-size: 10px;
                    font-weight: 600;
                    text-transform: uppercase;
                    letter-spacing: 0.5px;
                    color: ${BRAND_COLORS.darkGray};
                    background: rgba(255,255,255,0.6);
                    padding: 2px 6px;
                    border-radius: 4px;
                    backdrop-filter: blur(2px);
                }

                .heatmap-cell.active .zone-label {
                    color: ${BRAND_COLORS.deepBlue};
                    font-weight: 700;
                }

                .zone-stats {
                    display: flex;
                    flex-direction: column;
                }

                .ride-count {
                    font-size: 16px;
                    font-weight: 800;
                    color: ${BRAND_COLORS.black};
                    line-height: 1.1;
                }

                .ride-label {
                    font-size: 9px;
                    color: ${BRAND_COLORS.darkGray};
                }

                /* Tooltip */
                .cell-tooltip {
                    position: absolute;
                    bottom: 100%;
                    left: 50%;
                    transform: translateX(-50%);
                    background: ${BRAND_COLORS.black};
                    color: ${BRAND_COLORS.white};
                    padding: ${SPACING.md};
                    border-radius: ${BORDER_RADIUS.md};
                    width: 180px;
                    box-shadow: ${SHADOWS.modal};
                    pointer-events: none;
                    margin-bottom: 10px;
                    animation: fadeInUp 0.2s ease-out;
                }
                
                /* Tooltip arrow */
                .cell-tooltip::after {
                    content: '';
                    position: absolute;
                    top: 100%;
                    left: 50%;
                    margin-left: -6px;
                    border-width: 6px;
                    border-style: solid;
                    border-color: ${BRAND_COLORS.black} transparent transparent transparent;
                }

                .tooltip-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: ${SPACING.sm};
                    border-bottom: 1px solid rgba(255,255,255,0.2);
                    padding-bottom: 4px;
                }

                .tooltip-title {
                    font-size: 12px;
                    font-weight: 700;
                }

                .growth-indicator {
                    font-size: 10px;
                    color: ${BRAND_COLORS.tealGreen};
                    display: flex;
                    align-items: center;
                    gap: 2px;
                }

                .tooltip-stats {
                    display: flex;
                    flex-direction: column;
                    gap: 4px;
                }

                .t-stat {
                    display: flex;
                    justify-content: space-between;
                    font-size: 11px;
                }

                .t-label {
                    color: ${BRAND_COLORS.lightTextGray};
                }

                .t-value {
                    font-weight: 600;
                }

                @keyframes fadeInUp {
                    from { opacity: 0; transform: translate(-50%, 10px); }
                    to { opacity: 1; transform: translate(-50%, 0); }
                }
            `}</style>
        </div>
    );
};
