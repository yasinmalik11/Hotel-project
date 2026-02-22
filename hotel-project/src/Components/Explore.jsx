import React from 'react'

function Explore() {
  return (
<section className='grid grid-cols-2 bg-gray-200'>
    <div className='p-14'>
         <div className="relative z-10  px-6 max-w-4xl">
        <p className="text-orange-400 text-lg md:text-xl tracking-widest mb-4">
          — LUXURY LIVING —
        </p>

        <h1 className="text-gray-800 font-bold leading-tight 
         text-6xl ">
          Discover A Brand
          Luxury Hotel
        </h1>

        <div className="mt-10 flex flex-col sm:flex-row gap-6">
          <button className="bg-orange-500 hover:bg-orange-600 transition 
         px-8 py-4 rounded-lg text-lg text-white font-semibold shadow-lg">
            Our Rooms
          </button>

          <button className="bg-white hover:bg-gray-200 transition 
                             px-8 py-4 rounded-lg text-lg font-semibold text-black shadow-lg">
            Explore More
          </button>
        </div>
      </div>
    </div>
    <div className='object-cover p-2'>
          <img src="https://media.istockphoto.com/id/1344771294/photo/happy-family-in-masks-enjoying-travel-together.webp?a=1&b=1&s=612x612&w=0&k=20&c=7moJA1zQvloaZDDInJdqaW6ucuxl1i2tIB008lzF2b8=" alt="" className='w-full' />
    </div>
</section>
)
}

export default Explore