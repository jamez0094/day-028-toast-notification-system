import React, { createContext, useState, useCallback } from 'react';
import ToastContainer from '../components/ToastContainer';

export const ToastContext = createContext();

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);
  const [nextId, setNextId] = useState(0);

  const addToast = useCallback((message, type = 'info', duration = 3000) => {
    const id = nextId;
    setNextId(prevId => prevId + 1);

    setToasts((prevToasts) => [...prevToasts, { id, message, type, duration }]);
  }, [nextId]);

  const dismissToast = useCallback((id) => {
    setToasts((prevToasts) => prevToasts.filter((toast) => toast.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </ToastContext.Provider>
  );
};
