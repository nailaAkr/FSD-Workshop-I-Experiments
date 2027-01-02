
# Employee Management System

A REST API-based Employee Management System built using Node.js, Express.js and MongoDB.

## Features

- Add new employee records.
- Retrieve all employees.
- Retrieve employee details by ID.
- Update existing employee information.
- Delete employee records.
- Validate employee data using Mongoose.

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JavaScript
- Nodemon

## Project Structure

```text
Employee-Management-System/
│
├── config/
│   └── db.js
│
├── controllers/
│   └── employee.js
│
├── models/
│   └── employee.models.js
│
├── routes/
│   └── employees.routes.js
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
└── server.js
```

## Installation and Setup

1. Clone the repository.

2. Navigate to the project directory.

3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file in the root directory:

```env
PORT=8000
MONGODB_URL=your_mongodb_connection_string
```

5. Start the development server:

```bash
npm run dev
```

The server will run at `http://localhost:8000`.

## API Endpoints

Base URL: `/api/v1/employees`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Retrieve all employees |
| POST | `/` | Add a new employee |
| GET | `/:id` | Retrieve employee by ID |
| PUT | `/:id` | Update employee |
| DELETE | `/:id` | Delete employee |

## Employee Data Format

```json
{
  "name": "Aarav Sharma",
  "email": "aarav@example.com",
  "department": "IT",
  "salary": 45000
}
```

## Database

MongoDB is used to store employee records. Mongoose handles database connectivity, schema definition and CRUD operations.

## Testing

The API endpoints were tested using PowerShell's `Invoke-RestMethod`.

All five CRUD operations were successfully tested.

## Author

Naila
