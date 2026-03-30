import React from 'react';
import useToast from './hooks/useToast';

function App() {
  const { addToast } = useToast();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      <h1 className="text-4xl font-bold mb-8 text-gray-800">Toast Notification System</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <button
          onClick={() => addToast('This is a success message!', 'success')}
          className="px-6 py-3 bg-green-500 text-white font-semibold rounded-lg shadow-md hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-opacity-75 transition-all duration-200"
        >
          Show Success Toast
        </button>
        <button
          onClick={() => addToast('Oops! Something went wrong.', 'error')}
          className="px-6 py-3 bg-red-500 text-white font-semibold rounded-lg shadow-md hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-opacity-75 transition-all duration-200"
        >
          Show Error Toast
        </button>
        <button
          onClick={() => addToast('Be careful, something might happen.', 'warning')}
          className="px-6 py-3 bg-yellow-500 text-gray-900 font-semibold rounded-lg shadow-md hover:bg-yellow-600 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:ring-opacity-75 transition-all duration-200"
        >
          Show Warning Toast
        </button>
        <button
          onClick={() => addToast('Here is some general information.', 'info')}
          className="px-6 py-3 bg-blue-500 text-white font-semibold rounded-lg shadow-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75 transition-all duration-200"
        >
          Show Info Toast
        </button>
        <button
          onClick={() => addToast('A very long message that demonstrates how text wraps within the toast notification. This message is intentionally extended to test the layout and responsiveness of the toast component.', 'info', 8000)}
          className="col-span-full px-6 py-3 bg-purple-500 text-white font-semibold rounded-lg shadow-md hover:bg-purple-600 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-opacity-75 transition-all duration-200"
        >
          Show Long Info Toast
        </button>
      </div>
    </div>
  );
}

export default App;
