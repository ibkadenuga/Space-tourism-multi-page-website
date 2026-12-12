import React from 'react'
import Header from '@/components/layout/header'
import Despage from '@/components/features/destination/despage'

const Page = () => {
  return (
   <div className="destination h-fit min-h-screen flex flex-col">
    <Header/>
    <Despage/>
   </div>
  )
}

export default Page