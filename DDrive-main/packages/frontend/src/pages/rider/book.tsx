import React, { useEffect } from 'react';
import { useRouter } from 'next/router';

export default function BookRide() {
    const router = useRouter();

    useEffect(() => {
        router.push('/rider/dashboard?mode=booking');
    }, [router]);

    return null;
}
