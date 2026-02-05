<<<<<<< HEAD
import { DriverLayout } from '@/components/driver/layout/DriverLayout';

export default function IncomingRequests() {
    return (
        <div className="h-full overflow-y-auto bg-slate-50 dark:bg-slate-950 p-4">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Incoming Requests</h1>
        </div>
    );
}

IncomingRequests.getLayout = function getLayout(page: React.ReactElement) {
    return <DriverLayout>{page}</DriverLayout>;
};
=======
import React from 'react';

export default function IncomingRequests() {
    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold">Incoming Requests</h1>
        </div>
    );
}
>>>>>>> origin/feature/all-ui-updates
