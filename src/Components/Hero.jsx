import React from 'react'
import video1 from "../assets/video1.mp4"
import video2 from "../assets/video2.mp4"

const Hero = () => {
  return (
   <div className='flex flex-col items-center mt-6  lg:mt-20'>
    <h1 className='text-4xl sm:text-6xl lg:7xl text-center tracking-wide'>
       VirtualR  builds tools <span className='bg-gradient-to-r from-orange-500 to-orange-800 text-transparent bg-clip-text'>for  <br/>Developers</span>
    </h1>
    <p className='mt-10 text-lg  text-center  text-neutral-500  max-w-4xl'>
        Lorem ipsum dolor sit amet consectetur adipisicing elit.Repudiandae dolores repellendus amet distinctio ipsum,
        iste cumque accusamus numquam alias illo 
         
    </p>
    <div className=' flex  justify-center my-10'>
        <a href='#'   className='bg-gradient-to-r from-orange-500 to-orange-800 rounded-md px-2 py-3'>
            Start For Free
        </a>
        <a href='#' className='py-3 px-4  mx-3 rounded-md  border border-gray-300'>
            Documentation 
        </a>
       </div>
        <div className='flex mt-10  justify-center '>
            <video
            autoPlay
            muted
            className='rounded-lg w-1/2 border border-orange-700  shadow-orange-400 mx-2 my-4'>
             <source src={video1} type='video/mp4' />
              Your browser not supporting </video>
                <video
            autoPlay
            loop
            muted
            className='rounded-lg w-1/2 border border-orange-700  shadow-orange-400 mx-2 my-4'>
             <source src={video2} type='video/mp4' />
              Your browser not supporting </video>
        </div>

    </div>

  )
}

export default Hero
