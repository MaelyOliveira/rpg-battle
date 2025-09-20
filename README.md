# RPG Battle Game

A turn-based RPG battle game built with Angular 20 and Node.js. Features special attacks, health management, and score ranking system.

## Prerequisites

- Node.js (version 18 or higher)
- npm (comes with Node.js)
- Angular CLI (version 20.3 or higher)

To install Angular CLI globally:
```bash
npm install -g @angular/cli
```

## Installation

Clone the repository:
```bash
git clone [YOUR_REPOSITORY_URL]
cd rpg-battle
```

Install frontend dependencies:
```bash
npm install
```

Install backend dependencies:
```bash
cd backend
npm install
cd ..
```

## Running the Application

Start the backend server:
```bash
cd backend
npm start
```
Backend will run on `http://localhost:3000`

Start the frontend development server:
```bash
ng serve
```
Application will be available at `http://localhost:4200`

## Project Structure

```
rpg-battle/
├── src/
│   ├── app/
│   │   ├── components/
│   │   └── services/
│   ├── assets/
│   └── styles.scss
├── backend/
│   ├── server.js
│   └── package.json
└── package.json
```

## Available Scripts

**Frontend:**
- `ng serve` - Development server
- `ng build` - Production build
- `ng test` - Run tests

**Backend:**
- `npm start` - Start server
- `npm run dev` - Development server with auto-reload

## Tech Stack

- Angular 18, TypeScript, Bootstrap 5, SCSS
- Node.js, Express, SQLite

## Development

Run the development server:
```bash
ng serve
```

Build for production:
```bash
ng build
```

Run tests:
```bash
ng test
```

---

This project was generated with Angular CLI version 20.3.2.

For more information on using the Angular CLI, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
