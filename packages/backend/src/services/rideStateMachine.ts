import Trip, { ITrip } from '../models/Trip';
import { Server as SocketIOServer } from 'socket.io';

export class RideStateMachine {
    private static io: SocketIOServer | null = null;

    // Valid state transitions
    private static VALID_TRANSITIONS: Record<string, string[]> = {
        'REQUESTED': ['DRIVER_ACCEPTED', 'EXPIRED', 'CANCELLED'],
        'DRIVER_ACCEPTED': ['DRIVER_ON_THE_WAY', 'DRIVER_ARRIVED', 'CANCELLED'],
        'DRIVER_ON_THE_WAY': ['DRIVER_ARRIVED', 'CANCELLED'],
        'DRIVER_ARRIVED': ['RIDE_STARTED', 'CANCELLED'],
        'RIDE_STARTED': ['ARRIVED_AT_DESTINATION', 'CANCELLED'],
        'ARRIVED_AT_DESTINATION': ['RIDE_COMPLETED', 'CANCELLED'],
        'RIDE_COMPLETED': ['PAYMENT_COMPLETED'],
        'PAYMENT_COMPLETED': [],
        'CANCELLED': [],
        'EXPIRED': []
    };

    /**
     * Set Socket.IO instance for real-time updates
     */
    static setSocket(socketIO: SocketIOServer) {
        this.io = socketIO;
        console.log('[StateMachine] Socket.IO instance set');
    }

    /**
     * Transition a ride to a new status
     */
    static async transition(
        rideId: string,
        newStatus: string,
        metadata?: any
    ): Promise<ITrip> {
        console.log('[StateMachine] ===== TRANSITION REQUESTED =====');
        console.log('[StateMachine] Ride ID:', rideId);
        console.log('[StateMachine] New Status:', newStatus);
        console.log('[StateMachine] Metadata:', metadata);

        const ride = await Trip.findById(rideId).populate('rider', 'name email phone');
        if (!ride) {
            console.error('[StateMachine] Ride not found:', rideId);
            throw new Error('Ride not found');
        }

        const currentStatus = ride.status;
        console.log('[StateMachine] Current Status:', currentStatus);

        // Validate transition
        if (!this.isValidTransition(currentStatus, newStatus)) {
            console.error('[StateMachine] Invalid transition:', {
                from: currentStatus,
                to: newStatus,
                allowed: this.VALID_TRANSITIONS[currentStatus]
            });
            throw new Error(
                `Invalid transition from ${currentStatus} to ${newStatus}. ` +
                `Allowed transitions: ${this.VALID_TRANSITIONS[currentStatus]?.join(', ') || 'none'}`
            );
        }

        // Update ride status
        ride.status = newStatus as any;

        // Add timeline entry
        if (!ride.timeline) ride.timeline = [];
        ride.timeline.push({
            status: newStatus,
            timestamp: new Date(),
            metadata
        });

        await ride.save();

        console.log('[StateMachine] Transition successful:', {
            from: currentStatus,
            to: newStatus,
            rideId,
            timelineLength: ride.timeline.length
        });

        // Emit real-time update
        this.emitStatusUpdate(ride);

        console.log('[StateMachine] ===== TRANSITION COMPLETE =====');
        return ride;
    }

    /**
     * Check if a transition is valid
     */
    static isValidTransition(from: string, to: string): boolean {
        const validNextStates = this.VALID_TRANSITIONS[from] || [];
        const isValid = validNextStates.includes(to);

        console.log('[StateMachine] Transition validation:', {
            from,
            to,
            validNextStates,
            isValid
        });

        return isValid;
    }

    /**
     * Emit status update to all parties
     */
    static emitStatusUpdate(ride: ITrip) {
        if (!this.io) {
            console.warn('[StateMachine] Socket.IO not initialized, skipping emit');
            return;
        }

        const roomId = `ride-${ride._id}`;
        const event = `RIDE_STATUS_${ride.status}`;

        console.log('[StateMachine] Emitting status update:', {
            room: roomId,
            event,
            status: ride.status
        });

        // Emit generic status update
        this.io.to(roomId).emit('RIDE_STATUS_UPDATE', {
            rideId: ride._id,
            status: ride.status,
            timeline: ride.timeline,
            timestamp: new Date().toISOString()
        });

        // Emit specific status event
        this.io.to(roomId).emit(event, {
            ride: ride.toObject(),
            timestamp: new Date().toISOString()
        });

        console.log('[StateMachine] Status update emitted successfully');
    }

    /**
     * Get current status of a ride
     */
    static async getCurrentStatus(rideId: string): Promise<string> {
        const ride = await Trip.findById(rideId).select('status');
        if (!ride) throw new Error('Ride not found');
        return ride.status;
    }

    /**
     * Get timeline of a ride
     */
    static async getTimeline(rideId: string) {
        const ride = await Trip.findById(rideId).select('timeline');
        if (!ride) throw new Error('Ride not found');
        return ride.timeline || [];
    }

    /**
     * Check if ride is in an active state
     */
    static isActiveState(status: string): boolean {
        const activeStates = [
            'REQUESTED',
            'DRIVER_ACCEPTED',
            'DRIVER_ON_THE_WAY',
            'DRIVER_ARRIVED',
            'RIDE_STARTED',
            'ARRIVED_AT_DESTINATION'
        ];
        return activeStates.includes(status);
    }

    /**
     * Check if ride is in a terminal state
     */
    static isTerminalState(status: string): boolean {
        const terminalStates = ['RIDE_COMPLETED', 'PAYMENT_COMPLETED', 'CANCELLED', 'EXPIRED'];
        return terminalStates.includes(status);
    }

    /**
     * Get all possible next states for current status
     */
    static getNextStates(currentStatus: string): string[] {
        return this.VALID_TRANSITIONS[currentStatus] || [];
    }
}
