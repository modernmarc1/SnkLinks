# SnkLinks

SnkLinks is a modern web application for generating QR codes and real-time messaging, built with a React frontend and a serverless AWS Lambda backend.

## Features

- **Generate QR Codes:**
  - Create QR codes from any URL.
  - Optionally associate an email or user info with each QR code.
  - Download generated QR codes as images.

- **Chat & Messaging:**
  - Real-time chat and text messaging between users.
  - Each chat can be linked to a QR code for easy sharing and access.
  - Messages are stored in DynamoDB for persistence.

- **WebSocket Integration:**
  - Uses AWS API Gateway WebSockets for live, real-time communication.
  - Connect, disconnect, and send messages instantly.

- **Serverless Architecture:**
  - All backend logic is handled by AWS Lambda functions.
  - Scalable, cost-effective, and easy to maintain.

## Tech Stack

- **Frontend:** React (JavaScript)
- **Backend:** AWS Lambda (Node.js)
- **Database:** DynamoDB
- **Storage:** S3 (for QR code images)
- **API Gateway:** REST and WebSocket APIs

## Getting Started

1. **Install dependencies:**
   - Frontend: `cd frontend && npm install`
   - Backend: `cd backend && npm install`

2. **Run locally:**
   - Frontend: `npm start` (in `frontend`)
   - Backend: Use AWS SAM CLI: `sam local start-api` (in project root)

3. **Deploy to AWS:**
   - Use AWS SAM CLI: `sam build && sam deploy`

## Usage

- Visit the homepage to generate a QR code from a URL.
- Download the QR code or share it with others.
- Start a chat session and send real-time messages linked to a QR code.

## Project Structure

- `frontend/` — React app source code
- `backend/` — Lambda function handlers
- `template.yaml` — AWS SAM/CloudFormation template
- `README.md` — Project documentation

## License

MIT
