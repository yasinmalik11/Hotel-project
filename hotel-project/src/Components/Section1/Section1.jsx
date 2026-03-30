import React from 'react'
import Navbar from './Navbar'
import PageContent from './PageContent'

function Section1(props) {
  return (
    <>
    <div className='p-10 bg-gray-100'>
         <Navbar/>
       <PageContent user={props.user} />
    </div>

    </>
  )
}

export default Section1