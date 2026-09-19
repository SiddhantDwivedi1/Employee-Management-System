import React from 'react'

const CompleteTask = ({ data, updateTaskStatus }) => {
    return (
        <div className='shrink-0 h-full w-75 p-5 bg-blue-400 rounded-xl '>
            <div className='flex justify-between items-center'>
                <h3 className='bg-red-600 text-sm px-3 py-1 rounded'>{data.category}</h3>
                <h4 className='text-sm'>{data.taskDate}</h4>
            </div>
            <h2 className='mt-5 text-2xl font-semibold'>{data.taskTitle}</h2>
            <p className='text-sm mt-2'>
                {data.taskDescription}
            </p>
            <div className='mt-2'>
                <button className='w-full bg-green-500 rounded-sm cursor-pointer'>Completed</button>
            </div>
            <div className='mt-2'>
                <button onClick={() => updateTaskStatus(data.taskTitle, { active: true })} className='w-full bg-gray-600 text-white text-sm py-1 rounded-sm cursor-pointer'>Move to Active</button>
            </div>
        </div>
    )
}

export default CompleteTask