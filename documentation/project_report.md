
# JOBTRACK
## Job Application Tracking System

**Project Type:** Full Stack Web Application  
**Technology Stack:** MERN (MongoDB, Express.js, React.js, Node.js)  
**Submitted By:** Vinay Kore  
**Organization:** Frigga Cloud  
**Submission:** Software Developer Intern Assessment  
**Year:** 2026

---

# 1. Introduction

JobTrack is a web-based Job Application Tracking System developed using the MERN stack. It provides a centralized platform for managing and tracking job applications efficiently.

The application allows users to add, view, update, and delete job application records. It maintains important information such as job title, company name, location, application status, job type, and salary.

The main purpose of JobTrack is to simplify job application management and provide a structured way to monitor application progress.

# 2. Problem Statement

Job seekers often apply to multiple companies and face difficulties managing their application details and tracking their progress.

Maintaining application information manually using spreadsheets or separate records can become inconvenient.

JobTrack addresses this problem by providing a centralized web application where job application records can be stored, managed, and monitored efficiently.

# 3. Project Objectives

- Develop a user-friendly job application management platform.
- Implement Create, Read, Update, and Delete (CRUD) operations.
- Store job application information in MongoDB.
- Develop RESTful APIs using Node.js and Express.js.
- Build an interactive frontend using React.js.
- Provide search and filtering functionality.
- Display application statistics through a dashboard.
- Maintain a clean and organized full-stack application architecture.

# 4. Technology Stack

| Technology | Purpose |
|---|---|
| MongoDB | NoSQL database for storing application records |
| Express.js | Backend web framework |
| React.js | Frontend user interface |
| Node.js | Backend JavaScript runtime |
| Mongoose | MongoDB object modeling |
| REST APIs | Communication between frontend and backend |
| Vite | Frontend development and build tooling |

# 5. System Architecture

JobTrack follows a three-layer architecture based on the MERN stack.

## Frontend – React.js

- Provides the user interface.
- Collects job application information.
- Sends HTTP requests to backend APIs.
- Displays application records and dashboard statistics.

## Backend – Node.js and Express.js

- Handles incoming HTTP requests.
- Processes application-related operations.
- Performs validation and error handling.
- Communicates with MongoDB.
- Returns responses in JSON format.

## Database – MongoDB

- Stores job application records.
- Supports data retrieval and modification.
- Maintains application information in a structured document format.

### Application Workflow

```text
User
  |
  v
React Frontend
  |
  v
Express REST API
  |
  v
Node.js Backend
  |
  v
MongoDB Database
```

The response follows the reverse path to update the frontend.

# 6. Main Modules and Functionalities

## 6.1 Dashboard Module

Provides an overview of job applications through application statistics and summary information.

## 6.2 Job Application Management Module

Allows users to:

- Add new job applications.
- View existing applications.
- Update application information.
- Delete application records.

## 6.3 Search and Filtering Module

Helps users find relevant job applications using available search and filtering options.

## 6.4 Application Details Module

Displays the relevant information associated with an individual job application.

# 7. Database Design

JobTrack uses MongoDB to store job application records.

The application data includes the following fields:

| Field | Description |
|---|---|
| title | Job position |
| company | Company name |
| location | Job location |
| status | Current application status |
| jobType | Type of employment |
| salary | Salary information |

MongoDB stores application information as documents within a collection.

Mongoose is used to define the data model and interact with the database.

# 8. API Integration

The application uses RESTful APIs to establish communication between the React frontend and Express backend.

The backend supports application management operations through HTTP methods:

- **POST:** Create a new application.
- **GET:** Retrieve application records.
- **PUT/PATCH:** Update an existing application.
- **DELETE:** Remove an application.

The frontend sends API requests, and the backend processes them using database operations. Responses are returned in JSON format.

# 9. Implementation Details

The project is divided into frontend and backend components.

## Frontend Implementation

React components are used to organize the user interface and display application information. The frontend communicates with backend APIs to perform application management operations.

## Backend Implementation

Node.js and Express.js handle API requests and application logic. Backend routes manage incoming requests and interact with the MongoDB database using Mongoose.

## Database Implementation

MongoDB stores application records, while Mongoose provides schema-based data modeling and database interaction.

# 10. Testing

The application is tested to verify the correctness of its major functionalities.

| Test Case | Expected Result |
|---|---|
| Add application | New application should be saved |
| View applications | Saved records should be displayed |
| Update application | Existing details should be updated |
| Delete application | Selected record should be removed |
| Search applications | Matching records should be displayed |
| Filter applications | Relevant records should be displayed |
| Invalid input | Appropriate validation or error handling |

Testing confirms that the application's main operations work as expected when executed with valid and invalid inputs.

# 11. Screenshots

The following screenshots demonstrate the application's user interface and functionality.

### 11.1 Dashboard

![alt text](image.png)

### 11.2 Applications List

![alt text](image-1.png)

### 11.3 Add Application
![alt text](image-2.png)

### 11.4 Edit Application

![alt text](image-3.png)

### 11.5 Application Details

![alt text](image-4.png)

### 11.6 Search and Filter

![alt text](image-5.png)

# 12. Conclusion

JobTrack successfully demonstrates the development of a full-stack web application using the MERN technology stack.

It provides a centralized solution for managing job applications through CRUD operations, REST API integration, MongoDB database connectivity, and an interactive React-based frontend.

The project provided practical experience in frontend development, backend development, database management, API integration, and full-stack application architecture.

# 13. Future Scope

The application can be enhanced with additional features in future versions:

- User authentication and authorization.
- Interview scheduling and reminders.
- Resume upload and management.
- Email notifications for application updates.
- Advanced analytics and application progress reports.

These enhancements can further improve the application's functionality and user experience.

---

## Project Information

**Project:** JobTrack – Job Application Tracking System  
**Technology:** MERN Stack  
**Submitted By:** Vinay Kore  
**Submitted To:** Frigga Cloud

**End of Project Report**
