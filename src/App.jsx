import React, { useState } from 'react'
import Card from './components/Card'

const App = () => {

  const [userName, setUserName] = useState('')
  const [userRole, setUserRole] = useState('')
  const [imageURl, setImageURl] = useState('')
  const [userDesc, setUserDesc] = useState('')

  const [allUsers, setAllUsers] = useState([])

  const submitHandler = (e) => {
    e.preventDefault()
    const oldUsers = [...allUsers]
    oldUsers.push({ userName, userRole, imageURl, userDesc })
    setAllUsers(oldUsers)

    setUserName('')
    setUserRole('')
    setImageURl('')
    setUserDesc('')
  }

  const deleteHandler = (idx) => {
    const copyUser = [...allUsers]
    copyUser.splice(idx, 1)
    setAllUsers(copyUser)

  }

  return (
    <div className='min-h-screen p-5 bg-gray-50'>
      <h1 className='text-center text-4xl font-bold p-5  bg-linear-to-r from-blue-600 to-emerald-600 bg-clip-text bg- text-transparent lg:text-6xl'>Contact Manager</h1>
      <form onSubmit={(e) => submitHandler(e)} className='max-w-4xl mx-auto flex flex-wrap flex-col item-center p-6 bg-white rounded-xl border border-gray-200 shadow-md '>
        <h2 className='text-center text-2xl font-semibold text-gray-700 mb-4'>Add New Contact</h2>
        <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
          <input className='border border-gray-300 text-lg font-semibold px-4 py-2 rounded-lg focus:ring focus:ring-blue-400 outline-none m-2 transition-all'
            type="text" name="" id="" required
            placeholder='Enter Your Name'
            value={userName}
            onChange={(e) => {
              setUserName(e.target.value)
            }} />

          <input className='border border-gray-300 text-lg font-semibold px-4 py-2 rounded-lg focus:ring focus:ring-blue-400 outline-none m-2 transition-all'
            type="text" name="" id="" required
            placeholder='Enter Image URL'
            value={imageURl}
            onChange={(e) => {
              setImageURl(e.target.value)
            }} />

          <input className='border border-gray-300 text-lg font-semibold px-4 py-2 rounded-lg focus:ring focus:ring-blue-400 outline-none m-2 transition-all'
            type="text" name="" id="" required
            placeholder='Enter Role'
            value={userRole}
            onChange={(e) => {
              setUserRole(e.target.value)
            }} />

          <input className='border border-gray-300 text-lg font-semibold px-4 py-2 rounded-lg focus:ring focus:ring-blue-400 outline-none m-2 transition-all'
            type="text" name="" id="" required maxLength='40'
            placeholder='Enter Description (max 50 characters)'
            value={userDesc}
            onChange={(e) => {
              setUserDesc(e.target.value)
            }} />
        </div>

        <button className='mt-6 px-6 py-3 active:scale-95 cursor-pointer m-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition-transform'>Create User</button>
      </form>

      {/* <div className='flex flex-wrap px-4 py-10 gap-3'>
        <Card />
      </div> */}
      <div className='max-w-6xl mx-auto py-12 flex flex-wrap justify-center gap-6'>
        <h1 className='w-full text-center text-2xl font-semibold text-gray-700 mb-4'>
  Contact List
</h1>

        {allUsers.length > 0 ? (
          allUsers.map((elem, idx) => (
            <Card elem={elem} idx={idx} deleteHandler={deleteHandler} />
          )
          )) : (
          <p className='text-gray-400 text-lg italic'>No contacts added yet...</p>
        )}
      </div>

    </div>
  )
}

export default App
