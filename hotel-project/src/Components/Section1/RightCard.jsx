import React from 'react'

function RightCard(props,idx) {
  return (
    < div className='flex h-full shrink-0 w-70 relative rounded-3xl overflow-hidden'>
       <img className='h-full w-ful object-cover' src={props.img} alt="" />
       <div id='maindiv' className=' absolute top-0 left-0 w-full h-full  p-4 flex flex-col justify-between'>
        <h2 className='bg-white w-7 h-7 rounded-full font-semibold text-center '>{props.id}</h2>
        <div><p className='mb-3 text-white'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nostrum quis corporis quaerat delectus ducimus. Harum, sunt.</p>
        <div className='flex flex-row justify-between'>
            <button style={{backgroundColor:props.color}} className='px-5 py3  text-white rounded-4xl text-xl'>{props.tag}</button>
        <button className='bg-blue-700 text-white text-xl rounded-4xl px-5'> {props.id}</button></div>
        </div>
       </div>

    </div>
  )
}

export default RightCard