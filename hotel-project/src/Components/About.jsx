import React from "react";
import { MdBathroom } from "react-icons/md";
import { GrWorkshop } from "react-icons/gr";
import { IoPeopleSharp } from "react-icons/io5";

function About() {
  return (
    <section className="w-full py-20 bg-gray-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

        {/* Left Content */}
        <div>
          <h2 className="text-orange-500 text-lg font-semibold tracking-widest mb-2">
            ABOUT US
          </h2>

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 leading-tight mb-6">
            Welcome To <span className="text-orange-500">HOTLIER</span>
          </h1>

          <p className="text-gray-600 text-lg mb-8 leading-relaxed">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Fugit quidem nobis sapiente numquam rem aliquam quasi?
            Hic quos ab quae voluptatem distinctio at harum.
          </p>

          {/* Stats Section */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">

            {/* Rooms */}
            <div className="bg-white p-6 rounded-xl shadow-md text-center hover:shadow-xl transition duration-300">
              <MdBathroom className="text-5xl text-orange-500 mx-auto mb-3" />
              <h3 className="text-3xl font-bold text-gray-800">4826</h3>
              <p className="text-gray-500 font-semibold">Rooms</p>
            </div>

            {/* Staff */}
            <div className="bg-white p-6 rounded-xl shadow-md text-center hover:shadow-xl transition duration-300">
              <GrWorkshop className="text-5xl text-orange-500 mx-auto mb-3" />
              <h3 className="text-3xl font-bold text-gray-800">3472</h3>
              <p className="text-gray-500 font-semibold">Staff</p>
            </div>

            {/* Clients */}
            <div className="bg-white p-6 rounded-xl shadow-md text-center hover:shadow-xl transition duration-300">
              <IoPeopleSharp className="text-5xl text-orange-500 mx-auto mb-3" />
              <h3 className="text-3xl font-bold text-gray-800">2316</h3>
              <p className="text-gray-500 font-semibold">Clients</p>
            </div>
          </div>

          <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg text-lg font-semibold transition duration-300 shadow-md">
            Explore More
          </button>
        </div>

        {/* Right Images */}
        <div className="grid grid-cols-2 gap-4">
          <img
            src="https://images.unsplash.com/photo-1566073771259-6a8506099945"
            alt=""
            className="rounded-xl object-cover h-40 md:h-52 w-full hover:scale-105 transition duration-300"
          />
          <img
            src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa"
            alt=""
            className="rounded-xl object-cover h-40 md:h-52 w-full hover:scale-105 transition duration-300"
          />
          <img
            src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb"
            alt=""
            className="rounded-xl object-cover h-40 md:h-52 w-full hover:scale-105 transition duration-300"
          />
          <img
            src="https://images.unsplash.com/photo-1578683010236-d716f9a3f461"
            alt=""
            className="rounded-xl object-cover h-40 md:h-52 w-full hover:scale-105 transition duration-300"
          />
        </div>

      </div>
    </section>
  );
}

export default About;