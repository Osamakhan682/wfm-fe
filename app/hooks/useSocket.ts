// hooks/useSocket.ts
import { useEffect } from 'react';
import { socket } from '@lib/socket';

export const useSocket = () => {
  useEffect(() => {
    const token = localStorage.getItem('token');

    if (!token) return;

    socket.auth = { token };
    socket.connect();

    return () => {  
      socket.disconnect();
    };
  }, []);
};