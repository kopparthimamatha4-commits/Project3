import { io, Socket } from 'socket.io-client';

const SOCKET_URL = process.env.NEXT_PUBLIC_API_URL?.replace('/api', '') || 'http://127.0.0.1:4001';

class SocketService {
    private socket: Socket | null = null;

    connect() {
        if (!this.socket) {
            let token = null;
            if (typeof window !== 'undefined') {
                const path = window.location.pathname;
                let role = null;
                if (path.startsWith('/driver')) role = 'driver';
                else if (path.startsWith('/rider')) role = 'rider';
                else if (path.startsWith('/admin')) role = 'admin';

                if (role) {
                    token = localStorage.getItem(`${role}_token`);
                }
                if (!token) {
                    token = localStorage.getItem('token');
                }
            }

            this.socket = io(SOCKET_URL, {
                transports: ['websocket'],
                autoConnect: true,
                reconnection: true,
                auth: {
                    token
                }
            });

            this.socket.on('connect', () => {
                console.log('✅ Socket Connected:', this.socket?.id);
            });

            this.socket.on('disconnect', () => {
                console.log('❌ Socket Disconnected');
            });
        }
        return this.socket;
    }

    getSocket() {
        if (!this.socket) {
            return this.connect();
        }
        return this.socket;
    }

    disconnect() {
        if (this.socket) {
            this.socket.disconnect();
            this.socket = null;
        }
    }

    // Convenience method to join a specific room (e.g., ride-123)
    joinRoom(room: string) {
        if (this.socket) {
            this.socket.emit('join-ride', room);
        }
    }
}

export const socketService = new SocketService();
