# User Manual: How to Use the APIs

This project has three API services that can be used independently or as one flow:

1. **Auth System** (`http://localhost:3000`) for account/auth endpoints.
2. **Adapter Layer** (`http://localhost:4000`) that transforms student data for the legacy API.
3. **Student Portal** (`http://localhost:3001`) as the main student-facing API.

## 1. Run the services

From each service folder, install and start:

```bash
cd Auth_System && npm install && npm run dev
cd Adapter_Layer && npm install && npm run dev
cd Student_Portal && npm install && npm run dev
```

Set environment variables from each `.sample.env` file before running.

## 2. Auth System API (`/user`)

Base URL: `http://localhost:3000/user`

### Register user

**POST** `/register`

```json
{
  "email": "student@example.com",
  "password": "Secret123!",
  "firstName": "Juan",
  "lastName": "Dela Cruz",
  "dob": "2002-08-15",
  "course": "BSIT",
  "major": "Web and Mobile",
  "status": "Regular",
  "address": "Manila"
}
```

### Login

**POST** `/login`

```json
{
  "email": "student@example.com",
  "password": "Secret123!"
}
```

On success, the API sets an HTTP-only cookie named `jwt`.

### Get current user (requires cookie auth)

**GET** `/me`

### Get all users (requires cookie auth)

**GET** `/all`

## 3. Adapter Layer API (`/auth`)

Base URL: `http://localhost:4000/auth`

### Create student in legacy system

**POST** `/register`

```json
{
  "firstName": "Juan",
  "lastName": "Dela Cruz",
  "dob": "2002-08-15",
  "course": "BSIT",
  "major": "Web and Mobile",
  "status": "Regular",
  "address": "Manila"
}
```

### Get all students from legacy system

**GET** `/students`

### Get one student from legacy system

**GET** `/students/:id`

## 4. Student Portal API (`/api/student`)

Base URL: `http://localhost:3001/api/student`

### Create student profile (goes through Adapter Layer)

**POST** `/`

Uses the same JSON body as Adapter `/auth/register`.

### List all student profiles

**GET** `/`

### Get one student profile

**GET** `/:id`

## 5. Quick curl examples

```bash
# Create student profile through Student Portal
curl -X POST http://localhost:3001/api/student \
  -H "Content-Type: application/json" \
  -d '{"firstName":"Juan","lastName":"Dela Cruz","dob":"2002-08-15","course":"BSIT","major":"Web and Mobile","status":"Regular","address":"Manila"}'

# Get all students through Student Portal
curl http://localhost:3001/api/student

# Login to Auth System
curl -X POST http://localhost:3000/user/login \
  -H "Content-Type: application/json" \
  -d '{"email":"student@example.com","password":"Secret123!"}' \
  -c cookies.txt

# Use saved auth cookie for protected route
curl http://localhost:3000/user/me -b cookies.txt
```
