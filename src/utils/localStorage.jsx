const employees = [
    {
        "id": 1,
        "firstName": "Rashi",
        "email": "employee1@gmail.com",
        "password": "123",
        "taskNumber": {
            "active": 2,
            "newTask": 1,
            "completed": 2,
            "failed": 1
        },
        "tasks": [
            {
                "active": true,
                "newTask": true,
                "completed": false,
                "failed": false,
                "taskTitle": "Build Login Page",
                "taskDescription": "Create a responsive login page with email and password fields.",
                "taskDate": "2026-09-07",
                "category": "Frontend"
            },
            {
                "active": true,
                "newTask": false,
                "completed": false,
                "failed": false,
                "taskTitle": "Fix Navbar Bug",
                "taskDescription": "Fix the navigation menu issue on the dashboard.",
                "taskDate": "2026-09-06",
                "category": "Bug Fixing"
            },
            {
                "active": false,
                "newTask": false,
                "completed": true,
                "failed": false,
                "taskTitle": "Create Dashboard",
                "taskDescription": "Develop the main employee dashboard UI.",
                "taskDate": "2026-09-04",
                "category": "Frontend"
            },
            {
                "active": false,
                "newTask": false,
                "completed": true,
                "failed": false,
                "taskTitle": "Database Setup",
                "taskDescription": "Set up the initial database structure for the project.",
                "taskDate": "2026-09-03",
                "category": "Database"
            },
            {
                "active": false,
                "newTask": false,
                "completed": false,
                "failed": true,
                "taskTitle": "API Integration",
                "taskDescription": "Integrate the employee API with the dashboard.",
                "taskDate": "2026-09-02",
                "category": "Backend"
            }
        ]
    },

    {
        "id": 2,
        "firstName": "Siddhant",
        "email": "employee2@gmail.com",
        "password": "123",
        "taskNumber": {
            "active": 2,
            "newTask": 1,
            "completed": 2,
            "failed": 1
        },
        "tasks": [
            {
                "active": true,
                "newTask": true,
                "completed": false,
                "failed": false,
                "taskTitle": "Design Profile Page",
                "taskDescription": "Design and implement the employee profile page.",
                "taskDate": "2026-09-07",
                "category": "UI/UX"
            },
            {
                "active": true,
                "newTask": false,
                "completed": false,
                "failed": false,
                "taskTitle": "Write Unit Tests",
                "taskDescription": "Write unit tests for the authentication module.",
                "taskDate": "2026-09-06",
                "category": "Testing"
            },
            {
                "active": false,
                "newTask": false,
                "completed": true,
                "failed": false,
                "taskTitle": "Update Documentation",
                "taskDescription": "Update the project documentation with installation steps.",
                "taskDate": "2026-09-05",
                "category": "Documentation"
            },
            {
                "active": false,
                "newTask": false,
                "completed": true,
                "failed": false,
                "taskTitle": "Create User Model",
                "taskDescription": "Create the user model and required database fields.",
                "taskDate": "2026-09-03",
                "category": "Backend"
            },
            {
                "active": false,
                "newTask": false,
                "completed": false,
                "failed": true,
                "taskTitle": "Deploy Application",
                "taskDescription": "Deploy the latest version of the application.",
                "taskDate": "2026-09-01",
                "category": "Deployment"
            }
        ]
    },

    {
        "id": 3,
        "firstName": "Suhani",
        "email": "employee3@gmail.com",
        "password": "123",
        "taskNumber": {
            "active": 3,
            "newTask": 1,
            "completed": 2,
            "failed": 0
        },
        "tasks": [
            {
                "active": true,
                "newTask": true,
                "completed": false,
                "failed": false,
                "taskTitle": "Create Employee Form",
                "taskDescription": "Build a form for adding new employees.",
                "taskDate": "2026-09-07",
                "category": "Frontend"
            },
            {
                "active": true,
                "newTask": false,
                "completed": false,
                "failed": false,
                "taskTitle": "Optimize API",
                "taskDescription": "Improve the response time of employee APIs.",
                "taskDate": "2026-09-06",
                "category": "Backend"
            },
            {
                "active": true,
                "newTask": false,
                "completed": false,
                "failed": false,
                "taskTitle": "Add Search Feature",
                "taskDescription": "Add search functionality to the employee list.",
                "taskDate": "2026-09-05",
                "category": "Frontend"
            },
            {
                "active": false,
                "newTask": false,
                "completed": true,
                "failed": false,
                "taskTitle": "Setup Git Repository",
                "taskDescription": "Initialize Git and push the project to GitHub.",
                "taskDate": "2026-09-03",
                "category": "Development"
            },
            {
                "active": false,
                "newTask": false,
                "completed": true,
                "failed": false,
                "taskTitle": "Create Database",
                "taskDescription": "Create the required database and collections.",
                "taskDate": "2026-09-02",
                "category": "Database"
            }
        ]
    },

    {
        "id": 4,
        "firstName": "Sunny",
        "email": "employee4@gmail.com",
        "password": "123",
        "taskNumber": {
            "active": 2,
            "newTask": 1,
            "completed": 2,
            "failed": 1
        },
        "tasks": [
            {
                "active": true,
                "newTask": true,
                "completed": false,
                "failed": false,
                "taskTitle": "Implement Attendance",
                "taskDescription": "Create the employee attendance functionality.",
                "taskDate": "2026-09-07",
                "category": "Development"
            },
            {
                "active": true,
                "newTask": false,
                "completed": false,
                "failed": false,
                "taskTitle": "Fix Responsive Layout",
                "taskDescription": "Fix layout issues on tablet and mobile screens.",
                "taskDate": "2026-09-06",
                "category": "Frontend"
            },
            {
                "active": false,
                "newTask": false,
                "completed": true,
                "failed": false,
                "taskTitle": "Create Reports",
                "taskDescription": "Create employee attendance reports.",
                "taskDate": "2026-09-04",
                "category": "Reports"
            },
            {
                "active": false,
                "newTask": false,
                "completed": true,
                "failed": false,
                "taskTitle": "Update Dependencies",
                "taskDescription": "Update outdated project dependencies.",
                "taskDate": "2026-09-03",
                "category": "Maintenance"
            },
            {
                "active": false,
                "newTask": false,
                "completed": false,
                "failed": true,
                "taskTitle": "Performance Testing",
                "taskDescription": "Test the application performance under load.",
                "taskDate": "2026-09-01",
                "category": "Testing"
            }
        ]
    },

    {
        "id": 5,
        "firstName": "Tanishq",
        "email": "employee5@gmail.com",
        "password": "123",
        "taskNumber": {
            "active": 2,
            "newTask": 1,
            "completed": 2,
            "failed": 1
        },
        "tasks": [
            {
                "active": true,
                "newTask": true,
                "completed": false,
                "failed": false,
                "taskTitle": "Build Leave Module",
                "taskDescription": "Develop the employee leave request module.",
                "taskDate": "2026-09-07",
                "category": "Development"
            },
            {
                "active": true,
                "newTask": false,
                "completed": false,
                "failed": false,
                "taskTitle": "Add Form Validation",
                "taskDescription": "Add validation to all employee forms.",
                "taskDate": "2026-09-06",
                "category": "Frontend"
            },
            {
                "active": false,
                "newTask": false,
                "completed": true,
                "failed": false,
                "taskTitle": "Create Leave API",
                "taskDescription": "Create backend APIs for employee leave requests.",
                "taskDate": "2026-09-04",
                "category": "Backend"
            },
            {
                "active": false,
                "newTask": false,
                "completed": true,
                "failed": false,
                "taskTitle": "Design Leave UI",
                "taskDescription": "Design the user interface for leave management.",
                "taskDate": "2026-09-03",
                "category": "UI/UX"
            },
            {
                "active": false,
                "newTask": false,
                "completed": false,
                "failed": true,
                "taskTitle": "Test Leave System",
                "taskDescription": "Test the leave system and identify remaining issues.",
                "taskDate": "2026-09-02",
                "category": "Testing"
            }
        ]
    }
];

const admin = [
    {
        "id": 1,
        "email": "admin@gmail.com",
        "password": "123"
    }
];

export const setLocalStorage = () => {
    localStorage.setItem('employees', JSON.stringify(employees))
    localStorage.setItem('admin', JSON.stringify(admin))
}
export const getLocalStorage = () => {
    const employees = JSON.parse(localStorage.getItem('employees'))
    const admin = JSON.parse(localStorage.getItem('admin'))

    return { employees, admin }

}