# Real-Time Chat Application

A modern, full-stack real-time chat application built with React and Node.js. This project demonstrates real-time bidirectional communication using Socket.IO.

## Features

- **Real-Time Messaging**: Instant message delivery using WebSocket connections
- **Modern UI**: Built with React and Vite for a fast, responsive user experience
- **Full-Stack**: Complete client and server implementation
- **Cross-Platform**: Works on any modern web browser

## Tech Stack

### Frontend
- **React 19** - UI framework
- **Vite** - Fast build tool and dev server
- **Socket.IO Client** - Real-time communication client
- **CSS3** - Styling

### Backend
- **Node.js** - JavaScript runtime
- **Express 5** - Web server framework
- **Socket.IO** - Real-time bidirectional communication
- **CORS** - Cross-Origin Resource Sharing

## Project Structure

```
real-time-chat/
├── real-time-chat/          # Frontend React application
│   ├── src/
│   │   ├── App.jsx          # Main React component
│   │   ├── main.jsx         # React entry point
│   │   └── assets/          # Static assets
│   ├── public/              # Public static files
│   ├── index.html           # HTML entry point
│   ├── vite.config.js       # Vite configuration
│   ├── eslint.config.js     # ESLint configuration
│   └── package.json         # Frontend dependencies
├── server/                  # Backend Node.js server
│   ├── index.js             # Server entry point
│   └── package.json         # Backend dependencies
└── package.json             # Root configuration with scripts
```

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Lengyang1/real-time-chat.git
cd real-time-chat
```

2. Install root dependencies:
```bash
npm install
```

### Running the Application

#### Development Mode
Start both the frontend and backend servers in parallel:

```bash
# Terminal 1: Start the backend server
npm run server

# Terminal 2: Start the frontend development server
npm run dev
```

The frontend will be available at `http://localhost:5173` (or your configured Vite port).
The backend server will run on `http://localhost:3000` (or your configured Express port).

#### Production Build
Build the frontend for production:
```bash
npm run build
```

### Available Scripts

- `npm run dev` - Start frontend development server
- `npm run build` - Build frontend for production
- `npm run server` - Start the backend server
- `npm run lint` - Run ESLint to check code quality

## How It Works

1. **Client Connection**: When a user opens the application, Socket.IO establishes a WebSocket connection to the server
2. **Message Broadcasting**: Messages sent by a user are received by the server and broadcasted to all connected clients
3. **Real-Time Updates**: Connected clients receive messages instantly without page refresh

## Configuration

### Frontend (Vite)
- Development server runs on port 5173
- Configure Socket.IO connection in `src/App.jsx`

### Backend (Express + Socket.IO)
- Express server runs on port 3000
- CORS enabled for development
- Socket.IO configured for real-time communication

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the ISC License.

## Author

Lengyang1

## Support

For issues, questions, or suggestions, please open an issue on GitHub.
