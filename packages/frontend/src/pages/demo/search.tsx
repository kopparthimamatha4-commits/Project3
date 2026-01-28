import React, { useState, useRef } from 'react';
import { SearchSuggestions, Suggestion, SearchSuggestionsRef } from '@/components/ui/SearchSuggestions';
import { Search } from 'lucide-react';

export default function SearchDemo() {
    const [query, setQuery] = useState('');
    const [isOpen, setIsOpen] = useState(false);
    const suggestionsRef = useRef<SearchSuggestionsRef>(null);

    const mockSuggestions: Suggestion[] = [
        // A
        { id: 'a1', label: 'Airport Terminal 1', description: 'International Departures, Gate A', type: 'recent' },
        { id: 'a2', label: 'Art Gallery', description: 'Modern Art Museum, Downtown', type: 'favorite' },
        { id: 'a3', label: 'Apollo Hospital', description: 'Emergency Entrance, Sector 4', type: 'recent' },

        // B
        { id: 'b1', label: 'Bank of America', description: 'Financial District Branch', type: 'work' },
        { id: 'b2', label: 'Botanical Gardens', description: 'West Gate Entrance', type: 'favorite' },
        { id: 'b3', label: 'Bus Station', description: 'Central Inter-State Terminus', type: 'recent' },

        // C
        { id: 'c1', label: 'Central Mall', description: 'Shopping & Entertainment Complex', type: 'favorite' },
        { id: 'c2', label: 'City Hall', description: 'Civic Center, Main Plaza', type: 'work' },
        { id: 'c3', label: 'Coffee House', description: 'The Roastery, 5th Avenue', type: 'recent' },

        // D
        { id: 'd1', label: 'Dental Care Clinic', description: 'Dr. Smile, Suite 101', type: 'recent' },
        { id: 'd2', label: 'Downtown Metro', description: 'Station Entrance 2', type: 'recent' },

        // E
        { id: 'e1', label: 'Embassy Suites', description: 'Hotel & Conference Center', type: 'work' },
        { id: 'e2', label: 'Empire Business Park', description: 'Building C, Tech Hub', type: 'work' },

        // F
        { id: 'f1', label: 'Fitness First Gym', description: 'Platinum Club, High Street', type: 'favorite' },
        { id: 'f2', label: 'Fairmont Hotel', description: 'Grand Lobby, Riverside', type: 'recent' },

        // G
        { id: 'g1', label: 'Grand Central Station', description: 'Main Concourse', type: 'recent' },
        { id: 'g2', label: 'Greenwood Park', description: 'North Entrance, Jogging Track', type: 'favorite' },

        // H
        { id: 'h1', label: 'Home', description: '123 Maple Avenue, Springfield', type: 'home' },
        { id: 'h2', label: 'Hyatt Regency', description: 'Convention Center', type: 'work' },

        // I
        { id: 'i1', label: 'International Airport', description: 'Terminal 3, Arrivals', type: 'recent' },
        { id: 'i2', label: 'Innovation Hub', description: 'Startup Incubator, Floor 5', type: 'work' },

        // J
        { id: 'j1', label: 'Jazz Club', description: 'Blue Note, Basement Level', type: 'favorite' },
        { id: 'j2', label: 'Jubilee Hills', description: 'Residential Area, Road No. 10', type: 'recent' },

        // K
        { id: 'k1', label: 'King\'s Cross Station', description: 'Platform 9 3/4', type: 'recent' },
        { id: 'k2', label: 'Kensington Gardens', description: 'South Gate', type: 'favorite' },

        // L
        { id: 'l1', label: 'Library', description: 'Central Public Library', type: 'work' },
        { id: 'l2', label: 'Lakeside Cafe', description: 'The Boathouse, Lake View', type: 'favorite' },

        // M
        { id: 'm1', label: 'Main Street Market', description: 'Farmers Market, Weekend Stall', type: 'recent' },
        { id: 'm2', label: 'Memorial Hospital', description: 'Main Reception', type: 'recent' },

        // N
        { id: 'n1', label: 'National Museum', description: 'History Wing, East Entrance', type: 'favorite' },
        { id: 'n2', label: 'North Point Office', description: 'Corporate Tower, 12th Floor', type: 'work' },

        // O
        { id: 'o1', label: 'Office', description: 'Tech Park, Sector 5, Building A', type: 'work' },
        { id: 'o2', label: 'Opera House', description: 'Grand Theater, Box Office', type: 'favorite' },

        // P
        { id: 'p1', label: 'Parents\' Home', description: '45 Oak Lane, Suburbs', type: 'favorite' },
        { id: 'p2', label: 'Police Station', description: 'Central Precinct', type: 'recent' },

        // Q
        { id: 'q1', label: 'Queens Plaza', description: 'Shopping District', type: 'recent' },
        { id: 'q2', label: 'Quality Inn', description: 'Airport Road', type: 'recent' },

        // R
        { id: 'r1', label: 'Railway Station', description: 'Central Terminus, Platform 1', type: 'recent' },
        { id: 'r2', label: 'Ritz Carlton', description: 'Valet Parking', type: 'work' },

        // S
        { id: 's1', label: 'Stadium', description: 'City Arena, Gate 4', type: 'favorite' },
        { id: 's2', label: 'Supermarket', description: 'Fresh Mart, Corner Street', type: 'recent' },
        { id: 's3', label: 'School', description: 'St. Mary\'s High School', type: 'work' },

        // T
        { id: 't1', label: 'Tech Park', description: 'Silicon Valley Hub', type: 'work' },
        { id: 't2', label: 'Town Hall', description: 'Civic Square', type: 'recent' },

        // U
        { id: 'u1', label: 'University Campus', description: 'Main Gate, Administration Block', type: 'work' },
        { id: 'u2', label: 'Union Station', description: 'Metro Interchange', type: 'recent' },

        // V
        { id: 'v1', label: 'Veterinary Clinic', description: 'Pet Care Center', type: 'recent' },
        { id: 'v2', label: 'Victoria Park', description: 'East Entrance', type: 'favorite' },

        // W
        { id: 'w1', label: 'World Trade Center', description: 'Tower 1, Lobby', type: 'work' },
        { id: 'w2', label: 'Westside Mall', description: 'Main Atrium', type: 'favorite' },

        // Y
        { id: 'y1', label: 'Yoga Studio', description: 'Inner Peace Center', type: 'favorite' },
        { id: 'y2', label: 'Youth Center', description: 'Community Hall', type: 'recent' },

        // Z
        { id: 'z1', label: 'Zoo', description: 'City Zoological Park, Main Gate', type: 'favorite' },
        { id: 'z2', label: 'Zen Garden', description: 'Meditation Park', type: 'favorite' },
    ];

    const filteredSuggestions = mockSuggestions.filter(s =>
        s.label.toLowerCase().includes(query.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6">
            <div className="w-full max-w-md space-y-8">
                <div className="text-center">
                    <h1 className="text-2xl font-bold text-slate-900">Search Component Demo</h1>
                    <p className="text-slate-500 mt-2">Try typing "Home", "Office", or use arrow keys.</p>
                </div>

                <div className="relative">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                        <input
                            className="w-full rounded-xl border border-slate-200 pl-10 pr-4 py-3 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                            placeholder="Where to?"
                            value={query}
                            onChange={(e) => {
                                setQuery(e.target.value);
                                setIsOpen(true);
                            }}
                            onFocus={() => setIsOpen(true)}
                            onBlur={() => setTimeout(() => setIsOpen(false), 200)} // Delay to allow click
                            onKeyDown={(e) => suggestionsRef.current?.handleKeyDown(e)}
                        />
                    </div>

                    <SearchSuggestions
                        ref={suggestionsRef}
                        query={query}
                        suggestions={filteredSuggestions}
                        isOpen={isOpen && filteredSuggestions.length > 0}
                        onSelect={(s) => {
                            setQuery(s.label);
                            setIsOpen(false);
                            alert(`Selected: ${s.label}`);
                        }}
                    />
                </div>

                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                    <h3 className="font-semibold text-slate-900 mb-2">Features to test:</h3>
                    <ul className="list-disc list-inside text-sm text-slate-600 space-y-1">
                        <li>Type to filter suggestions</li>
                        <li>Use <b>Arrow Up/Down</b> to navigate</li>
                        <li>Press <b>Enter</b> to select</li>
                        <li>Hover over items to see active state</li>
                        <li>Icons change based on suggestion type</li>
                    </ul>
                </div>
            </div>
        </div>
    );
}
