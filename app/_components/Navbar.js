import React from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'

// import Login from './Login'

const Navbar = () => {
 
  return (
    <div className="flex justify-between items-center w-full h-14 md:h-16 sm:h-20 px-5 py-2">
      <div className="flex items-center gap-3">
        <Image src="/images.png" alt="logo" width={50} height={50} className="rounded-full" />
        <div className="font-bold text-2xl ">
          <h1>AI VideoMaker</h1>
        </div>
      </div>
      <div>
     
           <Button>Get started</Button>
       
       {/* <Login/> */}
      </div>
    </div>
  )
}

export default Navbar
