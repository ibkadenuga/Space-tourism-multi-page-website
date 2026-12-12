import React from 'react'
import Header from '@/components/layout/header'
import Techpage from '@/components/features/technology/techpage'


const Page = () => {
  return (
    <div className='technology h-fit min-h-screen flex flex-col'>
      <Header />
      <Techpage/>
    </div>
  )
}

export default Page