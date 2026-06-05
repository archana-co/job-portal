# Job Portal Backend System

A secure and scalable Job Portal Backend System built using Node.js, Express.js, MongoDB, and JWT.

## Features Included
- **Authentication:** JWT-based access tokens & refresh tokens, password hashing with `bcrypt`.
- **Role-Based Access Control:** Admin, Employer, Job Seeker roles.
- **Job Management:** Employers can create, update, delete jobs. Soft delete implemented.
- **Application Tracking:** Job seekers can apply and track status, employers can update status. Prevents duplicate applications.
- **Admin Module:** View analytics, block/unblock users, permanently remove jobs.
- **File Upload:** Resume upload functionality using `multer`.
- **Advanced Querying:** Filter, sort, and paginate jobs.
- **Security:** Error handling, centralized middleware, CORS enabled.
- **Testing:** Unit tests using Jest.
- **API Documentation:** Integrated with Swagger UI.

## Requirements
- Node.js (v14+)
- MongoDB (Local or Atlas)

## Setup Instructions

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Environment Variables:**
   Ensure your `.env` file is present in the root folder with the following variables:
   ```env
   PORT=5001
   MONGO_URI=mongodb://127.0.0.1:27017/jobportal
   JWT_SECRET=supersecretjwtkey123
   JWT_REFRESH_SECRET=supersecretjwtrefreshkey123
   NODE_ENV=development
   ```

3. **Start the Server:**
   ```bash
   npm run dev    # For development (nodemon)
   npm start      # For production
   ```

4. **Run Unit Tests:**
   ```bash
   npm test
   ```

## API Documentation (Swagger)
Once the server is running, navigate to:
[http://localhost:5001/api-docs](http://localhost:5001/api-docs) to view the Swagger UI and test endpoints directly.

## Main Endpoints Summary
- `POST /api/v1/auth/register` - Register a user
- `POST /api/v1/auth/login` - Login a user
- `POST /api/v1/auth/resume` - Upload a resume (Requires Auth)
- `GET /api/v1/jobs` - List all active jobs (Supports pagination & filtering)
- `POST /api/v1/jobs` - Create a job (Employer only)
- `POST /api/v1/jobs/:jobId/applications` - Apply for a job (Job Seeker only)
- `GET /api/v1/applications/me` - Track my applications (Job Seeker)
- `PUT /api/v1/applications/:id` - Update application status (Employer)
- `GET /api/v1/admin/analytics` - Get platform statistics (Admin only)
