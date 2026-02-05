import { ReactNode } from "react";

export interface RideTypeOption {
    label: string;
    icon: ReactNode;
    description: string;
    detailedDescription: string;
    price: string;
    features: string[];
    rating: string;
    experience: string;
    eta: string;
    badge?: string;
}
