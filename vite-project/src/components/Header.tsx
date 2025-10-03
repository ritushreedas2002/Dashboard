import { RiBarChartHorizontalLine } from "react-icons/ri";
import { SiNordicsemiconductor } from "react-icons/si";
import { FiPlus } from "react-icons/fi";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { CiSearch } from "react-icons/ci";
import { CiCalendar } from "react-icons/ci";
import { FaMicrophone } from "react-icons/fa";


const Header=()=>{
    return (
        <div className="flex flex-col gap-12">
            {/**First row */}
            <div className="flex justify-between">
                {/**First col */}
                <div className="flex gap-2">
                    <RiBarChartHorizontalLine className="text-5xl p-2 rounded-full border border-gray-300"/>
                    <SiNordicsemiconductor className="bg-black text-white text-5xl p-2 rounded-full "/>
                    <p className="flex flex-col items-start  text-xl"><span className="font-bold">Financial</span><span className="text-gray-400 ">Dashboard</span> </p>
                </div>
                {/**Second Col */}
                <div className="flex gap-44">
                    <div className="flex gap-3">
                        <FiPlus className="text-5xl p-2 rounded-full border border-gray-300 shadow-sm cursor-pointer hover:shadow-2xl"/>
                        <Avatar className="w-12 h-12">
                            <AvatarImage src="/image/boy.jpg" />
                            <AvatarFallback>CN</AvatarFallback>
                        </Avatar>
                        <p className="flex flex-col items-start text-lg"><span className="font-bold">Dwayne Tatun</span><span className="text-gray-400 -mt-1 text-sm font-bold">CEO Assistant</span> </p>
                    </div>
                    <div className="relative">
                    <CiSearch className="absolute left-2 top-1/3 -translate-y-1/2 text-gray-500 p-1 rounded-full bg-white text-5xl font-bold hover:shadow-xl cursor-pointer " />
                    <input
                    type="text"
                    placeholder="Search in activities..."
                    className="w-full pl-20 pr-4 py-2 rounded-full text-gray-700 font-bold focus:outline-none"
                    />
                </div>

                </div>

            </div>
            <div className="flex items-center gap-x-[25%]">
                <div className="flex gap-5">
                    <div className="text-5xl p-5 border border-gray-300 font-bold rounded-full h-[50%]">
                        19
                    </div>
                    <div className="flex gap-5 h-[30%]">
                        <div className="flex flex-col font-bold mt-6">
                            <p>Tue,</p>
                            <p>December</p>
                        </div>
                        <div className="w-0.5 h-10 bg-gray-300 mt-8"></div>
                        <button className="px-8 bg-orange-500 rounded-3xl text-white text-sm mt-7 font-bold shadow-sm hover:shadow-2xl cursor-pointer">Show my tasks -{'>'}</button>
                        <CiCalendar className="text-5xl p-2 rounded-full border border-gray-300 mt-6 hover:shadow-2xl cursor-pointer shadow-sm"/>
                    </div>
                    
                </div>
                <div className="flex gap-x-48">
                    <div className="text-3xl flex flex-col" >
                        <p className="flex items-center gap-2">
                            Hey, Need Help? <span className="animate-wave">👋</span>
                        </p>
                        <p className="text-gray-400">| Just ask me anything!</p>
                    </div>

                    <div className="mr-10"><FaMicrophone className="text-7xl p-6 rounded-full border border-gray-300 bg-white shadow-sm hover:shadow-2xl cursor-pointer"/></div>
                </div>
            </div>
        </div>
    )
}


export default Header;