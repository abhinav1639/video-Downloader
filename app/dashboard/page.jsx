import React from 'react'
import { AppSidebar } from './components/AppSidebar'



const dashboard = () => {
  return (
    <div className='max-w-7xl   '>
    <div className='w-full flex gap-4 justify-between justify-items-center'> 
<div className='h-screen w-1/3 p-3'>
   <AppSidebar/>
</div>
<div className='h-screen w-1/3'>
  <h1>main content</h1>
</div>
<div className='h-screen w-1/3'>
  <h1>preview</h1>
</div>
    </div>
    </div>
  )
}

export default dashboard