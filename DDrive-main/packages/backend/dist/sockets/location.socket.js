"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.locationSocket = void 0;
const locationSocket = (io) => {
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
exports.locationSocket = locationSocket;
