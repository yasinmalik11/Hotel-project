import React from 'react'

function LeftEnquiry(props) {
     
   
  return (
    <div className='w-full h-screen '>
        <form onSubmit={(e)=>{
            props.HandleSummit(e)
        }}   className='p-10 '>
            <div className='my-4'>
                <label className='text-3xl font-semibold '>UserName</label><br />
            <input type="text" placeholder='' className='my-2 border-2 rounded border-black w-full text-4xl' required
            value={props.users}
             onChange={(e)=>{
                props.setUser(e.target.value)
                console.log(e.target.value);
                
            }} />
            
            </div>
              <div className='my-4'>
                <label className='text-3xl font-semibold '>Password</label><br />
            <input type="password" placeholder='' className='my-2 border-2 rounded border-black w-full text-4xl' required
            onChange={(e)=>{
                props.setPassword(e.target.value)
                console.log(e.target.value);
                
            }

            }/>
            </div>
           <div className='items-center text-center'>
            <button className='px-10 py-2 bg-black rounded-4xl text-2xl text-white'>login</button>
           </div>
            
         
        </form>
    </div>
    
  )
}

export default LeftEnquiry