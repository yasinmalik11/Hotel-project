import React from 'react'

function Card(props) {
    
  return (
    
    <div className=' w-80 h-fit border-2 border-black overflow-hidden text-center rounded-2xl '>
      <img src={props.img} alt=""  />
        <h2 className='text-center text-3xl font-semibold'>{props.name}</h2>
        <p className='text-center text-2xl'>{props.age}</p>
        <button className='text-center text-2xl rounded-4xl px-6 m-5 py-2 bg-blue-600'>Button</button>
    </div>
    
  )
}

export default Card