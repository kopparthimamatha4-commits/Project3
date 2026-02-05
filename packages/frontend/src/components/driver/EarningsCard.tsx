import React from 'react';
import { StatsCard } from '../ui/StatsCard';
import { DollarSignIcon } from '../ui/icons';

export const EarningsCard: React.FC = () => {
    return (
        <StatsCard
            icon={<DollarSignIcon size={24} />}
            value="₹120.50"
            label="Today's Earnings"
            trend={{ value: '+15%', direction: 'up' }}
            accentColor="teal"
        />
    );
};
