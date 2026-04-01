# React Authentication App

A React-based authentication system with role-based access control, built with TypeScript and Tailwind CSS. Features user registration, login, and role-based dashboards (Admin/User) with data stored in local storage.

## Features

- User registration and login system
- Role-based access control (Admin/User roles)
- Local storage for user data persistence
- **Todo List Management**: Create, complete, and delete tasks
- **Role-Based Todo Access**: Users manage their own todos, admins can view all
- Responsive design with Tailwind CSS
- TypeScript for type safety
- Component-based architecture
- Vite for fast development

## Authentication Features

- **Registration**: Create new accounts with username, password, and role selection
- **Login**: Secure login with credential validation
- **Role-Based Access**: Different dashboard views for Admin and User roles
- **Todo Management**: Users can create and manage personal tasks; admins can view all user tasks
- **Persistent Sessions**: User sessions maintained via local storage
- **Logout**: Secure logout functionality

## Getting Started

### Prerequisites

- Node.js (v14 or later)
- npm or yarn

### Installation

1. Clone the repository or download the source code

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Start the development server:
```bash
npm run dev
# or
yarn dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Usage

1. **Register**: Create a new account by selecting a role (User or Admin)
2. **Login**: Use your credentials to log in
3. **Dashboard**: Access role-specific features based on your account type
4. **Manage Todos**: Add, complete, and delete tasks (admins can view all user tasks)
5. **Logout**: Securely log out when done

## User Roles

- **User**: Access to basic features, personal data, and personal todo management
- **Admin**: Full access including user management, system features, and ability to view all user todos

## Data Storage

User data is stored locally in the browser's local storage:
- User credentials and roles
- Current session information
- Todo list items with completion status
- No external database required

## Building for Production

To build the project for production:

```bash
npm run build
# or
yarn build
```

The built files will be in the `dist` directory.

## Getting Started

### Prerequisites

- Node.js (v14 or later)
- npm or yarn

### Installation

1. Clone the repository or download the source code

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Start the development server:
```bash
npm run dev
# or
yarn dev
```

4. Open your browser and navigate to `http://localhost:5173` (or the URL shown in your terminal)

## Building for Production

To build the project for production:

```bash
npm run build
# or
yarn build
```

The built files will be in the `dist` directory.

## Customization

### Colors

The main colors used in this template are:

- Black: Primary background color
- Gold/Amber: Accent color for highlights and important elements
- Silver/Gray: Secondary text and background colors

You can customize these colors in the `tailwind.config.js` file.

### Components

The authentication system is organized into reusable components:

- `Login.tsx`: User login form
- `Register.tsx`: User registration form with role selection
- `Dashboard.tsx`: Role-based dashboard with different views for Admin/User
- `TodoList.tsx`: Todo management with role-based access control

## Flask Backend (Separate)

This repository also includes a minimal Flask application that serves a simple greeting view. It runs independently from the React authentication system.

### Running the Flask App

1. (Optional) Create and activate a virtual environment:
   ```bash
   python -m venv venv
   venv\Scripts\activate  # on Windows
   ```
2. Install Flask:
   ```bash
   pip install flask
   ```
3. Start the server:
   ```bash
   python app.py
   ```
4. Open `http://127.0.0.1:5000/` in your web browser to see the greeting.

## License

This project is open source and available under the [MIT License](LICENSE).
   ```bash
   python app.py
   ```
4. Visit `http://127.0.0.1:5000/` in your browser to see the greeting.
