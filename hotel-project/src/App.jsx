import { useState } from 'react'
import './App.css'
import Navbar from './Components/degitalagancy/Navbar'
import PageContent from './Components/Section1/PageContent'
import Section1 from './Components/Section1/Section1'
import EnquirySection from './Components/EnquirySection'
import Card from './Components/Card'
import Notepage from './Components/Notepage'
import Background from './Components/Background/Background'
import Hero from './Components/degitalagancy/Hero'
import { ImFileText2 } from 'react-icons/im'
import Survices from './Components/degitalagancy/Survices'
import Ourwork from './Components/degitalagancy/Ourwork'
import Ourteam from './Components/degitalagancy/Ourteam'
import ContactUs from './Components/degitalagancy/ContactUs'
import Footer from './Components/degitalagancy/Footer'


function App() {

  //  const [title, setTitle] = useState('')



  // const [detail, setDetail] = useState('')
  // // const [task, setTask] = useState([])


 
  //  const summitHundiling=(e)=>{
  //   e.preventDefault()
  //   const copyTask = [...task];
  //   copyTask.push({title,detail})
 
  //    setTask(copyTask)
  //   //  console.log(task);
    
  //   setTitle("");
  //   setDetail("");
    
  
  //  }

  //  const deletenote=(idx)=>{
  //   const copyTask = [...task];
  // // console.log(idx);
  // copyTask.splice(idx,1)
  // setTask(copyTask)
  //  }
  


   
 
   
  const arr=[
    {
      img:'https://images.unsplash.com/photo-1507525428034-b723cf961d3e',
      name:'Yaseen Malik',
      age:'32'
    },
     {
      img:'https://images.unsplash.com/photo-1566073771259-6a8506099945',
      name:'Yaseen Malik',
      age:'32'
    },
      {
      img:'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa',
      name:'Yaseen Malik',
      age:'32'
    },
   

  ]


    const [user, setUser] = useState('')
    const [password, setPassword] = useState('')
    const [task, setTask] = useState([])
     const HandleSummit=(e)=>{
    e.preventDefault()
   const copytask=[...task]
   copytask.push({user,password})
   console.log(copytask);
   setTask(copytask)

   setUser('');
   setPassword('')
   
   
   }
   const deletenote=(idx)=>{
       const copytask=[...task]
       copytask.splice(idx,1)
       setTask(copytask)
   }


     const [modeldiv, setModeldiv] = useState(false)


//     fetch('https://dummyjson.com/RESOURCE/?limit=10&skip=5&select=key1,key2,key3')
//  .then(res => res.json())
// .then(console.log);


let heroData = [
         {text1: "alll", ImFileText2:"llll"},
         {text1: "alll", ImFileText2:"llll"},
         {text1: "alll", ImFileText2:"llll"},
     
        
      ]
   const [heroCount, setHeroCount] = useState(2)
      const [playStatus, setPlayStatus] = useState(false)

 

    
  return (
    <>
     {/* <div className='flex flex-wrap  justify-evenly p-15 gap-8 '>
    {arr.map(function(elem,idx){
      return <div key={idx} className=''>
        <Card img={elem.img } name={elem.name} age={elem.age}/>
      </div>
    })}

      </div>  */}

   {/* <Section1 user={user}/>  */}

 
 <EnquirySection setUser={setUser} deletenote={deletenote} setPassword={setPassword} user={user} HandleSummit={HandleSummit} setTask={setTask}  task={task} /> 


     <div className=''>
      <button className='px-10 py-4 bg-blue-700 rounded' onClick={()=>{
        setModeldiv(!modeldiv)
        
      }}>Button</button>

     <div className={`blackdiv ${modeldiv? 'modalShow':''}`}>
      
     </div>
     <div className={`enquiry ${modeldiv? 'showmodel':''}`}>
      <h2 className='text-3xl font-semibold text-center'>Enquiry Now</h2>
      <input className='border-2  text-2xl mt-10 rounded-lg' type="text" placeholder='Enter your name' />
      <input className='border-2 mt-10 text-2xl rounded-lg' type="text" placeholder='Enter your name' />
     </div>
</div>


     {/* <Notepage summitHundiling={summitHundiling} deletenote={deletenote} setTitle={setTitle} setDetail={setDetail} task={task} /> */}

{/* <Navbar/>
    <Background playStatus={playStatus} heroCount={heroCount}/> */}
    
    {/* <Hero setPlayStatus={setPlayStatus} heroData={heroData[heroCount]} heroCount={heroCount} setHeroCount={setHeroCount} playStatus={playStatus}/> */}

  
   


  {/* <Notepage/> */}

  {/* <Section1/> */}
    </>
  )
}

export default App
