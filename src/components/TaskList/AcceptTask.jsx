import React from 'react'

const AcceptTask = ({ data, updateTaskStatus }) => {
    return (
        <div className='shrink-0 h-full w-75 p-5 bg-red-400 rounded-xl '>
            <div className='flex justify-between items-center'>
                <h3 className='bg-red-600 text-sm px-3 py-1 rounded'>{data.category}</h3>
                <h4 className='text-sm'>{data.taskDate}</h4>
            </div>
            <h2 className='mt-5 text-2xl font-semibold'>{data.taskTitle}</h2>
            <p className='text-sm mt-2'>{data.taskDescription}</p>
            <div className='flex justify-between mt-4'>
                <button onClick={() => updateTaskStatus(data.taskTitle, { completed: true })} className='bg-green-500 py-1 px-2 text-sm cursor-pointer'>Mark as Completed</button>
                <button onClick={() => updateTaskStatus(data.taskTitle, { failed: true })} className='bg-red-500 py-1 px-2 text-sm cursor-pointer'>Mark as Failed</button>
            </div>
        </div>
    )
}

export default AcceptTask