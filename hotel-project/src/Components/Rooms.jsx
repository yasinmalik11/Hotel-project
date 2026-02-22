import React from 'react'

function Rooms() {
  return (
    <>
    <div className='text-center'><h3 className='text-orange-500 font-semibold'>OUR ROOMS</h3><h1 className='text-gray-800 text-4xl font-bold '>Explore Our Rooms</h1></div>
<section className='bg-gray-200'>
    <div className='p-10 grid grid-cols-3 gap-4 '>
        <div className='bg-white rounded-xl hover:shadow-2xl hover:-translate-y-3 transition duration-500 '>
          <img src="https://media.istockphoto.com/id/1344771294/photo/happy-family-in-masks-enjoying-travel-together.webp?a=1&b=1&s=612x612&w=0&k=20&c=7moJA1zQvloaZDDInJdqaW6ucuxl1i2tIB008lzF2b8=" alt="" className='rounded-xl' />
          <div className='px-3 items-center'>
            <h2 className='text-2xl font-bold my-2'>Joulor Sulte</h2>
            <p className='text-justify my-2'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Beatae mollitia asperiores voluptatibus quo, ipsum sint velit.</p>
            <div className='w-full flex justify-between mb-3 '>
            <button className='px-3 py-2 bg-orange-400 justify-center text-white rounded-md font-semibold '>View Detail</button>
            <button className='px-3 py-2 bg-gray-900 justify-end text-white rounded-md font-semibold'>View Detail</button>
            </div>
            
          </div>
        </div>
      <div className='bg-white rounded-xl hover:shadow-2xl hover:-translate-y-3 transition duration-500  '>
          <img src="https://media.istockphoto.com/id/1344771294/photo/happy-family-in-masks-enjoying-travel-together.webp?a=1&b=1&s=612x612&w=0&k=20&c=7moJA1zQvloaZDDInJdqaW6ucuxl1i2tIB008lzF2b8=" alt="" className='rounded-xl' />
          <div className='px-3 items-center'>
            <h2 className='text-2xl font-bold my-2'>Executive Sulte</h2>
            <p className='text-justify my-2'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Beatae mollitia asperiores voluptatibus quo, ipsum sint velit.</p>
            <div className='w-full flex justify-between mb-3 '>
            <button className='px-3 py-2 bg-orange-400 justify-center text-white rounded-md font-semibold '>View Detail</button>
            <button className='px-3 py-2 bg-gray-900 justify-end text-white rounded-md font-semibold'>View Detail</button>
            </div>
            
          </div>
        </div>
         <div className='bg-white rounded-xl hover:shadow-2xl hover:-translate-y-3 transition duration-600 '>
          <img src="https://media.istockphoto.com/id/1344771294/photo/happy-family-in-masks-enjoying-travel-together.webp?a=1&b=1&s=612x612&w=0&k=20&c=7moJA1zQvloaZDDInJdqaW6ucuxl1i2tIB008lzF2b8=" alt="" className='rounded-xl' />
          <div className='px-3 items-center'>
            <h2 className='text-2xl font-bold my-2'>Super Deluxe</h2>
            <p className='text-justify my-2'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Beatae mollitia asperiores voluptatibus quo, ipsum sint velit.</p>
            <div className='w-full flex justify-between mb-3 '>
            <button className='px-3 py-2 bg-orange-400 justify-center text-white rounded-md font-semibold '>View Detail</button>
            <button className='px-3 py-2 bg-gray-900 justify-end text-white rounded-md font-semibold'>View Detail</button>
            </div>
          </div>
        </div>
    </div>
</section>
</>
)
}

export default Rooms