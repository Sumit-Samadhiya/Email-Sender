# SmtpMail Backend

Node.js backend server for the SmtpMail email client application. Handles SMTP email sending and file upload management.

## Features

- 🚀 Express.js REST API
- 📧 SMTP email sending
- 📁 File upload handling
- ⚙️ Configuration management
- 🔒 Environment-based security

## Tech Stack

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **Nodemailer** - SMTP email handling (recommended)

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- SMTP server access (Gmail, Mailgun, SendGrid, etc.)

## Installation

```bash
cd Backend
npm install
```

## Configuration

Create a `.env` file in the Backend directory:

```env
PORT=5000
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
NODE_ENV=development
```

Edit `config/config.js` if additional configuration is needed.

## Running the Server

### Development Mode
```bash
npm start
```

### Development with Auto-Reload (using nodemon)
```bash
npm install --save-dev nodemon
npm run dev
```

Add to `package.json`:
```json
"scripts": {
  "start": "node index.js",
  "dev": "nodemon index.js"
}
```

## API Endpoints

Typical endpoints (adjust based on your implementation):

- `POST /api/send-email` - Send an email
- `POST /api/upload` - Upload a file
- `GET /health` - Server health check

## Project Structure

```
Backend/
├── config/
│   └── config.js          # Configuration settings
├── uploads/               # Uploaded files storage
├── index.js               # Main server file
├── package.json           # Dependencies
└── .env                   # Environment variables
```

## Security Notes

- Never commit `.env` files to version control
- Use environment variables for sensitive data
- Validate all user inputs
- Implement CORS properly for frontend access
- Use HTTPS in production

## Troubleshooting

### SMTP Connection Issues
- Verify SMTP credentials
- Check if SMTP port is correct (usually 587 for TLS, 465 for SSL)
- Ensure firewall allows the connection

### File Upload Issues
- Check if `uploads/` directory exists and is writable
- Verify file size limits

## Contributing

Please follow the project's coding standards and submit pull requests with clear descriptions.

## License

This project is open source and available under the MIT License.
