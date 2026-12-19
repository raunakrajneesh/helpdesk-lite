# Code0 Development Notes

## 1. Express server setup
- **Prompt:** Create server/index.js (Express, CommonJS) with a GET /api/health route returning {status:"ok"}, and server/package.json. Install express, mongoose, cors and dotenv.
- **What Code0 did:** Created index.js and package.json, installed the packages, and tested the health endpoint itself.
- **What I checked myself:** Ran node index.js and opened the health URL. Checked git status so .env and node_modules were not committed.
- **Outcome:** Working server, pushed to GitHub.

## 2.
Task: MongoDB connection and error handling
What Code0 did: planned and edited server/index.js, then syntax-checked it
What I checked myself: ran the server and confirmed the live Atlas connection, and fixed a DNS/SRV problem by switching to the standard connection string
Outcome: server connects to MongoDB, pushed to GitHub
## 3
Code0 built the model, controller, routes and middleware, and its security review flagged the 72-byte bcrypt limit (it added validation) and the missing rate limiting (not added). Code0 couldn't install packages, so you ran npm install yourself. You tested register, login and the duplicate-email error. Then commit with git add ., git commit -m "Add note 3" and git push.
## 4
Code0 built the ticket model, controller and routes, but skipped live tests. You tested create, list, the admin status update, an invalid ID and an empty-title case yourself. Then commit it with git add ., git commit -m "Add note 4" and git push.
## 5. Dashboard status workflow bug fix

- **Prompt:** Inspect and debug the admin ticket status update workflow, including filtering, ticket counts, API integration and role-based access.
- **What CodeZero did:** Identified two dashboard bugs in `client/src/pages/Tickets.jsx`. Fixed the Open requests count so it uses all tickets, and fixed ticket-list state after an admin changes a ticket status.
- **What I checked myself:** Reviewed the CodeZero explanation and confirmed that the client production build and lint commands passed.
- **Outcome:** Dashboard state fix completed. Browser-level verification is pending.
- **Limitations:** No automated frontend test framework was configured.
