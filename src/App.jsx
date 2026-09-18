import React, { useContext, useEffect, useState } from 'react'
import Login from './components/Auth/Login'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import { AuthContext } from './context/AuthProvider'

const App = () => {

  const [user, setUser] = useState(null)
  const [loggedInUserData, setLoggedInUserData] = useState(null)
  const [userData, setUserData] = useContext(AuthContext)

  useEffect(() => {
    const loggedInUser = localStorage.getItem('loggedInUser')
    if (loggedInUser) {
      const parsed = JSON.parse(loggedInUser)
      if (parsed.role) {
        setUser(parsed.role)
        setLoggedInUserData(parsed.data)
      }
    }
  }, [])

  const updateTaskStatus = (taskTitle, newStatus) => {
    const updatedTasks = loggedInUserData.tasks.map((t) =>
      t.taskTitle === taskTitle
        ? { ...t, active: false, newTask: false, completed: false, failed: false, ...newStatus }
        : t
    )

    const taskNumber = {
      newTask: updatedTasks.filter((t) => t.newTask).length,
      active: updatedTasks.filter((t) => t.active).length,
      completed: updatedTasks.filter((t) => t.completed).length,
      failed: updatedTasks.filter((t) => t.failed).length,
    }

    const updatedEmployee = { ...loggedInUserData, tasks: updatedTasks, taskNumber }

    setLoggedInUserData(updatedEmployee)
    localStorage.setItem('loggedInUser', JSON.stringify({ role: 'employee', data: updatedEmployee }))

    const updatedUserData = userData.map((emp) =>
      emp.firstName === updatedEmployee.firstName ? updatedEmployee : emp
    )
    setUserData(updatedUserData)
    localStorage.setItem('employees', JSON.stringify(updatedUserData))
  }

  const handleLogin = (email, password) => {
    if (email == 'admin@gmail.com' && password == '123') {
      setUser('admin')
      localStorage.setItem('loggedInUser', JSON.stringify({ role: 'admin' }))
    } else if (userData) {
      const employee = userData.find((e) => email == e.email && e.password == password)
      if (employee) {
        setUser('employee')
        setLoggedInUserData(employee)
        localStorage.setItem('loggedInUser', JSON.stringify({ role: 'employee', data: employee }))
      } else {
        alert("Invalid Credentials")
      }
    } else {
      alert("Invalid Credentials")
    }
  }

  return (
    <>
      {!user ? <Login handleLogin={handleLogin} /> : ''}
      {user == 'admin' ? (
        <AdminDashboard changeUser={setUser} />
      ) : user == 'employee' ? (
        <EmployeeDashboard changeUser={setUser} data={loggedInUserData} updateTaskStatus={updateTaskStatus} />
      ) : null}
    </>
  )
}

export default App