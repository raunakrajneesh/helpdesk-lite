# HelpDesk Lite

A lightweight internal helpdesk ticket management system built using the MERN stack. Users can register, log in, create support tickets and track their status. Administrators can view all tickets and update ticket statuses.

## Features

### Authentication
- User registration and login.
- JWT-based authentication.
- Password hashing using bcryptjs.
- Protected frontend routes.
- Role-based authorization.

### Ticket Management
- Create support tickets.
- Set priority: Low, Medium, High.
- View personal tickets.
- Filter tickets by status.
- View ticket details.

### Administration
- Admin dashboard displays all tickets.
- Admins can update ticket status.
- Status options: Open, In Progress, Resolved.
- Regular users cannot access admin status controls.

### User Interface
- Responsive React interface.
- Dashboard statistics.
- Loading, empty and error states.
- Form validation and API error handling.

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, Vite |
| Routing | React Router DOM |
| Styling | CSS |
| Backend | Node.js, Express |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Authentication | JWT |
| Password Security | bcryptjs |
| Validation | Express/Mongoose validation |
| Development | VS Code, CodeZero |

## Architecture

The application follows a client-server architecture.

1. React frontend handles the user interface.
2. API service sends HTTP requests to Express.
3. Express routes direct requests to controllers.
4. JWT middleware authenticates protected requests.
5. Mongoose communicates with MongoDB Atlas.
6. MongoDB stores users and tickets.

### Project Structure

```text
helpdesk-lite/
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── api.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── index.js
│   └── package.json
├── CODE0_NOTES.md
├── .gitignore
└── README.md

![Screenshot 1](screenshots/Screenshot%202026-12-19%20094000.png)
![Screenshot 2](screenshots/Screenshot%202026-12-19%20094028.png)
![Screenshot 3](screenshots/Screenshot%202026-12-19%20102031.png)
![Screenshot 4](screenshots/Screenshot%202026-12-19%20102036.png)
![Screenshot 5](screenshots/Screenshot%202026-12-19%20102041.png)