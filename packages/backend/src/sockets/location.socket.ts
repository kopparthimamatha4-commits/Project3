import { Server } from 'socket.io';

export const locationSocket = (io: Server) => {
    io.on('connection', (socket) => {
        console.log('New client connected', socket.id);

        socket.on('updateLocation', (data) => {
            console.log('Location update', data);
            // Broadcast to relevant parties
        });

        socket.on('disconnect', () => {
            console.log('Client disconnected', socket.id);
        });
    });
};
