# HorrorVault API

## Student Information

- **Name:** Ashley Smith
- **Program:** Application Development and Delivery
- **Course:** Back-End Development
- **Institution:** RRC Polytechnic
- **Project:** Final Capstone Project
- **Date:** December 2026

## Project Overview

HorrorVault API is a RESTful API that allows users to browse horror
movies, create personal watchlists, and leave movie reviews.

I chose this project because I enjoy horror movies and wanted to
create an API based on something that interests me. This project
allowed me to apply the different concepts and skills I learned
throughout my Back-End Development course.

## Core Features

- Create, read, update, and delete horror movies.
- Create and manage personal watchlists.
- Create, update, and delete movie reviews.
- Filter movies by genre and release year.
- Sort movies by title and release year.
- Display movie titles in watchlists and reviews.
- Authenticate users using Firebase.
- Manage user and administrator permissions.
- Validate incoming request data.
- Handle errors and log HTTP requests.
- Test application functionality using automated tests.

## Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | Runs the application. |
| TypeScript | Provides type checking. |
| Express | Creates and manages API endpoints. |
| Firebase Authentication | Authenticates users. |
| Cloud Firestore | Stores application data. |
| Firebase Admin SDK | Connects the application to Firebase. |
| Joi | Validates request data. |
| Morgan | Logs HTTP requests. |
| Jest | Runs automated tests. |
| Supertest | Tests API endpoints. |
| Postman | Manually tests API endpoints. |
| Git and GitHub | Tracks and stores project changes. |
| Nodemon | Automatically restarts the development server. |

## Project Structure

The application is separated into different folders to keep
the code organized and easier to maintain.

```text
HorrorVault-API/
├── src/
│   ├── api/
│   │   └── v1/
│   │       ├── controllers/
│   │       ├── middleware/
│   │       ├── models/
│   │       ├── repositories/
│   │       ├── routes/
│   │       ├── schemas/
│   │       └── services/
│   ├── config/
│   ├── app.ts
│   └── server.ts
├── test/
├── secrets/
├── .gitignore
├── jest.config.js
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

| Folder | Purpose |
|---|---|
| Controllers | Handles requests and responses. |
| Middleware | Handles security, validation, and errors. |
| Models | Defines the structure of the data. |
| Repositories | Communicates with the database. |
| Routes | Defines API endpoints. |
| Schemas | Contains validation rules. |
| Services | Contains application logic. |
| Config | Contains Firebase configuration. |
| Test | Contains automated tests. |
| Secrets | Stores private Firebase credentials locally. |

## Installation and Setup

### Requirements

- Node.js
- npm
- Git
- Firebase account and project

### 1. Clone the Repository

```bash
git clone https://github.com/Ashley-Smith1/HorrorVault-API.git
```

### 2. Open the Project

```bash
cd HorrorVault-API
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Firebase

1. Create a project in the Firebase Console.
2. Enable Cloud Firestore.
3. Enable Firebase Authentication.
4. Enable the Email/Password sign-in provider.
5. Navigate to Project Settings and Service Accounts.
6. Generate a private service account key.
7. Create a `secrets` folder in the project root.
8. Save the credentials as:

```text
secrets/firebase-service-account.json
```

The secrets folder is included in `.gitignore` to prevent
private credentials from being uploaded to GitHub.

### 5. Start the Application

```bash
npm run dev
```

The application runs at:

```text
http://localhost:3000
```

### 6. Health Check

```text
GET /health
```

Expected response:

```json
{
    "status": "OK"
}
```

## Database

Cloud Firestore is used to store the application data.

The database contains three collections:

| Collection | Description |
|---|---|
| movies | Stores horror movie information. |
| watchlist | Stores personal watchlist entries. |
| reviews | Stores movie ratings and reviews. |

Watchlist entries and reviews are connected to movies
using a movie ID. They are also connected to users
using their Firebase user ID.

## API Endpoints

Base URL:

```text
http://localhost:3000/api/v1
```

### Movies

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | /movies | Get all movies | Public |
| GET | /movies/:id | Get a movie by ID | Public |
| POST | /movies | Create a movie | Admin |
| PUT | /movies/:id | Update a movie | Admin |
| DELETE | /movies/:id | Delete a movie | Admin |

### Watchlist

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | /watchlist | Get personal watchlist | Authenticated |
| GET | /watchlist/:id | Get a watchlist entry | Owner |
| POST | /watchlist | Create a watchlist entry | Authenticated |
| PUT | /watchlist/:id | Update a watchlist entry | Owner |
| DELETE | /watchlist/:id | Delete a watchlist entry | Owner |

### Reviews

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | /reviews | Get all reviews | Public |
| GET | /reviews/:id | Get a review by ID | Public |
| POST | /reviews | Create a review | Authenticated |
| PUT | /reviews/:id | Update a review | Owner |
| DELETE | /reviews/:id | Delete a review | Owner or Admin |

## Example Requests

### Create a Movie

POST `/api/v1/movies`

```json
{
    "title": "Sinister",
    "releaseYear": 2012,
    "genre": "Supernatural",
    "description": "A true crime writer discovers disturbing footage.",
    "director": "Scott Derrickson"
}
```

### Create a Watchlist Entry

POST `/api/v1/watchlist`

```json
{
    "movieId": "REPLACE_WITH_MOVIE_ID",
    "status": "To Watch",
    "dateAdded": "2026-12-06"
}
```

Available watchlist statuses:

- To Watch
- Watching
- Watched

### Create a Review

POST `/api/v1/reviews`

```json
{
    "movieId": "REPLACE_WITH_MOVIE_ID",
    "rating": 5,
    "comment": "Excellent horror movie.",
    "datePosted": "2026-12-06"
}
```

The movie ID should be replaced with an existing movie ID.

The user ID is automatically retrieved from Firebase
Authentication and does not need to be included in the
request body.

## Advanced Features

### Filtering

Users can filter movies by genre and release year.

| Filter | Example |
|---|---|
| Genre | `/movies?genre=Supernatural` |
| Release year | `/movies?releaseYear=2012` |
| Combined | `/movies?genre=Supernatural&releaseYear=2012` |

### Sorting

Users can sort movies by title or release year.

| Sort | Example |
|---|---|
| Title | `/movies?sortBy=title` |
| Oldest first | `/movies?sortBy=releaseYear&sortOrder=asc` |
| Newest first | `/movies?sortBy=releaseYear&sortOrder=desc` |

### Movie Title Integration

Watchlist and review GET responses include the associated
movie title.

The movie title is retrieved using the movie ID instead of
storing duplicate information in the database.

If the movie does not exist, the movie title returns null.

## Authentication and Authorization

Firebase Authentication is used to verify users before
allowing access to protected endpoints.

Protected requests require a valid Firebase ID token.

```text
Authorization: Bearer YOUR_FIREBASE_ID_TOKEN
```

Administrator permissions are assigned using Firebase
custom claims with the role set to `admin`.

The application supports two roles: user and admin.

| Permission | Guest | User | Admin |
|---|---|---|---|
| Browse movies | Yes | Yes | Yes |
| Filter and sort movies | Yes | Yes | Yes |
| Manage movies | No | No | Yes |
| Manage personal watchlist | No | Yes | Yes |
| Browse reviews | Yes | Yes | Yes |
| Create reviews | No | Yes | Yes |
| Update personal reviews | No | Yes | Yes |
| Delete personal reviews | No | Yes | Yes |
| Delete other users' reviews | No | No | Yes |

Ownership checks prevent users from modifying information
that belongs to another user.

Administrators can delete other users' reviews but cannot
edit them.

## Data Validation

Joi is used to validate incoming request data.

Validation includes:

- Required movie information.
- Valid movie release years.
- Valid watchlist statuses.
- Review ratings between 1 and 5.
- Valid date formats.
- Valid filtering and sorting parameters.
- Preventing users from submitting their own user ID.

Invalid data returns a 400 status code.

## Error Handling and Logging

Centralized error handling is used to return consistent
error messages.

Morgan is used to log HTTP requests in the terminal.
This helps with testing and troubleshooting the application.

### HTTP Status Codes

| Status Code | Description |
|---|---|
| 200 | Successful request |
| 201 | Resource created |
| 204 | Resource deleted |
| 400 | Invalid request |
| 401 | Authentication required or invalid |
| 403 | Permission denied |
| 404 | Resource or route not found |
| 500 | Internal server error |

Example error response:

```json
{
    "error": "Movie not found"
}
```

## Automated Testing

Jest and Supertest are used to test the application.

The tests cover:

- Health check endpoint.
- Movie, watchlist, and review CRUD operations.
- Request validation.
- Filtering and sorting.
- Movie title integration.
- Authentication and authorization.
- Ownership security.
- Administrator permissions.
- Error handling.

Mocked repositories and authentication are used to avoid
changing real information in the database during testing.

### Run All Tests

```bash
npm test
```

### Run Test Coverage

```bash
npm test -- --coverage
```

### Check TypeScript

```bash
npx tsc --noEmit
```

### Testing Results

| Test Suite | Number of Tests |
|---|---|
| Health Check | 1 |
| Movies | 27 |
| Watchlist | 16 |
| Reviews | 17 |
| Error Handling | 3 |
| Total | 64 |

### Test Coverage

| Coverage Type | Result | Required |
|---|---|---|
| Statements | 75.74% | 65% |
| Branches | 71.05% | 65% |
| Functions | 69.23% | 65% |
| Lines | 72.88% | 65% |

All 64 automated tests passed across 5 test suites.

The application exceeded the required 65% test coverage
in all four categories.

The required test coverage for the final milestone is 65%.

## Challenges and Learning

During this project, I experienced challenges with Firebase,
TypeScript, authentication, and automated testing.

I learned how the different layers of a back-end application
work together and why validation and security are important.

I also learned that when new features are added, existing
tests may need to be updated to make sure the application
continues to work correctly.

This project helped me become more comfortable with building
and testing a RESTful API.

## Future Improvements

Some features I would like to add in the future include:

- A front-end user interface.
- Movie posters and trailers.
- Movie recommendations.
- Searching movies by title.
- Average movie ratings.
- Improved database queries.
- Validation for associated movie IDs.
- Preventing duplicate watchlist entries.
- Online deployment.

## References

- [Node.js Documentation](https://nodejs.org/docs/latest/api/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [Express Documentation](https://expressjs.com/)
- [Firebase Documentation](https://firebase.google.com/docs)
- [Cloud Firestore Documentation](https://firebase.google.com/docs/firestore)
- [Firebase Authentication Documentation](https://firebase.google.com/docs/auth)
- [Joi Documentation](https://joi.dev/api/)
- [Morgan Documentation](https://github.com/expressjs/morgan)
- [Jest Documentation](https://jestjs.io/docs/getting-started)
- [Supertest Documentation](https://github.com/ladjs/supertest)
- [Postman Documentation](https://learning.postman.com/docs/)
- Back-End Development course materials and instructor demonstrations.