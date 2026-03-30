import React from 'react'
import RightCard from './RightCard'

function RightContent(props) {
  return (
    <div id='right' className='w-2/2 flex flex-nowrap gap-10 overflow-x-auto  h-120 p-4'>
        {props.user.map(function(elem ,idx){
            return <RightCard key={idx} id={idx+1} color={elem.color} img={elem.img} tag={elem.tag}/>
        })}
    </div>
  )
}

export default RightContent