import React from 'react'
import LeftContent from './LeftContent'
import RightContent from './RightContent'

function PageContent(props) {
  return (
    <div className='flex '>
        <LeftContent/>
        <RightContent user={props.user}/>
    </div>
  )
}

export default PageContent