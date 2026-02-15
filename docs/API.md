# API Documentation - Arihant Heritage

## Overview

This document describes all available routes and endpoints in the Arihant application.

---

## Admin Routes

Base URL: `/admin`

### Authentication Routes

#### GET /admin/login
Display login page

**Access**: Public

**Response**: HTML login form

**Example**:
```
GET http://localhost:3000/admin/login
```

---

#### POST /admin/login
Authenticate admin user

**Access**: Public

**Request Body**:
```json
{
  "email": "admin@arihant.com",
  "password": "admin123"
}
```

**Success Response** (302 Redirect):
- Redirects to `/admin/dashboard`
- Sets session cookie

**Error Response** (200 with error):
- Renders login page with error message
- Possible errors:
  - "Please enter both email and password"
  - "Invalid email or password"
  - "Your account is inactive"

**Example using fetch**:
```javascript
const response = await fetch('http://localhost:3000/admin/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'admin@arihant.com',
    password: 'admin123'
  })
});
```

---

#### GET /admin/logout
Logout current user

**Access**: Authenticated users

**Response**: Redirects to `/admin/login`

**Example**:
```
GET http://localhost:3000/admin/logout
```

---

### Protected Admin Routes

All routes below require authentication. If not authenticated, redirects to `/admin/login`.

#### GET /admin/dashboard
Admin dashboard

**Access**: Authenticated users

**Response**: HTML dashboard page

**Session Data Available**:
```javascript
{
  userId: "ObjectId",
  userName: "Admin User",
  userEmail: "admin@arihant.com",
  userRole: "admin"
}
```

---

#### GET /admin/users
User management page

**Access**: Authenticated users

**Response**: HTML users page

---

#### GET /admin/products
Products management page

**Access**: Authenticated users

**Response**: HTML products page

---

#### GET /admin/projects
Projects management page

**Access**: Authenticated users

**Response**: HTML projects page

---

#### GET /admin/leads-list
CRM leads listing

**Access**: Authenticated users

**Response**: HTML leads page

---

#### GET /admin/quotations
Quotations management

**Access**: Authenticated users

**Response**: HTML quotations page

---

#### GET /admin/invoices
Invoices management

**Access**: Authenticated users

**Response**: HTML invoices page

---

#### GET /admin/expenses
Expenses tracking

**Access**: Authenticated users

**Response**: HTML expenses page

---

#### GET /admin/salary
Salary management

**Access**: Authenticated users

**Response**: HTML salary page

---

#### GET /admin/settings
Settings page

**Access**: Authenticated users

**Response**: HTML settings page

---

#### GET /admin/notifications
Notifications page

**Access**: Authenticated users

**Response**: HTML notifications page

---

## Frontend Routes

Base URL: `/`

### Public Pages

#### GET /
Homepage

**Access**: Public

**Response**: HTML homepage

---

#### GET /about-us
About us page

**Access**: Public

**Response**: HTML about page

---

#### GET /our-team
Team page

**Access**: Public

**Response**: HTML team page

---

#### GET /our-creation
Creations showcase

**Access**: Public

**Response**: HTML creations page

---

#### GET /our-clients
Clients page

**Access**: Public

**Response**: HTML clients page

---

#### GET /devotee-stories
Devotee stories

**Access**: Public

**Response**: HTML stories page

---

#### GET /domestic-projects
Domestic projects showcase

**Access**: Public

**Response**: HTML domestic projects page

---

#### GET /international-projects
International projects showcase

**Access**: Public

**Response**: HTML international projects page

---

#### GET /large-temples
Large temples showcase

**Access**: Public

**Response**: HTML large temples page

---

#### GET /product-detail-page
Product details

**Access**: Public

**Response**: HTML product details page

---

#### GET /blog
Blog page

**Access**: Public

**Response**: HTML blog page

---

#### GET /careers
Careers page

**Access**: Public

**Response**: HTML careers page

---

#### GET /global-shipping
Global shipping information

**Access**: Public

**Response**: HTML global shipping page

---

#### GET /customize-design
Custom design page

**Access**: Public

**Response**: HTML customize design page

---

#### GET /our-process
Our process page

**Access**: Public

**Response**: HTML our process page

---

### Contact Form

#### GET /contact-us
Display contact form

**Access**: Public

**Response**: HTML contact form page

**Query Parameters**: None

---

#### POST /contact-us
Submit contact form

**Access**: Public

**Request Body**:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+1234567890",
  "subject": "Temple Design Inquiry",
  "message": "I am interested in getting a custom temple design...",
  "role": "homeowner"
}
```

**Required Fields**:
- `name` (String)
- `email` (String, valid email)
- `subject` (String)
- `message` (String)

**Optional Fields**:
- `phone` (String)
- `role` (String: "homeowner" or "designer")

**Success Response** (200):
- Renders contact page with success message
- Saves to MongoDB `contacts` collection
- Sends email notification (if configured)

**Success Message**:
```
"Thank you! Your message has been sent successfully. We will get back to you soon."
```

**Error Response** (200 with error):
- Renders contact page with error message

**Possible Errors**:
- "Please fill in all required fields"
- "An error occurred. Please try again."

**MongoDB Document Created**:
```javascript
{
  _id: ObjectId("..."),
  name: "John Doe",
  email: "john@example.com",
  phone: "+1234567890",
  subject: "Temple Design Inquiry",
  message: "I am interested in...",
  role: "homeowner",
  status: "new",
  createdAt: ISODate("2024-01-01T00:00:00Z"),
  updatedAt: ISODate("2024-01-01T00:00:00Z")
}
```

**Example using fetch**:
```javascript
const response = await fetch('http://localhost:3000/contact-us', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'John Doe',
    email: 'john@example.com',
    phone: '+1234567890',
    subject: 'Temple Design Inquiry',
    message: 'I am interested in custom temple design',
    role: 'homeowner'
  })
});
```

---

## MongoDB Collections

### users
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique, lowercase),
  password: String (bcrypt hashed),
  role: String (enum: ['admin', 'manager', 'user']),
  status: String (enum: ['active', 'inactive']),
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes**:
- `email` (unique)

**Methods**:
- `comparePassword(candidatePassword)` - Returns boolean

---

### contacts
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (lowercase),
  phone: String,
  subject: String,
  message: String,
  role: String,
  status: String (enum: ['new', 'read', 'replied']),
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes**:
- `status`
- `createdAt` (desc)

---

### sessions (auto-created by connect-mongo)
```javascript
{
  _id: String,
  expires: Date,
  session: Object
}
```

**Auto-managed** by express-session and connect-mongo.

---

## Session Management

### Session Structure
```javascript
{
  cookie: {
    maxAge: 86400000, // 24 hours in milliseconds
    httpOnly: true
  },
  userId: "ObjectId",
  userName: "Admin User",
  userEmail: "admin@arihant.com",
  userRole: "admin"
}
```

### Session Lifetime
- **Duration**: 24 hours
- **Storage**: MongoDB
- **Auto-refresh**: On activity (touch after 24 hours)
- **Cookie**: HTTP-only, secure in production

---

## Error Handling

### Standard Error Responses

**404 Not Found**:
```
Page not found
```

**500 Internal Server Error**:
```
Something went wrong!
```

### Custom Error Messages

**Authentication Errors**:
- "Invalid email or password"
- "Your account is inactive"
- "Please enter both email and password"

**Validation Errors**:
- "Please fill in all required fields"

**Server Errors**:
- "An error occurred. Please try again."
- "Login failed. Please try again."

---

## Security Features

### Password Security
- **Hashing**: bcrypt with 10 salt rounds
- **Auto-hash**: Mongoose pre-save hook
- **Comparison**: Secure compare method
- **Storage**: Never store plain text

### Session Security
- **Storage**: MongoDB (persistent)
- **Cookie**: HTTP-only (prevents XSS)
- **Expiry**: 24 hours auto-cleanup
- **Secret**: Environment variable

### Input Validation
- **Email**: Lowercase, trim
- **Strings**: Trim whitespace
- **Required**: Server-side validation
- **Sanitization**: Mongoose automatic

### MongoDB Security
- **Injection**: Mongoose query sanitization
- **Connection**: Environment variable
- **Authentication**: User/password (Atlas)

---

## Future API Endpoints (To Be Implemented)

### REST API for Mobile/SPA

```javascript
// Users API
POST   /api/auth/login
POST   /api/auth/register
GET    /api/auth/me
POST   /api/auth/logout

// Users Management
GET    /api/users
GET    /api/users/:id
POST   /api/users
PUT    /api/users/:id
DELETE /api/users/:id

// Contacts API
GET    /api/contacts
GET    /api/contacts/:id
PUT    /api/contacts/:id
DELETE /api/contacts/:id
PATCH  /api/contacts/:id/status

// Products API
GET    /api/products
GET    /api/products/:id
POST   /api/products
PUT    /api/products/:id
DELETE /api/products/:id

// File Upload
POST   /api/upload
```

---

## Testing Examples

### Using curl

**Login**:
```bash
curl -X POST http://localhost:3000/admin/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@arihant.com","password":"admin123"}'
```

**Contact Form**:
```bash
curl -X POST http://localhost:3000/contact-us \
  -H "Content-Type: application/json" \
  -d '{
    "name":"John Doe",
    "email":"john@example.com",
    "subject":"Test",
    "message":"Test message"
  }'
```

### Using Postman

1. **Create Collection**: "Arihant API"
2. **Add Environment**: 
   - Variable: `baseUrl`
   - Value: `http://localhost:3000`

3. **Test Login**:
   - Method: POST
   - URL: `{{baseUrl}}/admin/login`
   - Body: JSON
   ```json
   {
     "email": "admin@arihant.com",
     "password": "admin123"
   }
   ```

---

## Rate Limiting (To Be Implemented)

Recommended for production:

```javascript
const rateLimit = require('express-rate-limit');

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // 5 attempts
  message: 'Too many login attempts, please try again later'
});

router.post('/admin/login', loginLimiter, async (req, res) => {
  // Login logic
});
```

---

## WebSocket Support (Future)

For real-time features:

```javascript
const io = require('socket.io')(server);

io.on('connection', (socket) => {
  socket.on('newContact', (data) => {
    // Notify admins of new contact
    io.emit('contactNotification', data);
  });
});
```

---

## Environment Variables

Required in `.env`:

```env
# Server
PORT=3000
NODE_ENV=development

# MongoDB
MONGODB_URI=mongodb://localhost:27017/arihant_heritage

# Session
SESSION_SECRET=your-secret-key

# Email (Optional)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
EMAIL_FROM=noreply@arihant.com
EMAIL_TO=admin@arihant.com
```

---

## Status Codes Reference

| Code | Description | Usage |
|------|-------------|-------|
| 200 | OK | Successful GET/POST |
| 302 | Redirect | After login/logout |
| 400 | Bad Request | Validation error |
| 401 | Unauthorized | Not authenticated |
| 404 | Not Found | Route doesn't exist |
| 500 | Server Error | Internal error |

---

## Content Types

All responses are either:
- `text/html` (rendered EJS templates)
- `application/json` (future API endpoints)

---

This documentation covers all currently implemented routes. As new features are added, this document will be updated accordingly.
