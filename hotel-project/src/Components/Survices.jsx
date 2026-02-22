import React from 'react'
import { MdApartment } from "react-icons/md";
import { MdOutlineRestaurant } from "react-icons/md";
import { FaSpa } from "react-icons/fa";

function Survices() {
  return (
    <> 
<div className='text-center mt-10 mb-10'><h3 className='text-orange-500 font-semibold tracking-widest uppercase'>OUR SURVICES</h3><h1 className='text-4xl text-gray-800  font-bold '>Explore Our SURVICES</h1></div>
 <section className=' '>
<div className='grid grid-cols-3 gap-10 p-10 '>

    <div className='bg-gray-100 hover:shadow-2xl py-9 text-orange-400 hover:text-white hover:bg-orange-500 transition-all duration-700 ease-in-out'>     
    <div className="flex gap-4  justify-center m-2 ">
   <MdApartment className='text-8xl  ' />

    </div>
      <div className='px-3 items-center text-center'>
            <h2 className='text-2xl my-2'>Full Name</h2>
            <p className=' my-2'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nobis totam possimus, assumenda quisquam rem volupt!</p>  
         </div>
   </div>
    <div className='bg-gray-100 hover:shadow-2xl py-9 text-orange-400  hover:bg-orange-500 hover:text-white transition-all duration-700 ease-in-out'>     
    <div className="flex gap-4  justify-center m-2">
    <MdOutlineRestaurant className='text-8xl' />

    </div>
      <div className='px-3 items-center text-center'>
            <h2 className='text-2xl my-2'>Full Name</h2>
            <p className=' my-2'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nobis totam possimus, assumenda quisquam rem volupt!</p>  
         </div>
   </div>
    <div className='bg-gray-100 hover:shadow-2xl py-9 text-orange-400 hover:text-white hover:bg-orange-500 transition-all duration-800 ease-in'>     
    <div className="flex gap-4  justify-center m-2">
    <FaSpa className='text-8xl'/>

    </div>
      <div className='px-3 items-center text-center'>
            <h2 className='text-2xl my-2'>Full Name</h2>
            <p className=' my-2'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nobis totam possimus, assumenda quisquam rem volupt!</p>  
         </div>
   </div>
     <div className='bg-gray-100 hover:shadow-2xl py-9 hover:bg-orange-500 transition-all duration-700 ease-in-out'>     
    <div className="flex gap-4  justify-center m-2">
    <div className="bg-gray-800 px-10 py-10 my-5 rounded-full hover:bg-orange-500 cursor-pointer transition">     
     {/* <FaFacebookF /> */}
    </div>
    </div>
      <div className='px-3 items-center text-center'>
            <h2 className='text-2xl my-2'>Full Name</h2>
            <p className=' my-2'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nobis totam possimus, assumenda quisquam rem volupt!</p>  
         </div>
   </div>
     <div className='bg-gray-100 hover:shadow-2xl py-9 hover:bg-orange-500 transition-all duration-700 ease-in-out'>     
    <div className="flex gap-4  justify-center m-2">
    <div className="bg-gray-800 px-10 py-10 my-5     rounded-full hover:bg-orange-500 cursor-pointer transition">     
     {/* <FaFacebookF /> */}
    </div>
    </div>
      <div className='px-3 items-center text-center'>
            <h2 className='text-2xl my-2'>Full Name</h2>
            <p className=' my-2'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nobis totam possimus, assumenda quisquam rem volupt!</p>  
         </div>
   </div>
     <div className='bg-gray-100 hover:shadow-2xl py-9 hover:bg-orange-500 transition-all duration-700 ease-in-out'>     
    <div className="flex gap-4  justify-center m-2">
    <div className="bg-gray-800 px-10 py-10 my-5     rounded-full hover:bg-orange-500 cursor-pointer transition">     
     {/* <FaFacebookF /> */}
    </div>
    </div>
      <div className='px-3 items-center text-center'>
            <h2 className='text-2xl my-2'>Full Name</h2>
            <p className=' my-2'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nobis totam possimus, assumenda quisquam rem volupt!</p>  
         </div>
   </div>
  </div>
    </section>
    
</>

  )
}

export default Survices