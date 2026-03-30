import React from 'react'

function Form() {
  return (
     <div>
        <div className='w-screen h-screen bg-gray-600 '> 
          <div className='w-fit h-90 bg-white rounded-xl absolute left-133 top-30 text-center'>
            <h1 className='m-3 text-blue-700 text-3xl font-bold'>Login Form</h1>
            
             <input type="text" placeholder='Enter Your Name' className='font-semibold mt-4 m-5 text-2xl border-2 border-gray-600 rounded-lg p-2 text-black' /><br />
              <input type="text" placeholder='Enter Your Name' className='font-semibold mt-5 m-5 text-2xl border-2 border-gray-600 rounded-lg p-2 text-black ' /><br />
              <button className='bg-blue-500 active:scale-95 px-10 py-2 text-2xl rounded-4xl mt-10 cursor-pointer hover:bg-blue-600'>Send</button>

          </div>
        </div>
    </div>  
    )
}

export default Form