import React from 'react'
import Image from 'next/image'

const Rightcrew = ({image}) => {
  return (
    <div className='w-1/2 mt-10'>
        <Image src={image} alt='doug' width={500} height={500} 
        className='sm:w-[150px] md:w-[220px] lg:w-[300px] xl:w-[350px] h-auto'/>
    </div>
  )
}

export default Rightcrew