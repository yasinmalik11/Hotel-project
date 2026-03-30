import React from 'react'

function RightEnquiry(props) {
  return (
    <div className='w-full h-screen '>
        <div className=' h-screen px-10 py-20 mb-10 gap-10 justify-between  '>
            {props.task.map(function(elem,idx){
                return <div key={idx} className='gap-10 flex border-2 p-3 mb-10 justify-between' >
                    <h1  className='text-4xl text-black'>{elem.user}</h1>
                    <h1  className='text-4xl text-black'>{elem.password}</h1>
                    <h1  className='text-4xl text-black'>{elem.user}</h1>
                    <button onClick={(e)=>{
                        props.deletenote(e)
                    }} className='px-4 py-2 bg-red-600 rounded '>Delete</button>
                </div>  

            })}
        </div>
    </div>
  )
}

export default RightEnquiry