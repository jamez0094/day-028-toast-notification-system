import React, { useEffect, useState } from 'react';

const Toast = ({ id, message, type, onDismiss, duration = 3000 }) => {
  const [isVisible, setIsVisible] = useState(false);

  const typeClasses = {
    success: 'bg-green-500 border-green-700',
    error: 'bg-red-500 border-red-700',
    warning: 'bg-yellow-500 text-gray-900 border-yellow-700',
    info: 'bg-blue-500 border-blue-700',
  };

  const icon = {
    success: '✔',
    error: '✖',
    warning: '⚠',
    info: 'ℹ',
  };

  useEffect(() => {
    // Appear animation
    setIsVisible(true);

    const timer = setTimeout(() => {
      // Disappear animation before actual dismiss
      setIsVisible(false);
      // Actual dismiss after animation
      const dismissTimer = setTimeout(() => onDismiss(id), 300);
      return () => clearTimeout(dismissTimer);
    }, duration);

    return () => clearTimeout(timer);
  }, [id, onDismiss, duration]);

  return (
    <div
      className={`relative flex items-start gap-2 p-4 rounded-lg shadow-lg text-white border-b-4 transition-all duration-300 transform
        ${typeClasses[type] || typeClasses.info}
        ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'}
      `}
      style={{ minWidth: '250px', maxWidth: '350px' }}
    >
      <span className="text-xl mt-0.5">{icon[type] || icon.info}</span>
      <p className="flex-grow text-sm leading-relaxed pr-6 break-words">
        {message}
      </p>
      <button
        onClick={() => setIsVisible(false) && setTimeout(() => onDismiss(id), 300)} // Allow immediate dismiss with animation
        className="absolute top-2 right-2 text-white/70 hover:text-white transition-colors duration-200"
        aria-label="Dismiss notification"
      >
        ✕
      </button>
    </div>
  );
};

export default Toast;
