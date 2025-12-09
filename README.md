# HR Management System

A comprehensive Human Resources Management System built with modern web technologies.

## Features

- **Employee Management**: Add, update, and manage employee records
- **Department Management**: Organize employees by departments
- **Leave Management**: Track and manage employee leave requests
- **Attendance Tracking**: Monitor employee attendance
- **Performance Reviews**: Conduct and track performance evaluations
- **User Authentication**: Secure login and role-based access control

## Tech Stack

### Backend
- Node.js & Express.js
- MongoDB (with Mongoose)
- JWT for authentication
- bcrypt for password hashing

### Frontend
- React.js 18
- Vite (Build tool)
- Material-UI
- React Router for navigation
- Axios for API calls

## Project Structure

```
HR-Management/
├── backend/
│   ├── src/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   └── config/
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── utils/
│   ├── package.json
│   └── public/
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/nitya-dangarh/HR-Management.git
cd HR-Management
```

2. Install backend dependencies:
```bash
cd backend
npm install
```

3. Install frontend dependencies:
```bash
cd ../frontend
npm install
```

4. Set up environment variables:
- Create a `.env` file in the backend directory
- Add your MongoDB connection string and JWT secret

5. Run the application:
- Backend: `cd backend && npm start`
- Frontend: `cd frontend && npm run dev` (Vite dev server)

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License

