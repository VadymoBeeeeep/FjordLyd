# Concert Website

This project is a web application for a three-day music concert, featuring user registration, ticket purchasing, and shift management for volunteers. Below are the details for setting up and using the application.

## Features

- User registration and login
- Ticket purchasing system
- Shift assignment for volunteers
- Database integration for managing users, tickets, and shifts

## Technologies Used

- Node.js
- Express.js
- SQL (for database management)
- JavaScript (for client-side interactions)
- HTML/CSS (for front-end development)

## Project Structure

```
concert-website
├── src
│   ├── controllers        # Contains business logic for handling requests
│   ├── models             # Defines data models for users, tickets, and shifts
│   ├── routes             # API routes for authentication, ticket management, and shifts
│   ├── database           # SQL schema and migration files
│   ├── views              # HTML files for the user interface
│   ├── public             # Static files (CSS and JavaScript)
│   └── app.js             # Main application file
├── package.json           # Project dependencies and scripts
├── server.js              # Entry point for the server
└── README.md              # Project documentation
```

## Setup Instructions

1. **Clone the repository:**
   ```
   git clone <repository-url>
   cd concert-website
   ```

2. **Install dependencies:**
   ```
   npm install
   ```

3. **Set up the database:**
   - Create a database and run the SQL scripts located in `src/database/schema.sql` and `src/database/migrations/001_initial_setup.sql` to set up the necessary tables.

4. **Run the application:**
   ```
   node server.js
   ```

5. **Access the application:**
   Open your web browser and navigate to `http://localhost:3000` to view the concert website.

## Usage

- **Register:** Navigate to the registration page to create a new user account.
- **Login:** Use your credentials to log in to the application.
- **Purchase Tickets:** After logging in, you can view available tickets and purchase them.
- **Manage Shifts:** Volunteers can view and manage their assigned shifts.

## Contributing

Contributions are welcome! Please submit a pull request or open an issue for any enhancements or bug fixes.

## License

This project is licensed under the MIT License.