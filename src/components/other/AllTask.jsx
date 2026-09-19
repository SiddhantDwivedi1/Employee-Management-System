import React, { useContext, useState } from "react";
import { AuthContext } from "../../context/AuthProvider";

const AllTask = () => {
    const [userData, setUserData] = useContext(AuthContext);
    const [expandedName, setExpandedName] = useState(null);

    if (!userData) return null;

    const toggleExpand = (firstName) => {
        setExpandedName(expandedName === firstName ? null : firstName);
    };

    const deleteTask = (firstName, taskTitle) => {
        const confirmed = window.confirm(`Delete task "${taskTitle}"? This can't be undone.`);
        if (!confirmed) return;

        const updatedData = userData.map((emp) => {
            if (emp.firstName !== firstName) return emp;

            const updatedTasks = emp.tasks.filter((t) => t.taskTitle !== taskTitle);
            const taskNumber = {
                newTask: updatedTasks.filter((t) => t.newTask).length,
                active: updatedTasks.filter((t) => t.active).length,
                completed: updatedTasks.filter((t) => t.completed).length,
                failed: updatedTasks.filter((t) => t.failed).length,
            };

            return { ...emp, tasks: updatedTasks, taskNumber };
        });

        setUserData(updatedData);
        localStorage.setItem('employees', JSON.stringify(updatedData));

        const loggedInUser = localStorage.getItem('loggedInUser');
        if (loggedInUser) {
            const parsed = JSON.parse(loggedInUser);
            if (parsed.data && parsed.data.firstName === firstName) {
                const updatedEmployee = updatedData.find((e) => e.firstName === firstName);
                localStorage.setItem('loggedInUser', JSON.stringify({ role: 'employee', data: updatedEmployee }));
            }
        }
    };

    const statusLabel = (task) => {
        if (task.completed) return { text: 'Completed', color: 'bg-green-500' };
        if (task.failed) return { text: 'Failed', color: 'bg-blue-500' };
        if (task.active) return { text: 'Active', color: 'bg-red-500' };
        if (task.newTask) return { text: 'New', color: 'bg-yellow-500' };
        return { text: 'Unknown', color: 'bg-gray-500' };
    };

    return (
        <div className="bg-[#1c1c1c] p-5 rounded mt-5 ">
            <div className="bg-red-400 mb-2 py-2 px-4 flex justify-between rounded">
                <h2 className="text-lg font-medium w-1/5">Employee Name</h2>
                <h3 className="text-lg font-medium w-1/5">New Task</h3>
                <h5 className="text-lg font-medium w-1/5">Active Task</h5>
                <h5 className="text-lg font-medium w-1/5">Completed</h5>
                <h5 className="text-lg font-medium w-1/5">Failed</h5>
            </div>

            <div className="h-[80%] ">
                {userData.map(function (elem, idx) {
                    const isExpanded = expandedName === elem.firstName;
                    return (
                        <div key={idx} className="mb-2">
                            <div
                                onClick={() => toggleExpand(elem.firstName)}
                                className="border-2 border-emerald-500 py-2 px-4 flex justify-between rounded cursor-pointer hover:bg-emerald-950"
                            >
                                <h2 className="text-lg font-medium w-1/5">{elem.firstName}</h2>
                                <h3 className="text-lg font-medium w-1/5 text-blue-400">{elem.taskNumber.newTask}</h3>
                                <h5 className="text-lg font-medium w-1/5 text-yellow-400">{elem.taskNumber.active}</h5>
                                <h5 className="text-lg font-medium w-1/5 text-white">{elem.taskNumber.completed}</h5>
                                <h5 className="text-lg font-medium w-1/5 text-red-600">{elem.taskNumber.failed}</h5>
                            </div>

                            {isExpanded && (
                                <div className="bg-[#2a2a2a] rounded-b p-3 mt-1">
                                    {elem.tasks.length === 0 ? (
                                        <p className="text-gray-400 text-sm">No tasks.</p>
                                    ) : (
                                        elem.tasks.map((task, tIdx) => {
                                            const status = statusLabel(task);
                                            return (
                                                <div key={tIdx} className="flex items-center justify-between py-2 border-b border-gray-700 last:border-none">
                                                    <div>
                                                        <p className="text-white font-medium">{task.taskTitle}</p>
                                                        <span className={`text-xs px-2 py-0.5 rounded ${status.color} text-white`}>{status.text}</span>
                                                    </div>
                                                    <button
                                                        onClick={() => deleteTask(elem.firstName, task.taskTitle)}
                                                        className="bg-red-600 hover:bg-red-700 text-white text-sm px-3 py-1 rounded cursor-pointer"
                                                    >
                                                        Delete
                                                    </button>
                                                </div>
                                            );
                                        })
                                    )}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default AllTask;