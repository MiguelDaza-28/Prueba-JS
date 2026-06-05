1. Project Overview
The Workspace Reservation System SPA is a Single Page Application built with JavaScript, Vite, TailwindCSS, and JSON Server. It simulates a workspace booking platform where users can authenticate, navigate through protected routes, and manage reservation data consumed from a simulated REST API.

1.1 Project Goals
    • Demonstrate role-based access control (RBAC) with two distinct user roles
    • Apply modular code organization following separation of concerns
    • Consume and manipulate data from a simulated REST API
    • Persist user sessions using browser localStorage
    • Protect routes based on authentication state and user role

1.2 Technology Stack
JavaScript
ES6+ — core application logic, DOM manipulation, async/await
Vite
Build tool and development server with hot module replacement
TailwindCSS
Utility-first CSS framework for styling
JSON Server
Simulated REST API with full CRUD support
Concurrently
Runs Vite and JSON Server simultaneously in one command
HTML5 / CSS3
Base markup and additional style overrides

2. Application Architecture
The project follows a layered MVC-inspired architecture adapted for vanilla JavaScript SPAs. Each layer has a single responsibility, making the codebase easy to extend and debug.

2.1 Folder Structure
src/
├── api/
│   └── http.js              HTTP client wrapper (fetch abstraction)
├── assets/                  Static assets (images, SVGs)
├── components/
│   ├── ReservationCard.js   Single reservation card (role-aware)
│   ├── ReservationModal.js  Create / Edit modal form
│   └── Sidebar.js           Navigation sidebar with logout
├── controllers/
│   ├── home.controller.js   Full CRUD logic for reservations
│   └── login.controller.js  Login form handling and session creation
├── router/
│   └── router.js            SPA router with route guards
├── services/
│   └── reservation.service.js  API calls for reservations
├── views/
│   ├── homeView.js          Main dashboard view
│   ├── loginView.js         Login screen view
│   └── notFound.js          404 page
├── utils.js                 Session helpers (save, get, remove, isAuth, isAdmin)
├── main.js                  Entry point — bootstraps router
└── style.css               Global styles

2.2 Layer Responsibilities
Layer
Files
Responsibility
Views
homeView, loginView, notFound
Return HTML template strings; trigger controller via setTimeout
Controllers
home.controller, login.controller
Attach DOM events, call services, update the UI
Services
reservation.service
Wrap HTTP calls into named, reusable functions
API
http.js
Centralized fetch wrapper with error handling
Router
router.js
Render views, manage history, enforce route guards
Utils
utils.js
Pure helpers for localStorage session management
Components
Sidebar, ReservationCard, ReservationModal
Reusable UI fragments returned as HTML strings

3. Roles and Permissions
The application implements two roles. Access is enforced both in the UI (buttons are hidden or shown based on role) and in the controller logic (server calls are guarded before execution).

3.1 Administrator (admin)
Allowed Actions
    • View all reservations
    • Create reservations
    • Edit any reservation
    • Delete any reservation
    • Approve pending reservations
    • Reject pending reservations
Restrictions
    • Cannot view another user's password
    • Cannot change user roles from the UI

3.2 Standard User (user)
Allowed Actions
    • Create reservations
    • View only their own reservations
    • Edit their own pending reservations
    • Cancel their own pending reservations
Restrictions
    • Cannot view other users' reservations
    • Cannot approve or reject reservations
    • Cannot edit approved/rejected reservations
    • Cannot access admin modules

4. Router and Route Guards
4.1 Available Routes
/
Login page — public, redirects to /home if already authenticated
/home
Main dashboard — private, requires valid session
*
Any other path renders the 404 Not Found view

4.2 Guard Logic
Route protection is enforced inside router.js on every navigation event (pushState and popstate):
    • If the user is authenticated and navigates to / → redirected to /home
    • If the user is NOT authenticated and navigates to /home → redirected to /
    • Unauthenticated users cannot access any private route by typing the URL directly

4.3 Session Persistence
Sessions are stored in localStorage as a JSON object containing id, name, and role. The isAuthenticated() utility reads this value on every route change, so the session survives page refreshes. Logout calls removeSession() which clears the key before navigating back to /.

5. CRUD — Reservations
5.1 Service Layer (reservation.service.js)
All API calls are centralized in the service file. Each function returns the parsed JSON response directly.
getReservations()
GET /reservations — returns all reservations
createReservation(data)
POST /reservations — creates a new reservation
updateReservation(id, data)
PATCH /reservations/:id — partial update (status, fields)
deleteReservation(id)
DELETE /reservations/:id — permanently removes a reservation

5.2 Operations by Role
Operation
Admin
User
Condition
Read reservations
All
Own only
Filtered by userId in controller
Create reservation
Yes
Yes
Status set to 'pending' automatically
Edit reservation
Any
Own + pending only
Guard check before API call
Delete reservation
Yes
No
Button not rendered for users
Approve reservation
Yes
No
Only shown when status = pending
Reject reservation
Yes
No
Only shown when status = pending
Cancel reservation
No
Own + pending only
Sets status to 'cancelled'

5.3 Reservation Status Flow
Every reservation is created with status: 'pending'. From there, the following transitions apply:
pending  →  approved
Admin clicks Approve button
pending  →  rejected
Admin clicks Reject button
pending  →  cancelled
User clicks Cancel button on their own reservation

5.4 Form Validations (ReservationModal)
    • All fields (workspace, date, start time, end time, reason) are required
    • Start hour must be strictly less than end hour — error shown inline if violated
    • Submit button is disabled while the API call is in progress to prevent duplicates
    • Any API error is displayed inside the modal without closing it

6. Data Model (db.json)
6.1 User
id
number — unique identifier
email
string — used for login
password
string — plain text for demo purposes only
role
string — 'admin' | 'user'
name
string — display name shown in the dashboard

6.2 Reservation
id
number — unique identifier (auto-assigned by JSON Server)
userId
number — foreign key referencing the user who created it
workspace
string — e.g., 'Sala A', 'Coworking', 'Auditorio'
date
string — ISO date format YYYY-MM-DD
startHour
string — HH:MM (24h format)
endHour
string — HH:MM (24h format)
reason
string — description of the booking purpose
status
string — 'pending' | 'approved' | 'rejected' | 'cancelled'

6.3 Test Credentials
Role
Email
Password
Administrator
admin@test.com
A123456
User
user@test.com
A123456
User 2
user2@test.com
A123456

7. Bug Fixes Applied
The base project was delivered with four intentional bugs. All were identified and corrected:

#
File
Bug
Fix Applied
1
router.js
No route guards — /home accessible without login; login accessible after auth
Added isAuthenticated() checks: redirect to /home if logged in at /, redirect to / if not logged in at /home
2
Sidebar.js
Logout navigated to / but never called removeSession() — session stayed in localStorage
Added removeSession() call before navigateTo('/')
3
reservation.service.js
Function exported as getReservation (no 's') but imported as getReservations in home.controller.js — runtime error
Renamed export to getReservations to match the import
4
home.controller.js
Double assignment: container.innerHTML = container.innerHTML = ... — DOM written twice unnecessarily
Removed duplicate assignment, kept a single container.innerHTML =

8. Setup and Installation
8.1 Prerequisites
    • Node.js v18 or higher
    • npm v9 or higher

8.2 Install Dependencies
npm install

8.3 Run the Project
npm run dev
This command launches both servers concurrently:
    • Vite dev server — http://localhost:5173
    • JSON Server (REST API) — http://localhost:3001

8.4 Available Scripts
npm run dev
Starts Vite + JSON Server concurrently (development)
npm run build
Builds the app for production
npm run preview
Previews the production build locally

9. Component Reference
Sidebar.js
    • Renders the left navigation panel
    • Contains a logout button that clears the session and redirects to /
    • Imported and used in homeView

ReservationCard.js
    • Receives a reservation object and the current user's role
    • Renders a card with colored status badge (yellow/green/red/gray)
    • Admin sees: Approve, Reject (if pending), Edit, Delete
    • User sees: Edit, Cancel (only if status is pending)

ReservationModal.js
    • Shared modal for both Create and Edit operations
    • Detects edit mode via the presence of a reservation argument
    • Pre-fills form fields when editing
    • Closes on backdrop click, X button, or Cancel button
    • Shows inline error messages for validation failures and API errors

10. Pending Modules (Future Development)
The following features are listed in the project canvas as pending for implementation:
    • Workspace CRUD — create, edit, and delete available spaces
    • Admin dashboard with statistics and charts
    • Search and filter reservations by date, workspace, or status
    • Notification system for reservation status changes
    • Advanced guards — role-based module restrictions beyond the current implementation
    • Pagination for large reservation lists