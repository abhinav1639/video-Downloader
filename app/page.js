import Image from "next/image";
import { ModeToggle } from "./Components/Theme";
import Navbar from "./_components/Navbar";
import Contents from "./_components//Contents"


export default function Home() {
  return (
    <div className="md:px-16 lg:px-24 xl:px-36">
    <div className="mt-4 "> <Navbar/></div>
    <ModeToggle/>
 <div className="max-w-7xl flex flex-col  justify-center h-[500]  mx-auto md: w-3xl sm: xl"><Contents/></div>
    </div>
  );
}
