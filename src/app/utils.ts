/* eslint-disable prettier/prettier */
// import SocketIOClient from 'socket.io-client';
import { io } from 'socket.io-client';

const connectionConfig = {
    transports: ['websocket'],
};

let url = 'https://api.krytonline.com'
// let url = 'http://localhost:3000'

export const socket = io(url, connectionConfig);