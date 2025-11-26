import { useEffect, useState } from 'react';

export function useSocket() {
    const [isConnected, setIsConnected] = useState(false);

    useEffect(() => {
        // Initialize socket connection
        setIsConnected(true);
        return () => {
            // Cleanup
        };
    }, []);

    return { isConnected };
}
