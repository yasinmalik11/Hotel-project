import React from 'react'

function Hero({heroDate,setHeroCount,heroCount,setPlayStatus,playStatus}) {

  // console.log(img);
  
  return (
    <div>
       <div>
        <p>{heroDate.text1}</p>
        <p>{heroDate.text2}</p>
       </div>
       <div>
        <p>explore</p>
        <img src="" alt="" />
       </div>
       <div>
        <li onClick={()=>setHeroCount(0)} className={heroCount===0?"hero-dot orange":"hero-dot"}></li>
        <li onClick={()=>setHeroCount(1)} className={heroCount===1?"hero-dot orange":"hero-dot"}></li>
        <li onClick={()=>setHeroCount()} className={heroCount===2?"hero-dot orange":"hero-dot"}></li>
       </div>
    </div>
  )
}

export default Hero