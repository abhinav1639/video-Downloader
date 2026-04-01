// "use client"

// import { SidebarContent, SidebarFooter, SidebarGroup, SidebarHeader } from '@/components/ui/sidebar'
// import Image from 'next/image'
// import React from 'react'

// const Sidebar = () => {
//   return (
//     <div> <div className="flex items-center gap-3">
//             <Image src="/images.png" alt="logo" width={50} height={50} className="rounded-full" />
//             <div className="font-bold text-2xl ">
//               <h1>AI VideoMaker</h1>

//    <Sidebar>
//       <SidebarHeader />
//       <SidebarContent>
//         <SidebarGroup />
//         <SidebarGroup />
//       </SidebarContent>
     
//       <SidebarFooter />
//     </Sidebar>




//             </div>
//           </div></div>
//   )
// }

// export default Sidebar  ;


import { Calendar, Home, Inbox, Search, Settings } from "lucide-react"



// Menu items.
const items = [
  {
    title: "Home",
    url: "#",
    icon: Home,
  },
  {
    title: "Inbox",
    url: "#",
    icon: Inbox,
  },
  {
    title: "Calendar",
    url: "#",
    icon: Calendar,
  },
  {
    title: "Search",
    url: "#",
    icon: Search,
  },
  {
    title: "Settings",
    url: "#",
    icon: Settings,
  },
]

export function AppSidebar() {
  return (
    <div className="">
    <div className=" ">
 {items.map((items,index)=>{
  return(
    <div key={index} >{items.title}</div>
  )

})}
    </div>
    </div>
  )
}

