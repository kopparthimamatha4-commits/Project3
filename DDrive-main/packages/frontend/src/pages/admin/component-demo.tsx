import React, { useState } from 'react';
import Head from 'next/head';
import { User, Mail, Calendar, MapPin, Briefcase, Car } from 'lucide-react';
import { Select } from '@/components/ui/Select';
import { DatePicker } from '@/components/ui/DatePicker';
import { RadioGroup } from '@/components/ui/RadioGroup';
import { CheckboxGroup } from '@/components/ui/CheckboxGroup';
import { Button } from '@/components/ui/Button';

export default function ComponentDemoPage() {
    // State for controlled inputs
    const [city, setCity] = useState('bangalore');
    const [date, setDate] = useState('');
    const [vehicleType, setVehicleType] = useState('sedan');
    const [amenities, setAmenities] = useState<string[]>(['ac']);

    // Mock Options
    const CITIES = [
        { value: 'bangalore', label: 'Bangalore' },
        { value: 'mumbai', label: 'Mumbai' },
        { value: 'delhi', label: 'Delhi' },
        { value: 'chennai', label: 'Chennai' },
    ];

    const VEHICLES = [
        { value: 'mini', label: 'Mini', description: 'Compact & comfy, perfect for 2' },
        { value: 'sedan', label: 'Sedan', description: 'Spacious ride for your family' },
        { value: 'suv', label: 'SUV', description: 'Extra legroom & luggage space' },
    ];

    const AMENITIES = [
        { value: 'ac', label: 'Air Conditioning', description: 'Stay cool during your ride' },
        { value: 'wifi', label: 'Free Wi-Fi', description: 'Stay connected on the go' },
        { value: 'screen', label: 'Entertainment Screen', description: 'Watch movies while you travel' },
    ];

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert(JSON.stringify({ city, date, vehicleType, amenities }, null, 2));
    };

    return (
        <div className="min-h-screen bg-slate-50 p-8 font-sans">
            <Head>
                <title>UI Components | D-Drive Design System</title>
            </Head>

            <div className="max-w-3xl mx-auto space-y-8">

                {/* Header */}
                <div className="text-center space-y-2">
                    <h1 className="text-3xl font-bold text-slate-900">Form Components Library</h1>
                    <p className="text-slate-500">Reusable UI elements following the D-Drive Design System</p>
                </div>

                {/* Showcase Form */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
                    <form onSubmit={handleSubmit} className="space-y-8">

                        {/* Section 1: Inputs & Selects */}
                        <div className="space-y-6">
                            <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-2">Basic Inputs</h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <Select
                                    label="Select City"
                                    icon={MapPin}
                                    options={CITIES}
                                    value={city}
                                    onChange={(e) => setCity(e.target.value)}
                                />

                                <DatePicker
                                    label="Trip Date"
                                    value={date}
                                    onChange={(e) => setDate(e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Section 2: Selection Groups */}
                        <div className="space-y-6">
                            <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-2">Selection Controls</h2>

                            <div className="space-y-6">
                                <RadioGroup
                                    label="Choose Vehicle Type"
                                    options={VEHICLES}
                                    value={vehicleType}
                                    onChange={setVehicleType}
                                    name="vehicle-type"
                                    className="grid-cols-1"
                                />

                                <CheckboxGroup
                                    label="Additional Amenities"
                                    options={AMENITIES}
                                    selectedValues={amenities}
                                    onChange={setAmenities}
                                />
                            </div>
                        </div>

                        {/* Action */}
                        <div className="pt-4 flex justify-end">
                            <Button type="submit" className="bg-[#1A3A86] text-white hover:bg-[#152e6b] shadow-md px-8 py-3 rounded-xl font-bold">
                                See Output (JSON)
                            </Button>
                        </div>

                    </form>
                </div>



            </div>
        </div>
    );
}
