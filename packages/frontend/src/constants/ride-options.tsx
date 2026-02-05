import React from "react";
import { FaCar, FaGopuram, FaMapMarkedAlt, FaEdit, FaPlane, FaParking } from "react-icons/fa";
import { RideTypeOption } from "../types/ride";

export const RIDE_OPTIONS: RideTypeOption[] = [
    {
        label: "City Drive",
        icon: <FaCar />,
        description: "Daily city commute",
        detailedDescription: "Standard city driving service for your daily needs. Perfect for office commutes, shopping runs, or visiting friends within the city.",
        price: "₹99 / hr",
        features: ["Verified Driver", "City Route Expert", "On-Time Guarantee"],
        rating: "4.8 ★",
        experience: "5+ Yrs",
        eta: "10 mins",
        badge: "Popular"
    },
    {
        label: "Temple",
        icon: <FaGopuram />,
        description: "Pilgrimage special",
        detailedDescription: "Patient drivers for your spiritual journeys. Experienced with temple routes and waiting times during darshan.",
        price: "₹600 / 4hr",
        features: ["Respectful Behavior", "Temple Knowledge", "Patient Waiting"],
        rating: "4.9 ★",
        experience: "7+ Yrs",
        eta: "20 mins",
        badge: "Rated #1"
    },
    {
        label: "Outstation",
        icon: <FaPlane />,
        description: "Inter-city travel",
        detailedDescription: "Safe and experienced drivers for long-distance highway travel. Expert in night driving and ghat sections.",
        price: "₹1200 / day",
        features: ["Highway Expert", "Night Driving", "24/7 Support"],
        rating: "4.9 ★",
        experience: "10+ Yrs",
        eta: "1 hr",
        badge: "Trusted"
    },
    {
        label: "Valet",
        icon: <FaParking />,
        description: "Professional parking service",
        detailedDescription: "Expert valet drivers for hotels, events, and restaurants. Professional, well-groomed, and trained in luxury vehicle handling.",
        price: "₹200 / event",
        features: ["Event Professional", "Luxury Car Expert", "Dress Code Compliant"],
        rating: "5.0 ★",
        experience: "6+ Yrs",
        eta: "15 mins"
    },
    {
        label: "Custom",
        icon: <FaEdit />,
        description: "Tailored for you",
        detailedDescription: "Weddings, events, or specific requirements? Get a dedicated chauffeur who adapts to your schedule.",
        price: "Custom Quote",
        features: ["Event Specialist", "Luxury Experience", "Well Groomed"],
        rating: "5.0 ★",
        experience: "8+ Yrs",
        eta: "45 mins"
    }
];
