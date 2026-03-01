import React from 'react'

const Card = (props) => {
    return (
        <div key={props.idx} className='w-full sm:w-75 p-6 text-center rounded-2xl flex flex-col items-center bg-white border border-gray-200 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 text-black break-all'>

            <div className='h-24 w-24 rounded-full p-1 bg-linear-to-tr from-blue-500 to-emerald-400'>
                <img className='h-full w-full rounded-full bg-white object-cover object-center' src={props.elem.imageURl} alt="User Profile" />
            </div>

            <h1 className='text-2xl mt-4 font-bold text-gray-800 tracking-tight'>{props.elem.userName}</h1>

            <h5 className='px-3 py-1 bg-blue-50 rounded-full text-sm font-bold text-blue-500 mt-2'>{props.elem.userRole}</h5>

            <p className='to-gray-500 text-sm mt-4 font-medium leading-relaxed min-h-12'>{props.elem.userDesc}</p>

            <button onClick={() => {
                props.deleteHandler(props.idx)
            }} className='w-full mt-6 px-6 py-2.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-600 hover:text-white font-bold text-xs uppercase tracking-wider transition-colors duration-200 cursor-pointer active:scale-95'>Remove</button>
        </div>
    )
}

export default Card
