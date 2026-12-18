
# JOBTRACK
## API Documentation

# 1. API Overview

JobTrack provides RESTful APIs to manage job applications and retrieve dashboard statistics.

The backend is developed using Node.js and Express.js, with MongoDB as the database and Mongoose for database operations.

The APIs support creating, retrieving, updating, deleting, searching, filtering, and paginating job application records.

All API responses are returned in JSON format.

# 2. Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | Backend runtime environment |
| Express.js | API development and routing |
| MongoDB | Database for storing applications |
| Mongoose | Database modeling and operations |
| REST API | Frontend-backend communication |
| JSON | Request and response format |
| dotenv | Environment variable configuration |

# 3. Base URL

**Local Development:**

`http://localhost:5000/api`

The port is configured using the PORT environment variable. The default port is 5000.

# 4. HTTP Methods

| Method | Purpose |
|---|---|
| GET | Retrieve application records |
| POST | Create a new application |
| PUT | Update an existing application |
| DELETE | Delete an application |

# 5. API Endpoints

## 5.1 Get All Applications

**Method:** GET

**Endpoint:** `/applications`

**Description:**

Retrieves job applications from MongoDB. Supports search, status filtering, and pagination.

**Query Parameters:**

| Parameter | Description | Default |
|---|---|---|
| page | Page number | 1 |
| limit | Records per page | 10 |
| status | Filter by application status | All |
| search | Search by title, company, or description | None |

**Example Request:**

`GET /api/applications?page=1&limit=10&status=Applied&search=Developer`

**Response:**

```json
{
  "success": true,
  "data": [],
  "pagination": {
    "total": 1,
    "page": 1,
    "limit": 10,
    "pages": 1
  }
}
```

The data array contains the matching application records.

## 5.2 Get Single Application

**Method:** GET

**Endpoint:** `/applications/:id`

**Description:**

Retrieves an individual job application using its MongoDB ID.

**Example Request:**

`GET /api/applications/675abc123456789012345678`

**Success Response:**

```json
{
  "success": true,
  "data": {
    "_id": "675abc123456789012345678",
    "title": "Software Developer Intern",
    "company": "Frigga Cloud",
    "location": "Pune",
    "status": "Applied",
    "jobType": "Internship",
    "salary": 15000
  }
}
```

**Error Response – 404:**

```json
{
  "success": false,
  "message": "Application not found"
}
```

## 5.3 Create Job Application

**Method:** POST

**Endpoint:** `/applications`

**Description:**

Creates a new job application record in MongoDB after validating the submitted information.

**Request Body:**

```json
{
  "title": "Software Developer Intern",
  "company": "Frigga Cloud",
  "location": "Pune",
  "status": "Applied",
  "jobType": "Internship",
  "salary": 15000
}
```

**Success Response – 201:**

```json
{
  "success": true,
  "data": {
    "_id": "675abc123456789012345678",
    "title": "Software Developer Intern",
    "company": "Frigga Cloud",
    "location": "Pune",
    "status": "Applied",
    "jobType": "Internship",
    "salary": 15000
  },
  "message": "Application created"
}
```

## 5.4 Update Job Application

**Method:** PUT

**Endpoint:** `/applications/:id`

**Description:**

Updates an existing job application using its MongoDB ID.

The API validates the ID and submitted application data before updating the record.

**Example Request:**

`PUT /api/applications/675abc123456789012345678`

**Request Body:**

```json
{
  "status": "Interview",
  "salary": 20000
}
```

**Success Response:**

```json
{
  "success": true,
  "data": {
    "_id": "675abc123456789012345678",
    "title": "Software Developer Intern",
    "company": "Frigga Cloud",
    "location": "Pune",
    "status": "Interview",
    "jobType": "Internship",
    "salary": 20000
  },
  "message": "Application updated"
}
```

## 5.5 Delete Job Application

**Method:** DELETE

**Endpoint:** `/applications/:id`

**Description:**

Deletes an existing job application using its MongoDB ID.

**Example Request:**

`DELETE /api/applications/675abc123456789012345678`

**Success Response:**

```json
{
  "success": true,
  "message": "Application deleted"
}
```

## 5.6 Get Dashboard Statistics

**Method:** GET

**Endpoint:** `/stats`

**Description:**

Retrieves dashboard statistics, including the total number of job applications and application counts grouped by status.

**Example Request:**

`GET /api/stats`

**Success Response:**

```json
{
  "success": true,
  "data": {
    "total": 10,
    "byStatus": {
      "Applied": 5,
      "Interview": 2,
      "Selected": 1,
      "Rejected": 2
    }
  }
}
```

# 6. Request and Response Format

The APIs use JSON for data exchange between the frontend and backend.

**Content-Type:**

`application/json`

POST and PUT requests send application information in JSON format.

GET and DELETE requests use URL paths and query parameters where applicable.

# 7. Validation and Middleware

JobTrack uses middleware to validate incoming requests.

**Application Validation:**

The `validateApplication` middleware validates application data before creating or updating records.

**MongoDB Object ID Validation:**

The `validateObjectId` middleware checks whether the supplied application ID is a valid MongoDB ObjectId before retrieving, updating, or deleting a record.

These validations help prevent invalid requests from reaching database operations.

# 8. Error Handling

The backend uses error-handling middleware through Express's `next(error)` mechanism to process errors occurring during database operations.

Common HTTP status codes include:

| Status Code | Description |
|---|---|
| 200 | Request successful |
| 201 | Application created successfully |
| 400 | Invalid request or validation error |
| 404 | Application not found |
| 500 | Internal server error |

Actual error response formats depend on the application's error-handling middleware.

# 9. Database Integration

JobTrack uses MongoDB to store job application records.

Mongoose is used for database interaction through the `JobApplication` model.

The application supports:

- Creating application documents.
- Retrieving application documents.
- Updating existing documents.
- Deleting documents.
- Counting application records.
- Aggregating application statistics by status.

# 10. API Testing

The APIs can be tested using Postman or another HTTP client.

The following operations should be verified:

1. Create a new job application.
2. Retrieve all applications.
3. Retrieve an individual application.
4. Update an application.
5. Delete an application.
6. Search applications by title, company, or description.
7. Filter applications by status.
8. Test pagination using page and limit parameters.
9. Retrieve dashboard statistics.
10. Test invalid IDs and invalid application data.

# 11. Frontend and Backend Integration

The React frontend communicates with the backend using HTTP requests.

The integration workflow is:

1. The user performs an operation through the React interface.
2. The frontend sends an HTTP request to the appropriate API endpoint.
3. Express receives and routes the request.
4. Middleware validates the request where required.
5. The controller processes the operation.
6. Mongoose communicates with MongoDB.
7. The backend returns a JSON response.
8. React updates the user interface based on the response.

# 12. Conclusion

The JobTrack REST API provides a structured communication layer between the React frontend and Node.js backend.

It supports complete job application management, including CRUD operations, search, filtering, pagination, and dashboard statistics.

The API architecture demonstrates RESTful development principles, middleware-based validation, database integration, and separation of application responsibilities.

---

**Project:** JobTrack – Job Application Tracking System

**Technology:** MERN Stack

**Submitted By:** Vinay Kore

**Submitted To:** Frigga Cloud
