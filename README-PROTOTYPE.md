# Emergency Alert System Prototype

This is a prototype implementation of the Location-Based Alerts System for Emergency Response as described in the project requirements.

## Features

- **User Authentication**: Role-based login system with three user types (user, responder, admin)
- **Incident Reporting**: Users can report incidents with location data
- **Alert Generation**: System generates alerts for users in affected areas
- **Responder Dashboard**: Responders can view incidents and generate alerts
- **Admin Reports**: Admins can view system reports and statistics

## Mock Data

The prototype uses mock data to simulate real-world scenarios:
- Mock users with different roles and locations
- Mock incidents with various types and locations
- Mock alerts generated based on proximity to incidents

## Technology Stack

- **Frontend**: Next.js with App Router
- **Styling**: Tailwind CSS
- **State Management**: React Context API
- **Notifications**: react-hot-toast

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Demo Accounts

- **User**: user1@example.com / pass123
- **Responder**: responder1@example.com / pass123
- **Admin**: admin@example.com / pass123

## Project Structure

- `/app`: Next.js app directory (App Router)
  - `/components`: Reusable UI components
  - `/dashboard`: Responder dashboard page
  - `/login`: Login page
  - `/alerts`: User alerts view page
- `/context`: Global state management
  - `AppContext.tsx`: Central context for auth and mock data
- `/lib`: Utilities and mock data
  - `/mockData`: Mock data (users, incidents, alerts)
  - `/utils`: Helper functions

## Future Enhancements

- Real-time updates with WebSockets
- Database integration (MongoDB, Firebase, etc.)
- Mobile app with push notifications
- Integration with real GIS systems
- User registration and profile management
