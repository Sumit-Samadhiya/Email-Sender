# SmtpMail - Web-based Email Client

A modern web-based email client built with React and Vite for the frontend, and Node.js for the backend. Send and manage emails directly through your browser using SMTP protocol.

## Features

- 📧 Send emails via SMTP
- 🎨 Modern, responsive UI built with React
- ⚡ Fast development with Vite and HMR
- 🔧 Lightweight Node.js backend
- 📁 File upload support
- 🎯 Easy-to-use interface

## Tech Stack

### Frontend
- **React** - UI library
- **Vite** - Build tool and dev server
- **ESLint** - Code quality

### Backend
- **Node.js** - Runtime
- **Express.js** - Web framework (expected)
- **SMTP** - Email protocol

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn package manager
- SMTP server credentials

## Installation

### 1. Clone the repository
```bash
git clone <repository-url>
cd Smtpmai-main
```

### 2. Install Frontend dependencies
```bash
cd Frontend
npm install
```

### 3. Install Backend dependencies
```bash
cd ../Backend
npm install
```

## Configuration

### Backend Setup
Create a `.env` file in the Backend folder with your SMTP configuration:
```
SMTP_HOST=your_smtp_host
SMTP_PORT=your_smtp_port
SMTP_USER=your_email
SMTP_PASS=your_password
```

### Frontend Setup
Configure API endpoint in your frontend environment if needed.

## Running the Application

### Start the Backend
```bash
cd Backend
npm start
```
The backend will run on `http://localhost:5000` (or configured port)

### Start the Frontend (Development)
```bash
cd Frontend
npm run dev
```
The frontend will be available at `http://localhost:5173`

### Build for Production
```bash
cd Frontend
npm run build
```

## Project Structure

```
Smtpmai-main/
├── Frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   ├── vite.config.js
│   └── index.html
├── Backend/
│   ├── config/
│   ├── uploads/
│   ├── index.js
│   └── package.json
└── README.md
```

## Usage

1. Start both frontend and backend servers
2. Open your browser and navigate to the frontend URL
3. Enter your SMTP credentials
4. Compose and send emails

## Contributing

Feel free to submit issues and enhancement requests!

## License

This project is open source and available under the MIT License.
