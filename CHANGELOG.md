# Changelog

## [1.0.0] - 2026-10-31

Final release of BookFlow, the Systems III library web app. The project is complete and no longer actively developed.

### Fixed
- Ratings & reviews now work end to end: added the missing `/reviews` API and `books`/`reviews` tables
- Log out now ends the server session (added `/logout`)
- Session is restored on page load (added `/session`, frontend now calls it)
- Login cookie is actually kept (`withCredentials` on all requests)
- Posting news no longer fails on the missing `slug` field
- Signup only reports success when the account was really created; no more password in localStorage
- Editing a review pre-selects the right book and star rating

### Security
- Passwords hashed with bcrypt
- Session secret, DB name and CORS origins moved to environment variables
- `.env` removed from the repository; `.env.example` added
- Users can only edit or delete their own reviews

### Project
- `db/schema.sql` with seed books
- Cleaned backend dependencies, added `npm start`
- Build output no longer committed; CI builds it and attaches `bookflow-v1.0.0.tar.gz` to this release
- README rewritten with setup and API reference; MIT license

## [0.1.0] - 2024-07

Course submission for Systems III.
