# JobTrack – Job Application Tracker

## Project Overview

JobTrack is a MERN stack web application designed to help job seekers organize and track their job applications in one place.

Users can add, update, delete, search, and filter job applications while monitoring their application progress through a simple dashboard.

## Features

- Add new job applications.
- Edit existing application details.
- Delete applications.
- Track application statuses:
  - Applied
  - Interview
  - Selected
  - Rejected
- Search applications by company, position, or location.
- Filter applications by status.
- View dashboard statistics.
- Store application information in MongoDB.
- Validate form inputs.

## Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend |
| Node.js | Backend runtime |
| Express.js | REST API |
| MongoDB | Database |
| Mongoose | Database modelling |
| Axios | API communication |
| CSS | Styling |

## Project Structure

```text
JobTrack/
├── client/
│   ├── src/
│   │   ├── App.jsx
│   │   └── ...
│   ├── package.json
│   └── ...
├── server/
│   ├── models/
│   │   └── Job.js
│   ├── routes/
│   │   └── jobRoutes.js
│   ├── index.js
│   ├── package.json
│   └── .env.example
├── .gitignore
└── package.json
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd JobTrack
```

### 2. Install backend dependencies

```bash
cd server
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the `server` folder:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

Replace the placeholder with your own MongoDB connection string. Never upload your actual `.env` file or credentials to GitHub.

### 4. Start the backend

From the `server` directory:

```bash
npm run dev
```

Backend runs at:

`http://localhost:5000`

### 5. Start the frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the local frontend URL displayed in the terminal.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/jobs` | Retrieve all job applications |
| POST | `/api/jobs` | Add a job application |
| PUT | `/api/jobs/:id` | Update an application |
| DELETE | `/api/jobs/:id` | Delete an application |

## CodeZero AI Development Activities

CodeZero was used as an AI development assistant during the project.

### Activity 1: Architecture and Readiness Review
Reviewed the connection between the React frontend, Express backend, MongoDB database, Mongoose model, and API routes.

### Activity 2: MongoDB Startup Reliability
Reviewed backend startup and MongoDB connection handling. Independently verified the successful MongoDB Atlas connection.

### Activity 3: API Validation and Error Handling
Reviewed required fields, invalid input types, date validation, missing records, and consistent API error responses. An implementation plan was prepared and approved; implementation and testing are pending.

## Testing

The application was manually tested for:
- Adding job applications.
- Editing application details.
- Deleting applications.
- Searching and filtering applications.
- Retaining saved records after refreshing the page.

## Screenshots

### JobTrack Dashboard

![Dashboard](screenshots(1)/dashboard.png)

### Add Job Application

![Add Application](screenshots(1)/add-application.png)

## Author

Developed as part of the Frigga Cloud Software Developer Intern assignment.