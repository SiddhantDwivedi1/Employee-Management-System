# 🧑‍💼 EMS - Employee Management System

A role-based task management web app where an admin can create and assign tasks to employees, and employees can accept, complete, or fail them while tracking progress on a personal dashboard.

## 🚀 Live Demo

[View Live Demo](https://employee-management-system-red-mu.vercel.app)

## ✨ Features

**Authentication**

- Login page with role-based redirect (Admin / Employee)
- Auth state shared across the app using React Context

**Admin Dashboard**

- Create new tasks with title, description, date, category and assignee
- View all tasks across employees
- Task count summary per employee

**Employee Dashboard**

- Personalized dashboard with task counters (New, Accepted, Completed, Failed)
- Task cards for each state: New, Accepted, Completed and Failed
- Accept a task, then mark it as completed or failed

**Data Persistence**

- Users and tasks are stored in the browser's localStorage, so data survives page refreshes

## 🛠️ Tech Stack

- **Frontend:** React.js, Vite
- **Styling:** Tailwind CSS
- **State Management:** React Context API
- **Storage:** Browser localStorage
- **Deployment:** Vercel

## 📁 Project Structure

```
src/
├── components/
│   ├── Auth/            # Login
│   ├── Dashboard/       # AdminDashboard, EmployeeDashboard
│   ├── other/           # Header, CreateTask, AllTask, TaskListNumbers
│   └── TaskList/        # TaskList, NewTask, AcceptTask, CompleteTask, FailedTask
├── context/             # AuthProvider (global auth and task state)
├── utils/               # localStorage helpers
├── App.jsx
└── main.jsx
```

## ⚙️ Run Locally

1. Clone the repository
   ```bash
   git clone https://github.com/SiddhantDwivedi1/Employee-Management-System
   cd ems
   ```
2. Install dependencies
   ```bash
   npm install
   ```
3. Start the development server
   ```bash
   npm run dev
   ```
4. Open `http://localhost:5173`

## 🔐 Demo Login

| Role     | Email               | Password |
| -------- | ------------------- | -------- |
| Admin    | admin@gmail.com     | 123      |
| Employee | employee2@gmail.com | 123      |

> Demo credentials for testing only. Data is stored in your browser, so it stays on your device.

## 📚 What I Learned

- Building role-based views and conditional routing in React
- Sharing state across components with the Context API
- Persisting app data with localStorage
- Structuring a project into reusable components

## 🔮 Future Improvements

- Backend with a database (Node.js, Express, MySQL)
- Secure authentication with JWT and hashed passwords
- Task deadlines and email notifications

## 👨‍💻 Author

**Siddhant Dhar Dwivedi**

- GitHub: [SiddhantDwivedi1](https://github.com/SiddhantDwivedi1)
- LinkedIn: [siddhantdwivedi25](https://linkedin.com/in/siddhantdwivedi25)
