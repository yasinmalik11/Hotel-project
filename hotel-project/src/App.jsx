import { useState } from 'react'
import './App.css'
import Header from './Components/Header'
import Home from './Components/Home'
import About from './Components/About'
import Survices from './Components/Survices'
import Rooms from './Components/Rooms'
import Staff from './Components/Staff'
import Footer from './Components/Footer'
import Explore from './Components/Explore'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div className='bg-gray-200'>
    <Header/>
    <Home/>
    <About/>
    <Rooms/>
    <Explore/>
    <Survices/>
    <Staff/>
    <Footer/>
    </div>
    </>
  )
}

export default App
