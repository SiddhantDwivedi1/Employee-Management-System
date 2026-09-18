import React from 'react'

const NewTask = ({ data, updateTaskStatus }) => {
    return (
        <div className='shrink-0 h-full w-75 p-5 bg-green-400 rounded-xl '>
            <div className='flex justify-between items-center'>
                <h3 className='bg-red-600 text-sm px-3 py-1 rounded'>{data.category}</h3>
                <h4 className='text-sm'>{data.taskDate}</h4>
            </div>
            <h2 className='mt-5 text-2xl font-semibold'>{data.taskTitle}</h2>
            <p className='text-sm mt-2'>{data.taskDescription}</p>
            <div className='mt-4'>
                <button onClick={() => updateTaskStatus(data.taskTitle, { active: true })} className='bg-emerald-600 text-white py-1 px-3 rounded text-sm cursor-pointer'>
                    Accept Task
                </button>
            </div>
        </div>
    )
}

export default NewTask