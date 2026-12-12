import React from 'react'
import Image from 'next/image'

const Righttech = ({image}) => {
  return (
    <div className='w-1/2'>
        <Image src={image} alt='one' width={100} height={100} className='sm:w-[150px] md:w-[220px] lg:w-[300px] xl:w-[350px] h-auto'/>
    </div>
  )
}

export default Righttech