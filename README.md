Library Book Management System

This is a full-stack Library Book Management application developed using MongoDB, Node.js, Express, and React. The project demonstrates CRUD (Create, Read, Update, Delete) operations with proper database integration and error handling.

The backend is responsible for handling API requests and database operations, while the frontend provides a user interface to interact with the backend.

Requirements:
- Node.js
- MongoDB (Community Server)
- npm

Steps to Run the Project:

1. Clone the repository:
git clone <repository_url>

2. Navigate to the project folder:
cd LibraryBookManagement

3. Start MongoDB:
Ensure MongoDB service is running on your system.

4. Run the Backend:
cd backend
npm install
npm run dev

The backend will start on:
http://localhost:5000

5. Run the Frontend:
Open a new terminal
cd frontend
npm install
npm run dev

The frontend will start on:
http://localhost:5173

Project Features:
- Add new books
- View all books
- Filter books by category and published year
- Update book copies
- Delete books when copies reach zero
- Error handling for invalid operations and negative stock

This project was developed as part of an internship task to demonstrate MongoDB-based full-stack application development.
