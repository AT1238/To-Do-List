# To-Do List App

A premium, glassmorphism-styled To-Do List application with physics-based drag-and-drop interactions.
Evolution of a simple Kanban board into a robust offline-capable desktop application.

## 🚀 Features

*   **Premium UI**: Glassmorphism design system with dynamic lighting effects.
*   **Physics Drag & Drop**: Tasks have weight and fluid momentum physics.
*   **Local Persistence**: Backend using Node.js + SQLite for reliable data saving.
*   **Desktop Ready**: packaged as a standalone executable.

## 🛠️ Installation & Usage

### Method 1: Run the Executable (Windows)
1.  Double-click `start-app.bat`.
2.  The application will open in your default browser at `http://localhost:3000`.
3.  Keep the terminal window open while using the app.

### Method 2: Development
1.  Install Node.js.
2.  Install dependencies:
    ```bash
    npm install
    cd server && npm install
    ```
3.  Run the frontend and backend:
    ```bash
    # Root (Frontend)
    npm run dev
    
    # Server (Backend)
    cd server && node server.js
    ```

## 🏗️ Tech Stack

*   **Frontend**: Vanilla JavaScript, Vite, CSS Variables
*   **Backend**: Node.js, Express
*   **Database**: SQLite
*   **Packaging**: Vercel pkg

## 📝 License

MIT
