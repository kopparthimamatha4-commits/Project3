import app from './app';
import { createServer } from 'http';
import { Server } from 'socket.io';
import { locationSocket } from './sockets/location.socket';
import { config } from './config';

const server = createServer(app);
const io = new Server(server, {
    cors: {
        origin: '*',
    },
});

locationSocket(io);

const PORT = config.port || 4000;

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
