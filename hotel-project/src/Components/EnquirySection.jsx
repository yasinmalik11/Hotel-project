import React from 'react'
import LeftEnquiry from './LeftEnquiry'
import RightEnquiry from './RightEnquiry'
function EnquirySection(props) {
    
    // console.log(props.setuser);
    
  return (
    <div>
        <h1 className='text-center text-4xl font-bold mt-10 '>Enquiry Note</h1>
        <div className='flex'>
            <LeftEnquiry setUser={props.setUser} user={props.users} setPassword={props.setPassword} HandleSummit={props.HandleSummit}/>
            <RightEnquiry setTask={props.setTask} copytask={props.copytask} task={props.task} deletenote={props.deletenote}/>
        </div>
    </div>
  )
}

export default EnquirySection