# Apartment Maintenance Requests Management System

## 1. Project Overview

The Apartment Maintenance Requests Management System is a backend application developed using Node.js, Express.js, and MongoDB.

It allows apartment residents to create, view, update, and manage maintenance requests such as water leakage, electrical problems, plumbing issues, lift problems, and other apartment-related complaints.

The system provides secure authentication and ensures that residents can access only their own maintenance requests.

## 2. Technologies Used

- Node.js – JavaScript runtime environment
- Express.js – Backend framework
- MongoDB Atlas – Cloud database
- Mongoose – MongoDB object modelling
- JWT (JSON Web Token) – User authentication
- bcrypt.js – Password hashing
- dotenv – Environment variable management
- Postman – API testing
- Visual Studio Code – Development environment

## 3. Main Modules

1. Server Setup and MongoDB Connection
2. User Model, Registration and Password Hashing
3. User Login and JWT Token Generation
4. Authentication Middleware and Access Control
5. Maintenance Request CRUD Operations
6. Validation, Error Handling, Testing and Documentation

## 4. User Roles and Responsibilities

| Role | Student | Responsibility |
|---|---|---|
| 1 | Karthik | Server setup, MongoDB connection and `.env` configuration |
| 2 | Yagnesh | User model, registration and password hashing |
| 3 | Sai Krishna | Login and JWT token generation |
| 4 | Akshara | Authentication middleware and Access Rule |
| 5 | Tejasri | CRUD operations and Limit Rule |
| 6 | Shashivadana | Validation, error handling, Postman testing, README and Data Rule |

## 5. Project Business Rules

### Access Rule

- A resident can view and manage only their own maintenance requests.
- Residents cannot access another resident's requests.
- All maintenance request APIs require authentication.

### Data Rule

- Every maintenance request must contain a valid flat number.
- The flat number is taken from the authenticated resident's registered account.
- The flat number must exist in `VALID_FLAT_NUMBERS`.
- Residents cannot submit requests using another flat number.

### Limit Rule

Maintenance request status can only move forward.

**Status Flow:**

`Submitted → In Progress → Resolved → Closed`

Rules:

- Status cannot move backwards.
- Skipping status stages is not allowed.
- Closed requests cannot be edited.
- Only Submitted requests can be deleted.

## 6. API Documentation

### Base URL

`http://localhost:5000`

**Important:** The API endpoints below must be tested using the HTTP methods specified. POST, PUT and DELETE endpoints should not be opened directly in the browser address bar.

### 6.1 Health Check API

**Method:** GET

**Endpoint:** `/api/health`

**Complete URL:** `http://localhost:5000/api/health`

**Expected Response Example:**

```json
{
  "success": true,
  "message": "API is healthy"
}
```

### 6.2 Register Resident API

**Method:** POST

**Endpoint:** `/api/auth/register`

**Complete URL:** `http://localhost:5000/api/auth/register`

**Headers:**

`Content-Type: application/json`

**Request Body Example:**

```json
{
  "fullName": "Test Resident",
  "email": "resident@example.com",
  "password": "Test@12345",
  "flatNumber": "A-101"
}
```

**Expected Response Example:**

```json
{
  "success": true,
  "message": "Registration successful"
}
```

Use the exact field names and response structure implemented in `authController.js` and `Resident.js`.

### 6.3 Login Resident API

**Method:** POST

**Endpoint:** `/api/auth/login`

**Complete URL:** `http://localhost:5000/api/auth/login`

**Headers:**

`Content-Type: application/json`

**Request Body:**

```json
{
  "email": "resident@example.com",
  "password": "Test@12345"
}
```

**Expected Response Example:**

```json
{
  "success": true,
  "message": "Login successful",
  "token": "<JWT_TOKEN>"
}
```

Copy the actual JWT token returned by the login API. Use it for all protected maintenance request APIs.

### 6.4 Create Maintenance Request API

**Method:** POST

**Endpoint:** `/api/requests`

**Complete URL:** `http://localhost:5000/api/requests`

**Headers:**

```text
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json
```

**Request Body:**

```json
{
  "title": "Water Leakage",
  "description": "Water is leaking from the kitchen pipe.",
  "category": "Plumbing",
  "priority": "High"
}
```

The backend automatically associates the request with the authenticated resident and their registered flat number.

**Expected Response Example:**

```json
{
  "success": true,
  "message": "Maintenance request created successfully",
  "request": {
    "title": "Water Leakage",
    "category": "Plumbing",
    "priority": "High",
    "status": "Submitted"
  }
}
```

### 6.5 Get All Own Maintenance Requests API

**Method:** GET

**Endpoint:** `/api/requests`

**Complete URL:** `http://localhost:5000/api/requests`

**Headers:**

```text
Authorization: Bearer <JWT_TOKEN>
```

**Expected Response Example:**

```json
{
  "success": true,
  "requests": []
}
```

The backend returns only the authenticated resident's requests. Actual records will appear when available.

### 6.6 Get Maintenance Request by ID API

**Method:** GET

**Endpoint:** `/api/requests/:id`

**Example URL:**

`http://localhost:5000/api/requests/REPLACE_WITH_REQUEST_ID`

**Headers:**

```text
Authorization: Bearer <JWT_TOKEN>
```

Replace `REPLACE_WITH_REQUEST_ID` with the actual MongoDB document ID.

**Expected Response Example:**

```json
{
  "success": true,
  "request": {
    "_id": "REQUEST_ID",
    "title": "Water Leakage",
    "status": "Submitted"
  }
}
```

### 6.7 Update Maintenance Request API

**Method:** PUT

**Endpoint:** `/api/requests/:id`

**Example URL:**

`http://localhost:5000/api/requests/REPLACE_WITH_REQUEST_ID`

**Headers:**

```text
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json
```

**Request Body Example:**

```json
{
  "title": "Kitchen Water Leakage",
  "description": "Water leakage near the kitchen sink."
}
```

**Status Update Example:**

```json
{
  "status": "In Progress"
}
```

Only permitted fields can be updated. Status changes must follow the forward-only status flow.

### 6.8 Delete Maintenance Request API

**Method:** DELETE

**Endpoint:** `/api/requests/:id`

**Example URL:**

`http://localhost:5000/api/requests/REPLACE_WITH_REQUEST_ID`

**Headers:**

```text
Authorization: Bearer <JWT_TOKEN>
```

Only requests with `Submitted` status can be deleted.

**Expected Response Example:**

```json
{
  "success": true,
  "message": "Maintenance request deleted successfully"
}
```

**Important:** All API responses shown above are documentation examples. Verify exact response fields, messages and HTTP status codes using the actual backend controllers before final submission.

## 7. Maintenance Request Fields

| Field | Description |
|---|---|
| resident | ID of the resident who created the request |
| flatNumber | Resident's registered flat number |
| title | Maintenance request title |
| description | Details of the maintenance problem |
| category | Type of maintenance issue |
| priority | Request priority |
| status | Current request status |
| statusHistory | History of status changes |
| createdAt | Request creation timestamp |
| updatedAt | Last update timestamp |

## 8. Installation and Setup

### Prerequisites

- Node.js LTS
- npm
- MongoDB Atlas account
- Postman
- Visual Studio Code

### Step 1: Clone the Repository

```bash
git clone <repository-url>
```

### Step 2: Open the Project Folder

```bash
cd LG6_Apartment_Maintenance_System
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Configure Environment Variables

Create a `.env` file in the project root directory.

Example:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
VALID_FLAT_NUMBERS=A-101,A-102,B-101
```

Use the exact environment variable names expected by the project configuration files. Replace the example flat numbers with the approved apartment flat numbers.

### Step 5: Start the Server

For normal execution:

```bash
npm start
```

For development:

```bash
npm run dev
```

Use the start command configured in `package.json`.

**Expected Server Output Example:**

```text
MongoDB connected
Server running on http://localhost:5000
Environment: development
```

Actual output may differ depending on the project's logging configuration.

## 9. Testing the APIs Using Postman

**All API testing for this project is performed using Postman.**

Postman is used to send HTTP requests, provide request bodies, add JWT authentication tokens, and verify API responses.

Do not open POST, PUT or DELETE API endpoints directly in a browser. Opening an endpoint in the browser address bar sends a GET request, which can result in `404 Not Found` when the endpoint expects another method.

### 9.1 Open Postman

Download Postman:

https://www.postman.com/downloads/

Open the Postman desktop application or Postman web application.

Keep the backend server running in the VS Code terminal.

### 9.2 Base URL

Use this base URL for all requests:

`http://localhost:5000`

### 9.3 Configure Requests in Postman

For each API request:

1. Open Postman.
2. Select the required HTTP method (GET, POST, PUT or DELETE).
3. Enter the complete API URL.
4. For POST and PUT requests with JSON data, select **Body → raw → JSON** and enter the request body.
5. For protected maintenance request APIs, open **Authorization → Bearer Token** and paste the JWT token obtained from the Login API.
6. Click **Send**.
7. Check the HTTP status code and response body.

Alternatively, the JWT token can be added through the Headers tab:

`Authorization: Bearer <JWT_TOKEN>`

### 9.4 Postman Testing Collection

The following tests are performed using Postman.

| No. | Test Name | Method | Endpoint |
|---|---|---|---|
| 1 | API Check | GET | `/api/health` |
| 2 | Register resident - 1 | POST | `/api/auth/register` |
| 3 | Login resident - 1 | POST | `/api/auth/login` |
| 4 | Register resident - 2 | POST | `/api/auth/register` |
| 5 | Login resident - 2 | POST | `/api/auth/login` |
| 6 | Test authentication (without authorization) | GET | `/api/requests` |
| 7 | Create a maintenance request - 1 (resident 1) | POST | `/api/requests` |
| 8 | Create a maintenance request - 2 (resident 1) | POST | `/api/requests` |
| 9 | Get all requests of a resident (resident 1) | GET | `/api/requests` |
| 10 | Get one request by ID (resident 1) | GET | `/api/requests/:id` |
| 11 | Update request details (resident 1) | PUT | `/api/requests/:id` |
| 12 | Change status to In Progress (resident 1) | PUT | `/api/requests/:id` |
| 13 | Change status to Resolved (resident 1) | PUT | `/api/requests/:id` |
| 14 | Change status to Closed | PUT | `/api/requests/:id` |
| 15 | Try editing a Closed request (Limit Rule) | PUT | `/api/requests/:id` |
| 16 | Delete a Submitted request (resident 1) | DELETE | `/api/requests/:id` |
| 17 | Test the Access Rule using resident 2 | GET | `/api/requests/:id` |
| 18 | Test invalid flat number | POST | `/api/requests` |
| 19 | Test invalid status transition (Limit Rule) | PUT | `/api/requests/:id` |
| 20 | Test empty update validation | PUT | `/api/requests/:id` |
| 21 | Test invalid category validation | POST | `/api/requests` |
| 22 | Test invalid request ID | GET | `/api/requests/invalid-id` |

Replace `:id` with the actual MongoDB request ID returned by the Create Maintenance Request API.

### 9.5 Example Request Bodies

#### A. Register Resident

**Method:** POST

**URL:** `http://localhost:5000/api/auth/register`

**Headers:**

```text
Content-Type: application/json
```

**Body → raw → JSON:**

```json
{
  "fullName": "Test Resident One",
  "email": "resident1@example.com",
  "password": "Test@12345",
  "flatNumber": "A-101"
}
```

Use a different email address for each new resident.

The flat number must be included in the configured `VALID_FLAT_NUMBERS` list. Use the exact registration field names required by the project's registration controller and Resident model.

#### B. Login Resident

**Method:** POST

**URL:** `http://localhost:5000/api/auth/login`

**Body → raw → JSON:**

```json
{
  "email": "resident1@example.com",
  "password": "Test@12345"
}
```

After clicking **Send**, copy the JWT token from the actual login response.

Use the token for that resident in the Authorization settings of protected requests.

#### C. Create Maintenance Request

**Method:** POST

**URL:** `http://localhost:5000/api/requests`

**Authorization:** Bearer Token — resident 1's JWT token.

**Body → raw → JSON:**

```json
{
  "title": "Water Leakage",
  "description": "Water is leaking from the kitchen pipe.",
  "category": "Plumbing",
  "priority": "High"
}
```

The backend associates the request with the authenticated resident and that resident's registered flat number.

Copy the actual `_id` from the response and use it in later request URLs.

#### D. Get All Requests

**Method:** GET

**URL:** `http://localhost:5000/api/requests`

**Authorization:** Bearer Token — resident 1's JWT token.

#### E. Get One Request by ID

**Method:** GET

**URL:** `http://localhost:5000/api/requests/REPLACE_WITH_REQUEST_ID`

**Authorization:** Bearer Token — resident 1's JWT token.

#### F. Update Request Details

**Method:** PUT

**URL:** `http://localhost:5000/api/requests/REPLACE_WITH_REQUEST_ID`

**Authorization:** Bearer Token — resident 1's JWT token.

**Body → raw → JSON:**

```json
{
  "title": "Kitchen Water Leakage",
  "description": "Water leakage near the kitchen sink."
}
```

#### G. Update Request Status

**Method:** PUT

**URL:** `http://localhost:5000/api/requests/REPLACE_WITH_REQUEST_ID`

**Authorization:** Bearer Token — resident 1's JWT token.

**Body → raw → JSON:**

```json
{
  "status": "In Progress"
}
```

Repeat with `Resolved` and then `Closed`, using a valid next-stage transition each time.

Use a separate Submitted request when testing deletion, because a request that has moved forward in the status flow cannot be deleted.

#### H. Delete a Submitted Request

**Method:** DELETE

**URL:**

`http://localhost:5000/api/requests/REPLACE_WITH_SUBMITTED_REQUEST_ID`

**Authorization:** Bearer Token — resident 1's JWT token.

Only use a request whose current status is `Submitted`.

### 9.6 Test the Access Rule

1. Log in as resident 1 and create a maintenance request.
2. Copy that request's ID.
3. Log in as resident 2 and copy resident 2's JWT token.
4. Send a GET request to:

   `http://localhost:5000/api/requests/RESIDENT_1_REQUEST_ID`

5. Use resident 2's token in the Authorization tab.
6. Confirm that resident 2 cannot access resident 1's request.

### 9.7 Test the Data Rule

- Register a resident with a flat number included in `VALID_FLAT_NUMBERS`.
- Create a maintenance request using that resident's JWT token.
- Verify that the backend automatically uses the resident's registered flat number.
- Confirm that a resident cannot create a request for another flat number.

The backend should use the authenticated resident's registered flat number rather than allowing the resident to choose another flat.

### 9.8 Important Testing Notes

- Start the backend server before sending requests.
- Use `npm start` or the configured development script in the VS Code terminal.
- Use the Postman HTTP method exactly as listed.
- Do not test POST, PUT or DELETE endpoints by opening their URLs in a browser.
- Register each resident only once per email address; use a new email for a new registration test.
- Login before testing protected maintenance request APIs.
- Use the correct resident's JWT token for each protected request.
- Copy actual request IDs from Postman responses; do not use placeholder IDs.
- Keep separate request records for status-transition tests and Submitted-request deletion tests.
- Record the actual HTTP status and response body returned by the backend.
- These requests operate on the connected database and may create, update or delete records.

## 10. API Endpoint Summary

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check API health |
| POST | `/api/auth/register` | Register resident |
| POST | `/api/auth/login` | Login resident |
| POST | `/api/requests` | Create maintenance request |
| GET | `/api/requests` | Get own requests |
| GET | `/api/requests/:id` | Get request by ID |
| PUT | `/api/requests/:id` | Update request |
| DELETE | `/api/requests/:id` | Delete request |

All maintenance request endpoints require a valid JWT token.

## 11. Expected Results

The application is designed to:

- Allow residents to register and log in.
- Store passwords securely using bcrypt hashing.
- Authenticate residents using JWT.
- Allow residents to manage their own maintenance requests.
- Prevent unauthorized access to other residents' requests.
- Validate registered flat numbers.
- Restrict maintenance request status transitions.
- Prevent editing Closed requests.
- Allow deletion only for Submitted requests.

## 12. Conclusion

The Apartment Maintenance Requests Management System provides a secure and organized backend solution for handling apartment maintenance complaints.

It uses Node.js, Express.js, MongoDB, JWT authentication, password hashing, and validation rules to manage maintenance requests efficiently.

The system ensures that residents can access only their own requests and that maintenance request statuses follow the defined workflow.

## 13. Project Team

**Group:** LG6

**Project:** Apartment Maintenance Requests Management System

**Course:** Backend Development Fundamentals

**Brief:** 61