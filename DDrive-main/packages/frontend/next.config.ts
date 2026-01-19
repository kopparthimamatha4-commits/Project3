import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
    outputFileTracingRoot: path.join(__dirname, '../../'),
    env: {
        Rider_App_Google_Maps_API_Key: process.env.Rider_App_Google_Maps_API_Key,
    },
};

export default nextConfig;
