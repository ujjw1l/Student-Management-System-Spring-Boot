# Job Portal Application

A full-stack job portal application built with React (frontend) and Spring Boot (backend).

## Features

### For Job Seekers:
- Browse available jobs
- Apply to jobs
- Save jobs for later
- View saved jobs with full details
- User registration and login

### For Employers:
- Post new jobs
- View applications for their jobs
- Shortlist or reject applicants
- Delete jobs

## Tech Stack

### Frontend:
- React 19
- Axios for API calls
- Modern CSS with responsive design

### Backend:
- Spring Boot 3.5.14
- Java 21
- Spring Data JPA
- MySQL Database
- Lombok

## Prerequisites

- Java 21
- Node.js 16+
- MySQL 8.0+
- Maven 3.6+

## Setup Instructions

### 1. Database Setup

1. Install MySQL and create a database:
```sql
CREATE DATABASE job_portal;
```

2. Update database credentials in `rojgar/src/main/resources/application.properties`:
```properties
spring.datasource.username=your_username
spring.datasource.password=your_password
```

### 2. Backend Setup

1. Navigate to the backend directory:
```bash
cd rojgar
```

2. Compile and run the Spring Boot application:
```bash
mvn clean install
mvn spring-boot:run
```

The backend will start on `http://localhost:8080`

### 3. Frontend Setup

1. Navigate to the frontend directory:
```bash
cd job-portal-frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the React development server:
```bash
npm start
```

The frontend will start on `http://localhost:3000`

## API Endpoints

### Users
- `POST /api/users/register` - Register new user
- `POST /api/users/login` - User login
- `GET /api/users/check-email` - Check if email exists

### Jobs
- `GET /api/jobs` - Get all jobs
- `POST /api/jobs` - Create new job
- `DELETE /api/jobs/{id}` - Delete job

### Applications
- `POST /api/applications` - Apply for job
- `GET /api/applications/job/{jobId}` - Get applications for a job
- `GET /api/applications?userId={userId}` - Get user's applications
- `PUT /api/applications/{id}` - Update application status

### Saved Jobs
- `POST /api/saved-jobs` - Save a job
- `GET /api/saved-jobs/{userId}` - Get user's saved jobs
- `DELETE /api/saved-jobs/{id}` - Remove saved job

## Database Schema

The application uses the following main tables:
- `users` - User accounts
- `jobs` - Job postings
- `applications` - Job applications
- `saved_jobs` - User's saved jobs

## Usage

1. Register as a job seeker or employer
2. Login with your credentials
3. If employer: Post jobs and manage applications
4. If job seeker: Browse jobs, apply, and save favorites

## Security Notes

- Passwords are stored in plain text (for demo purposes)
- CORS is enabled for all origins
- No JWT authentication implemented
- Consider adding proper security for production use

## Improvements Made

- ✅ Added user registration functionality
- ✅ Improved UI with modern design and responsive layout
- ✅ Added form validation and error handling
- ✅ Enhanced SavedJobs to show full job details
- ✅ Added loading states and better user feedback
- ✅ Improved EmployerPanel with better styling
- ✅ Added proper API endpoints for all operations
- ✅ Fixed database schema issues
- ✅ Added comprehensive error handling

## Future Enhancements

- Add JWT authentication
- Implement password hashing
- Add job search and filtering
- Add pagination for large datasets
- Add email notifications
- Add resume upload functionality
- Add company profiles
- Implement real-time notifications