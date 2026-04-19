import React from 'react'
import Video from '../../../src/assets/Video.mp4';
import image1 from '../../assets/image1.jpeg'
import image2 from '../../assets/image2.jpeg'
import image3 from '../../assets/image3.jpeg'


const Background = ({playStatus,heroCount}) => {

 if(playStatus){
         return (
            <video className='background' autoPlay loop muted ><source src={Video} type='Video/mp4'/></video>  
         )     
    }
   
     else if (heroCount===0){
          return  <img className='background' src={image1} alt="" />
    }
     else if (heroCount===1){
                   return  <img className='background' src={image2} alt="" />

    }
     else if (heroCount===2){
              return  <img className='background' src={image3} alt="" />

    }
 


{/* <div id='background' className='w-full h-screen float-left left-0 top-0 right-0 bottom-0 p-0 fixed object-cover -z-10'>
//          <img className='w-full h-screen' src="https://media.istockphoto.com/id/1344771294/photo/happy-family-in-masks-enjoying-travel-together.webp?a=1&b=1&s=612x612&w=0&k=20&c=7moJA1zQvloaZDDInJdqaW6ucuxl1i2tIB008lzF2b8=" alt="" />
   </div> */}
}

export default Background