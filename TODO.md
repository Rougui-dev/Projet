# TODO: Fix JWT Malformed Error

## Tasks
- [x] Update frontend/src/pages/Connexion.jsx to store JWT token in localStorage after successful login
- [x] Create a utility function to attach Authorization header with Bearer token to API requests
- [x] Update backend/middlewares/authMiddleware.js to add better error handling for malformed tokens
- [ ] Test the login flow and verify token is sent correctly in protected routes

## Status
- Analysis complete: The error occurs because the frontend does not store or send the JWT token in Authorization headers for protected API calls.
- Plan approved: Proceed with implementation.
