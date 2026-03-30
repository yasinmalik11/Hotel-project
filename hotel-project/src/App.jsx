import { useState } from 'react'
import './App.css'
import Navbar from './Components/Section1/Navbar'
import PageContent from './Components/Section1/PageContent'
import Section1 from './Components/Section1/Section1'
import EnquirySection from './Components/EnquirySection'
import Card from './Components/Card'
import Notepage from './Components/Notepage'


function App() {

   const [title, setTitle] = useState('')
  const [detail, setDetail] = useState('')
  const [task, setTask] = useState([])


 
   const summitHundiling=(e)=>{
    e.preventDefault()
    const copyTask = [...task];
    copyTask.push({title,detail})
 
     setTask(copyTask)
    //  console.log(task);
    
    setTitle('')
    setDetail('')
    
  
   }

   const deletenote=(idx)=>{
    const copyTask = [...task];
  // console.log(idx);
  copyTask.splice(idx,1)
  setTask(copyTask)
   }
  


  // const user =[
  //   {
  //     img:'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa',
  //     intro:'',
  //     color:'blue',
  //     tag:'Satisfied'
  //   },
  //   {
  //     img:'https://images.unsplash.com/photo-1507525428034-b723cf961d3e',
  //     intro:'',
  //     color:'green',
  //     tag:'UnderServed'
  //   },
  //   {
  //     img:'https://images.unsplash.com/photo-1566073771259-6a8506099945',
  //     intro:'',
  //     color:'red',
  //     tag:'UnderBank'
  //   },
  //   {
  //     img:'  https://media.istockphoto.com/id/1344771294/photo/happy-family-in-masks-enjoying-travel-together.webp?a=1&b=1&s=612x612&w=0&k=20&c=7moJA1zQvloaZDDInJdqaW6ucuxl1i2tIB008lzF2b8=',
  //     intro:'',
  //     color:'pink',
  //     tag:'UnderWear'
  //   },
  //    {
  //     img:'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa',
  //     intro:'',
  //     color:'blue',
  //     tag:'Satisfied'
  //   },
  //   {
  //     img:'https://images.unsplash.com/photo-1507525428034-b723cf961d3e',
  //     intro:'',
  //     color:'green',
  //     tag:'UnderServed'
  //   },
  // ]
 
   
  // const arr=[
  //   {
  //     img:'https://images.unsplash.com/photo-1507525428034-b723cf961d3e',
  //     name:'Yaseen Malik',
  //     age:'32'
  //   },
  //    {
  //     img:'https://images.unsplash.com/photo-1566073771259-6a8506099945',
  //     name:'Yaseen Malik',
  //     age:'32'
  //   },
  //     {
  //     img:'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa',
  //     name:'Yaseen Malik',
  //     age:'32'
  //   },
   

  // ]


  //   const [user, setUser] = useState('')
  //   const [password, setPassword] = useState('')
  //   const [task, setTask] = useState([])
  //    const HandleSummit=(e)=>{
  //   e.preventDefault()
  //  const copytask=[...task]
  //  copytask.push({user,password})
  //  console.log(copytask);
  //  setTask(copytask)

  //  setUser('');
  //  setPassword('')
   
   
  //  }
  //  const deletenote=(idx)=>{
  //      const copytask=[...task]
  //      copytask.splice(idx,1)
  //      setTask(copytask)
  //  }


    //  const [modeldiv, setModeldiv] = useState(false)

  return (
    <>
    {/* <div className='flex flex-wrap  justify-evenly p-15 gap-8 '>
    {arr.map(function(elem,idx){
      return <div key={idx} className=''>
        <Card img={elem.img } name={elem.name} age={elem.age}/>
      </div>
    })}

      </div> */}

  {/* <Section1 user={user}/> */}


 {/* <EnquirySection setUser={setUser} deletenote={deletenote} setPassword={setPassword} user={user} HandleSummit={HandleSummit} setTask={setTask} task={task} /> */}


     {/* <div className=''>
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
</div> */}


     <Notepage summitHundiling={summitHundiling} deletenote={deletenote} setTitle={setTitle} setDetail={setDetail} task={task} />
    </>
  )
}

export default App
