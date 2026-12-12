import React from 'react'
import Header from '@/components/layout/header'
import Crewpage from '@/components/features/crew/crewpage'

const Page = () => {
  return (
    <div className="crew h-fit min-h-screen flex flex-col">
      <Header />
      <Crewpage />
    </div>
  )
}

export default Page