import { Request, Response } from 'express';
import { tripService } from '../services/tripService';
import mongoose from 'mongoose';

// --- PRICING LOGIC ---

const VEHICLE_RATES: Record<string, { base: number, perKm: number, perMin: number, label: string, desc: string }> = {
    'mini': { base: 30, perKm: 12, perMin: 1.5, label: 'Mini', desc: 'Cheapest, compact' },
    'sedan': { base: 50, perKm: 18, perMin: 2, label: 'Sedan', desc: 'Balanced & Comfortable' },
    'bike': { base: 20, perKm: 8, perMin: 1, label: 'Bike', desc: 'Fastest in traffic' },
    'auto': { base: 25, perKm: 10, perMin: 1.2, label: 'Auto', desc: 'Local commute' },
    'standard': { base: 50, perKm: 18, perMin: 2, label: 'Standard', desc: 'Balanced' },
    'premium': { base: 120, perKm: 35, perMin: 5, label: 'Premium', desc: 'Long distance / night' }
};

const getMultipliers = () => {
    const now = new Date();
    const hour = now.getHours();
    let timeMultiplier = 1.0;

    // Night Charge (10 PM - 6 AM)
    if (hour >= 22 || hour < 6) timeMultiplier = 1.5;
    // Rush Hour (8-11 AM, 5-8 PM)
    else if ((hour >= 8 && hour <= 11) || (hour >= 17 && hour <= 20)) timeMultiplier = 1.2;

    // Traffic (Simulated for MVP)
    const trafficMultiplier = 1.0 + (Math.random() * 0.2); // 1.0 - 1.2

    // Weather (Simulated)
    const weatherMultiplier = 1.0;

    return { timeMultiplier, trafficMultiplier, weatherMultiplier };
};

const deg2rad = (deg: number) => {
    return deg * (Math.PI / 180);
};

const getDistanceFromLatLonInKm = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const R = 6371; // Radius of the earth in km
    const dLat = deg2rad(lat2 - lat1);
    const dLon = deg2rad(lon2 - lon1);
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const d = R * c; // Distance in km
    return d;
};

// --- RIDE LIFECYCLE CONTROLLERS ---

export const createTrip = async (req: Request, res: Response) => {
    try {
        const { riderId, rider, pickup, dropoff, vehicleType, distance, ...rest } = req.body;
        const userId = (req as any).user?.id;
        const userRole = (req as any).user?.role;

        // --- 1. Re-Calculate Pricing (Security) ---
        let dist = parseFloat(distance) || 0;

        // Validating Coordinates from Frontend
        if (!pickup?.lat || !pickup?.lng || !dropoff?.lat || !dropoff?.lng) {
            return res.status(400).json({ error: 'Precise pickup and dropoff coordinates are required.' });
        }

        // Calculate distance if not provided or invalid
        if ((!dist || dist < 0.1)) {
            const pLat = parseFloat(pickup.lat);
            const pLng = parseFloat(pickup.lng);
            const dLat = parseFloat(dropoff.lat);
            const dLng = parseFloat(dropoff.lng);

            const straight = getDistanceFromLatLonInKm(pLat, pLng, dLat, dLng);
            // Add buffer for road network (approx 1.4x factor)
            dist = straight * 1.4;
            if (dist < 1) dist = 1;
        }

        const durMin = (dist / 25) * 60 + 5;
        const { timeMultiplier, trafficMultiplier, weatherMultiplier } = getMultipliers();
        const totalMultiplier = timeMultiplier * trafficMultiplier * weatherMultiplier;

        const rates = VEHICLE_RATES[vehicleType] || VEHICLE_RATES['standard'];

        const baseFare = rates.base;
        const distanceFare = dist * rates.perKm;
        const timeFare = durMin * rates.perMin;
        const subtotal = baseFare + distanceFare + timeFare;
        const finalPrice = Math.round(subtotal * totalMultiplier);

        const fareDetails = {
            baseFare,
            distanceFare: Math.round(distanceFare),
            timeFare: Math.round(timeFare),
            waitingFare: 0,
            surgeMultiplier: parseFloat(totalMultiplier.toFixed(2)),
            trafficLevel: trafficMultiplier > 1.1 ? 'moderate' : 'low',
            weatherCondition: 'clear',
            totalAmount: finalPrice
        };

        const riderIdFromAuth = userRole === 'admin' ? (rider || riderId || userId) : userId;

        if (!riderIdFromAuth) {
            return res.status(400).json({ error: 'Rider ID is required' });
        }

        const tripData = {
            rider: riderIdFromAuth,
            pickup: {
                ...pickup,
                lat: parseFloat(pickup.lat),
                lng: parseFloat(pickup.lng)
            },
            dropoff: {
                ...dropoff,
                lat: parseFloat(dropoff.lat),
                lng: parseFloat(dropoff.lng)
            },
            vehicleType,
            distance: dist,
            duration: Math.round(durMin),
            fare: finalPrice,
            fareDetails, // Store the breakdown
            ...rest
        };

        // Sanitize: vehicleId could be an empty string from frontend
        if (tripData.vehicleId === "") {
            delete (tripData as any).vehicleId;
        }

        const trip = await tripService.requestRide(tripData);
        res.status(201).json(trip);
    } catch (error: any) {
        console.error("Create Trip Error:", error);
        res.status(500).json({ error: error.message || 'Internal server error' });
    }
};

export const driverAcceptTrip = async (req: Request, res: Response) => {
    try {
        const { tripId } = req.params;
        const { driverInfo } = req.body;
        const driverId = (req as any).user?.id;
        const trip = await tripService.acceptRide(tripId, driverId, driverInfo);
        res.json(trip);
    } catch (error: any) {
        res.status(500).json({ error: error.message || 'Internal server error' });
    }
};

export const retryTrip = async (req: Request, res: Response) => {
    try {
        const { tripId } = req.params;
        const trip = await tripService.retryRide(tripId);
        res.json(trip);
    } catch (error: any) {
        res.status(500).json({ error: error.message || 'Internal server error' });
    }
};

export const rebookTrip = async (req: Request, res: Response) => {
    try {
        const { tripId } = req.params;
        const trip = await tripService.rebookRide(tripId);
        res.json(trip);
    } catch (error: any) {
        res.status(500).json({ error: error.message || 'Internal server error' });
    }
};

export const driverArrived = async (req: Request, res: Response) => {
    try {
        const { tripId } = req.params;
        const driverId = (req as any).user?.id;
        const trip = await tripService.driverArrived(tripId, driverId);
        res.json(trip);
    } catch (error: any) {
        res.status(500).json({ error: error.message || 'Internal server error' });
    }
};

export const startRide = async (req: Request, res: Response) => {
    try {
        const { tripId } = req.params;
        const { otp } = req.body;
        const driverId = (req as any).user?.id;
        const trip = await tripService.startRide(tripId, otp, driverId);
        res.json(trip);
    } catch (error: any) {
        res.status(400).json({ error: error.message || 'Invalid Request' });
    }
};

export const arrivedAtDestination = async (req: Request, res: Response) => {
    try {
        const { tripId } = req.params;
        const driverId = (req as any).user?.id;
        const trip = await tripService.arrivedAtDestination(tripId, driverId);
        res.json(trip);
    } catch (error: any) {
        res.status(500).json({ error: error.message || 'Internal server error' });
    }
};

export const initiatePayment = async (req: Request, res: Response) => {
    try {
        const { tripId } = req.params;
        const { amount, method } = req.body;
        const driverId = (req as any).user?.id;
        const trip = await tripService.initiatePayment(tripId, amount, method, driverId);
        res.json(trip);
    } catch (error: any) {
        res.status(500).json({ error: error.message || 'Internal server error' });
    }
};

export const confirmPayment = async (req: Request, res: Response) => {
    try {
        const { tripId } = req.params;
        const driverId = (req as any).user?.id;
        const trip = await tripService.confirmPayment(tripId, driverId);
        res.json(trip);
    } catch (error: any) {
        res.status(500).json({ error: error.message || 'Internal server error' });
    }
};

// --- QUERY & HELPERS ---

export const getTripById = async (req: Request, res: Response) => {
    try {
        const trip = await tripService.getTripById(req.params.tripId);
        if (!trip) return res.status(404).json({ error: 'Trip not found' });

        // Security Check: Only Rider, Driver or Admin can view
        const userId = (req as any).user?.id;
        const role = (req as any).user?.role;

        if (role !== 'admin' &&
            trip.rider.toString() !== userId &&
            trip.driver?.toString() !== userId) {
            return res.status(403).json({ error: 'Forbidden' });
        }

        res.json(trip);
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const getRiderTrips = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user?.id;
        const userRole = (req as any).user?.role;
        const targetId = req.params.riderId || userId;

        // Security: Prevent accessing other users' trips unless admin
        if (targetId !== userId && userRole !== 'admin') {
            return res.status(403).json({ error: 'Forbidden' });
        }

        let trips;
        if (userRole === 'driver') {
            trips = await tripService.getTripsByDriver(targetId);
        } else {
            trips = await tripService.getTripsByRider(targetId);
        }
        res.json(trips);
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const cancelTrip = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user?.id;
        const role = (req as any).user?.role;
        const { reason } = req.body;
        const trip = await tripService.cancelTrip(req.params.tripId, userId, role, reason);

        // Broadcast cancellation to all drivers and the trip room
        const io = tripService.io;
        if (io) {
            const payload = { tripId: req.params.tripId, rideId: req.params.tripId, cancelledBy: role };
            // Notify all drivers (in case multiple received the request)
            io.to('drivers').emit('RIDE_CANCELLED', payload);
            // Notify the specific trip room (rider's socket)
            io.to(`ride-${req.params.tripId}`).emit('RIDE_CANCELLED', payload);
            console.log(`[TripController] RIDE_CANCELLED emitted for trip ${req.params.tripId}`);
        }

        res.json(trip);
    } catch (error: any) {
        res.status(500).json({ error: error.message || 'Internal server error' });
    }
};

export const rateTrip = async (req: Request, res: Response) => {
    try {
        const { rating } = req.body;
        const userId = (req as any).user?.id;
        const trip = await tripService.rateTrip(req.params.tripId, rating, userId);
        res.json(trip);
    } catch (error: any) {
        res.status(500).json({ error: error.message || 'Internal server error' });
    }
};

export const getNearbyDrivers = async (req: Request, res: Response) => {
    try {
        const { lat, lng } = req.query;

        if (!lat || !lng) {
            return res.status(400).json({ error: 'Location coordinates required' });
        }

        const drivers = await tripService.getNearbyDrivers({
            lat: parseFloat(lat as string),
            lng: parseFloat(lng as string)
        });

        res.json(drivers);
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const getSystemState = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user?.id;
        const targetId = req.params.userId || userId;

        if (targetId !== userId && (req as any).user?.role !== 'admin') {
            return res.status(403).json({ error: 'Forbidden' });
        }

        const state = await tripService.getSystemState(targetId);
        res.json(state);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};

export const getUserTransactions = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user?.id;
        const targetId = req.params.userId || userId;

        if (targetId !== userId && (req as any).user?.role !== 'admin') {
            return res.status(403).json({ error: 'Forbidden' });
        }

        const transactions = await tripService.getTransactionsByUser(targetId);

        res.json(transactions);
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const getTransactionById = async (req: Request, res: Response) => {
    try {
        const txId = req.params.txId;
        const transaction = await tripService.getTransactionById(txId);

        if (!transaction) {
            return res.status(404).json({ error: 'Transaction not found' });
        }

        res.json(transaction);
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

// --- PDF & Export Handling ---

export const generateInvoice = async (req: Request, res: Response) => {
    try {
        const tripId = req.params.tripId;
        const trip = await tripService.getTripById(tripId);

        if (!trip) {
            return res.status(404).json({ error: 'Trip not found' });
        }

        const PDFDocument = require('pdfkit');
        const doc = new PDFDocument({ margin: 50 });

        res.setHeader('Content-disposition', `attachment; filename=invoice-${tripId}.pdf`);
        res.setHeader('Content-type', 'application/pdf');

        doc.pipe(res);

        // Header
        doc.fontSize(20).text('INVOICE', { align: 'right' });
        doc.fontSize(10).text(`Invoice ID: INV-${(trip as any)._id.toString().substring(0, 8).toUpperCase()}`, { align: 'right' });
        doc.text(`Date: ${new Date().toLocaleDateString()}`, { align: 'right' });
        doc.moveDown();

        // Branding
        doc.fontSize(20).fillColor('#1A3A86').text('D-DRIVE', 50, 50);
        doc.fontSize(10).fillColor('black').text('123 Tech Park, Hitech City', 50, 75);
        doc.text('Hyderabad, Telangana 500081', 50, 90);

        doc.strokeColor('#aaaaaa').lineWidth(1).moveTo(50, 140).lineTo(550, 140).stroke();
        doc.moveDown(2);

        // Trip Info
        const startY = 160;
        doc.fontSize(12).font('Helvetica-Bold').text('Trip Details', 50, startY);
        doc.fontSize(10).font('Helvetica');

        doc.text('Pickup:', 50, startY + 20).font('Helvetica-Bold').text(trip.pickup?.address || 'N/A', 120, startY + 20);
        doc.font('Helvetica').text('Dropoff:', 50, startY + 35).font('Helvetica-Bold').text(trip.dropoff?.address || 'N/A', 120, startY + 35);
        doc.font('Helvetica').text('Vehicle:', 350, startY + 20).font('Helvetica-Bold').text(trip.vehicleType || 'N/A', 400, startY + 20);

        // Financials Box
        const tableTop = 250;
        doc.rect(50, tableTop, 500, 20).fill('#f3f4f6');
        doc.fillColor('black').fontSize(10).font('Helvetica-Bold').text('Description', 60, tableTop + 5);
        doc.text('Amount', 450, tableTop + 5, { align: 'right', width: 90 });

        doc.font('Helvetica').fontSize(10);
        let y = tableTop + 30;

        const fare = trip.fare || 0;
        const baseFare = fare * 0.8;
        const tax = fare * 0.2;

        doc.text(`Ride Fare (${trip.distance || 0} km)`, 60, y);
        doc.text(`₹${baseFare.toFixed(2)}`, 450, y, { align: 'right', width: 90 });
        y += 20;

        doc.text('Taxes & Fees', 60, y);
        doc.text(`₹${tax.toFixed(2)}`, 450, y, { align: 'right', width: 90 });
        y += 20;

        doc.strokeColor('#aaaaaa').lineWidth(0.5).moveTo(50, y + 10).lineTo(550, y + 10).stroke();
        y += 20;

        doc.fontSize(12).font('Helvetica-Bold').text('Total', 350, y);
        doc.text(`₹${fare.toFixed(2)}`, 450, y, { align: 'right', width: 90 });

        doc.fontSize(10).font('Helvetica').fillColor('#666666');
        doc.text('Thank you for riding with D-Drive.', 50, 700, { align: 'center', width: 500 });

        doc.end();

    } catch (error) {
        console.error('Invoice error:', error);
        // If headers/partial response sent, we can't really recover with a clean JSON 
        if (!res.headersSent) {
            res.status(500).json({ error: 'Could not generate invoice' });
        } else {
            res.end();
        }
    }
};

export const exportTrips = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user?.id;
        const userRole = (req as any).user?.role;
        const targetId = req.params.riderId || userId;

        if (targetId !== userId && userRole !== 'admin') {
            return res.status(403).json({ error: 'Forbidden' });
        }

        const format = req.query.format as string || 'csv';
        let trips;
        if (userRole === 'driver') {
            trips = await tripService.getTripsByDriver(targetId);
        } else {
            trips = await tripService.getTripsByRider(targetId);
        }

        if (format === 'csv' || format === 'excel') {
            // PROFESSIONAL CSV
            const csvRows = [
                ['Trip ID', 'Date', 'Time', 'Pickup Location', 'Dropoff Location', 'Vehicle', 'Driver', 'Status', 'Fare (INR)'].join(','),
                ...trips.map(trip => {
                    const dateObj = new Date(trip.createdAt);
                    const pickupAddr = trip.pickup?.address || 'N/A';
                    const dropoffAddr = trip.dropoff?.address || 'N/A';
                    const driver = trip.driver as any;
                    return [
                        (trip as any)._id,
                        dateObj.toLocaleDateString(),
                        dateObj.toLocaleTimeString(),
                        `"${pickupAddr.replace(/"/g, '""')}"`,
                        `"${dropoffAddr.replace(/"/g, '""')}"`,
                        trip.vehicleType,
                        driver ? `"${driver.name}"` : '"N/A"',
                        trip.status,
                        (trip.fare || 0).toFixed(2)
                    ].join(',');
                })
            ];

            res.setHeader('Content-disposition', `attachment; filename=d-drive-history.csv`);
            res.setHeader('Content-type', 'text/csv');
            res.send(csvRows.join('\n'));

        } else if (format === 'pdf') {
            // PROFESSIONAL PDF REPORT
            const PDFDocument = require('pdfkit');
            const doc = new PDFDocument({ margin: 30, size: 'A4' });

            res.setHeader('Content-disposition', `attachment; filename=d-drive-history.pdf`);
            res.setHeader('Content-type', 'application/pdf');

            doc.pipe(res);

            // Report Header
            doc.fontSize(24).fillColor('#1A3A86').text('D-DRIVE', { align: 'center' });
            doc.fontSize(14).fillColor('black').text('Trip History Statement', { align: 'center' });
            doc.fontSize(10).text(`Generated on: ${new Date().toLocaleString()}`, { align: 'center' });
            doc.moveDown(2);

            // Summary
            const totalTrips = trips.length;
            const totalSpent = trips.reduce((sum, t) => sum + (t.fare || 0), 0);

            doc.fontSize(12).font('Helvetica-Bold').text('Summary');
            doc.fontSize(10).font('Helvetica');
            doc.text(`Total Trips: ${totalTrips}`);
            doc.text(`Total Spent: ₹${totalSpent.toFixed(2)}`);
            doc.moveDown(2);

            // Table Header
            const headers = ['Date', 'Pickup', 'Dropoff', 'Status', 'Fare'];
            const startX = 30;
            let currentY = doc.y;
            const colWidths = [80, 160, 160, 70, 60];

            doc.fontSize(10).font('Helvetica-Bold');
            let currentX = startX;
            headers.forEach((h, i) => {
                doc.text(h, currentX, currentY, { width: colWidths[i], align: 'left' });
                currentX += colWidths[i];
            });

            // Draw header line
            currentY += 15;
            doc.moveTo(startX, currentY).lineTo(startX + 530, currentY).stroke();
            currentY += 10;

            // Table Rows
            doc.font('Helvetica').fontSize(9);
            trips.forEach((trip) => {
                // Check page break
                if (currentY > 750) {
                    doc.addPage();
                    currentY = 50;
                }

                currentX = startX;
                const dateStr = new Date(trip.createdAt).toLocaleDateString();

                doc.text(dateStr, currentX, currentY, { width: colWidths[0] });
                currentX += colWidths[0];

                doc.text(trip.pickup?.address || 'N/A', currentX, currentY, { width: colWidths[1] - 10, lineBreak: false, ellipsis: true });
                currentX += colWidths[1];

                doc.text(trip.dropoff?.address || 'N/A', currentX, currentY, { width: colWidths[2] - 10, lineBreak: false, ellipsis: true });
                currentX += colWidths[2];

                doc.text(trip.status, currentX, currentY, { width: colWidths[3] });
                currentX += colWidths[3];

                doc.text(`₹${trip.fare || 0}`, currentX, currentY, { width: colWidths[4], align: 'right' });

                currentY += 20; // Row height
            });

            doc.end();

        } else if (format === 'doc') {
            // PROFESSIONAL DOC (HTML-based for Word compatibility)
            // This technique creates a file Word opens as a native document with tables
            const totalSpent = trips.reduce((sum, t) => sum + (t.fare || 0), 0);

            const htmlContent = `
                <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
                <head><meta charset='utf-8'><title>Trip History</title>
                <style>
                    body { font-family: 'Arial', sans-serif; }
                    .header { text-align: center; color: #1A3A86; }
                    table { border-collapse: collapse; width: 100%; margin-top: 20px; }
                    th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
                    th { background-color: #f2f2f2; font-weight: bold; }
                    .summary { margin: 20px 0; padding: 10px; background: #f9f9f9; border: 1px solid #eee; }
                </style>
                </head>
                <body>
                    <div class="header">
                        <h1>D-DRIVE</h1>
                        <h3>Trip History Statement</h3>
                        <p>Generated on: ${new Date().toLocaleString()}</p>
                    </div>
                    
                    <div class="summary">
                        <p><strong>Total Trips:</strong> ${trips.length}</p>
                        <p><strong>Total Spent:</strong> ₹${totalSpent.toFixed(2)}</p>
                    </div>

                    <table>
                        <thead>
                            <tr>
                                <th>Date</th>
                                <th>Pickup</th>
                                <th>Dropoff</th>
                                <th>Vehicle</th>
                                <th>Status</th>
                                <th>Fare (INR)</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${trips.map(t => `
                                <tr>
                                    <td>${new Date(t.createdAt).toLocaleDateString()}</td>
                                    <td>${t.pickup?.address || 'N/A'}</td>
                                    <td>${t.dropoff?.address || 'N/A'}</td>
                                    <td>${t.vehicleType}</td>
                                    <td>${t.status}</td>
                                    <td>₹${(t.fare || 0).toFixed(2)}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                    <br/>
                    <p style="text-align: center; color: #666; font-size: 10px;">Thank you for choosing D-Drive.</p>
                </body>
                </html>
            `;

            res.setHeader('Content-disposition', `attachment; filename=d-drive-history.doc`);
            res.setHeader('Content-type', 'application/vnd.ms-word');
            res.send(htmlContent);

        } else {
            res.status(400).json({ error: 'Unsupported format' });
        }
    } catch (error) {
        console.error('Export error:', error);
        res.status(500).json({ error: 'Export failed' });
    }
};






/* const getMultipliers = () => {
    const now = new Date();
    const hour = now.getHours();
    let timeMultiplier = 1.0;
 
    // Night Charge (10 PM - 6 AM)
    if (hour >= 22 || hour < 6) timeMultiplier = 1.5;
    // Rush Hour (8-11 AM, 5-8 PM)
    else if ((hour >= 8 && hour <= 11) || (hour >= 17 && hour <= 20)) timeMultiplier = 1.2;
 
    // Traffic (Simulated for MVP)
    const trafficMultiplier = 1.0 + (Math.random() * 0.2); // 1.0 - 1.2
 
    // Weather (Simulated)
    const weatherMultiplier = 1.0;
 
    return { timeMultiplier, trafficMultiplier, weatherMultiplier };
}; */

export const getEstimate = async (req: Request, res: Response) => {
    try {
        const { pickupCoords, dropoffCoords } = req.body;
        let distanceVal = 5;

        if (pickupCoords && dropoffCoords && pickupCoords.lat && dropoffCoords.lat) {
            const straightDist = getDistanceFromLatLonInKm(
                pickupCoords.lat, pickupCoords.lng,
                dropoffCoords.lat, dropoffCoords.lng
            );
            distanceVal = straightDist * 1.4; // 40% buffer for road
            if (distanceVal < 1) distanceVal = 1;
        }

        const durationVal = Math.round((distanceVal / 25) * 60 + 5); // 25km/h avg

        res.json({
            distance: `${distanceVal.toFixed(1)} km`,
            duration: `${durationVal} mins`,
            rawDistance: distanceVal,
            rawDuration: durationVal
        });
    } catch (error) {
        res.status(500).json({ error: 'Failed' });
    }
};

export const getQuote = async (req: Request, res: Response) => {
    try {
        const { distance } = req.body;
        const distKm = parseFloat(distance) || 5;
        // Estimate duration if not provided
        const durMin = (distKm / 25) * 60 + 5;

        const { timeMultiplier, trafficMultiplier, weatherMultiplier } = getMultipliers();
        const totalMultiplier = timeMultiplier * trafficMultiplier * weatherMultiplier;

        const quotes = Object.keys(VEHICLE_RATES).map(type => {
            const rates = VEHICLE_RATES[type];
            const baseFare = rates.base;
            const distanceFare = distKm * rates.perKm;
            const timeFare = durMin * rates.perMin;

            const subtotal = baseFare + distanceFare + timeFare;
            const finalPrice = Math.round(subtotal * totalMultiplier);

            return {
                id: type,
                name: rates.label,
                price: finalPrice,
                time: `${Math.round(durMin)} min`,
                desc: rates.desc,
                fareDetails: {
                    baseFare,
                    distanceFare: Math.round(distanceFare),
                    timeFare: Math.round(timeFare),
                    surgeMultiplier: parseFloat(totalMultiplier.toFixed(2)),
                    trafficLevel: trafficMultiplier > 1.1 ? 'moderate' : 'low',
                    totalAmount: finalPrice
                }
            };
        });

        res.json({ quotes });
    } catch (error) {
        console.error("Quote Error:", error);
        res.status(500).json({ error: 'Failed to get quotes' });
    }
};
