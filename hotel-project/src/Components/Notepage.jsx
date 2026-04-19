import React from 'react'

function Notepage({summitHundiling,setDetail,deletenote,setTitle,task}) {



  return (
    <>
    <div className="bg-black grid grid-cols-2 ">
    <form  onSubmit={(e)=>{
        summitHundiling(e)
        setDetail('')
    }} 
    className=" p-10 w-fit ">
     
            <h1 className='text-4xl text-white px-2 py-10 font-bold'>Add Note</h1>

            <input type="text" placeholder='Enter Your Name' className='w-full p-3 text-2xl border-2 text-white border-white' required
            // value={title}
            onChange={(e)=>{
           setTitle(e.target.value)
           
                
            }} />

            <textarea type="message" placeholder='Enter Your Message' className='w-full h-40 p-3 text-2xl mt-10 border-2 text-white border-white' 
            // value={detail}
            required
            onChange={(e)=>{
              setDetail(e.target.value)
            }} />
  <button
     className=' px-3 hover:scale-90 active:bg-gray-300 py-2 text-2xl font-semibold text-black bg-white rounded mt-10' >Add Note</button>
     

    </form>
    <div className="border-2 font-bold border-white ">
      <h1 className='py-20 px-5 text-white text-4xl'>Recent Notes</h1>
      <div className='grid grid-cols-3 overflow-auto gap-5 px-5 h-full text-white'>
       {task?.map(function(elem,idx){
        return  <div key={idx} className='bg-white h-55 w-49 text-black rounded  flex flex-col justify-between ' >
          <h3 className='text-xl p-3 '>{elem.title} </h3>
          <p className='px-3  py5 text-wrap  font-medium'>{elem.detail}</p>
          <button onClick={(idx)=>{
               deletenote(idx)
               
          }} className='bg-red-500  items-center px-2 m-10 py-2 rounded'>Delete</button>
        </div>
       })}
      </div>
    </div>
    </div>
    </>
  )
}

export default Notepage