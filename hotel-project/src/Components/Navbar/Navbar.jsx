import React from 'react'

function Navbar() {
  return (
    <div className='flex justify-between p-3 rounded my-2 mx-2'>
        <div><h1 className='text-3xl text-black '>Car Wibsite</h1></div>
        <ul className='flex gap-10 '>
            <li className='text-xl '>Home</li>
            <li className='text-xl '>About</li>
            <li className='text-xl '>Contact</li>
        </ul>
    </div>
  )
}

export default Navbar