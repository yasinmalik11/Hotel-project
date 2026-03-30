import React from 'react'
import { Link } from 'react-router-dom'
import Footer from '../Components/Footer'
import About from '../Components/About'
function Aboutus() {
  return ( 
    <>
     
     <section
      className="relative pt-30 h-full bg-cover bg-center flex items-center justify-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e')",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60 "></div>

      {/* Content */}
      <div className="relative z-10 mb-20 text-center px-6 max-w-4xl">
        {/* <p className="text-orange-400 mt-40 text-lg md:text-xl tracking-widest mb-4">
          — LUXURY LIVING —
        </p> */}

        <h1 className="text-white font-bold leading-tight mb-20
                       text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl">
           About Us
                   </h1>
{/* 
        <div className="mt-10 flex flex-col sm:flex-row gap-6 justify-center">
          <button className="bg-orange-500 hover:bg-orange-600 transition 
                             px-8 py-4 rounded-lg text-lg text-white font-semibold shadow-lg">
            
          </button>

          <button className="bg-white hover:bg-gray-200 transition 
                             px-8 py-4 rounded-lg text-lg font-semibold text-black shadow-lg">
            Explore More
          </button>
        </div> */}
      </div>
    </section>
    <About/>
    <Footer/>
    </>
  )
}

export default Aboutus