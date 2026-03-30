# Toast Notification System

This project implements a simple and customizable toast notification system for React applications. It allows you to display various types of notifications (success, error, warning, info) that automatically dismiss after a short period, providing unobtrusive user feedback.

## Features

- **Multiple Toast Types**: Easily display success, error, warning, and informational toasts.
- **Automatic Dismissal**: Toasts automatically fade out and disappear after a configurable duration.
- **Stackable Notifications**: New toasts appear on top of existing ones, creating a clean stack.
- **Customizable**: Leverages Tailwind CSS for easy styling and customization.
- **Context API**: Utilizes React's Context API for seamless toast management across your application.

## Technologies Used

- React.js
- JavaScript
- Tailwind CSS

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine.

### Prerequisites

Ensure you have Node.js and npm (Node Package Manager) installed on your system.

- [Node.js](https://nodejs.org/)

### Installation

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd toast-notification-system
    ```
    (Replace `<repository-url>` with the actual URL if this were a real repo)

2.  **Install dependencies:**
    ```bash
    npm install
    ```

### Running the Application

To start the development server:

```bash
npm start
```

The application will open in your browser, typically at `http://localhost:3000`.

## Usage

The `App.jsx` file demonstrates how to trigger different types of toasts using the `useToast` hook. You can integrate the `ToastProvider` into your application's root component (`main.jsx`) and then use the `useToast` hook in any functional component to display notifications.

```jsx
// Example in a component
import React from 'react';
import useToast from '../hooks/useToast';

function MyComponent() {
  const { addToast } = useToast();

  const handleShowSuccess = () => {
    addToast('Operation successful!', 'success');
  };

  const handleShowError = () => {
    addToast('Something went wrong.', 'error');
  };

  return (
    <div>
      <button onClick={handleShowSuccess}>Show Success Toast</button>
      <button onClick={handleShowError}>Show Error Toast</button>
    </div>
  );
}

export default MyComponent;
```
