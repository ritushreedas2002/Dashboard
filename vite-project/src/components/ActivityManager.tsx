import { BsThreeDotsVertical } from "react-icons/bs";
import { LiaFilterSolid } from "react-icons/lia";
import { MdFullscreenExit } from "react-icons/md";
import { CiSearch } from "react-icons/ci";
import { GoDotFill } from "react-icons/go";
import { RxCross2 } from "react-icons/rx";
import { ChartBarNegative } from "./ui/chart-bar-negative";
import { AiOutlineSun } from "react-icons/ai";
import { PiDotsThreeCircleVerticalLight } from "react-icons/pi";
import { MdAccountBalance } from "react-icons/md";
import { IoBarChart } from "react-icons/io5";
import { IoPeople } from "react-icons/io5";
import { Dropdown } from "./ui/Dropdown";



const ActivityManager=()=>{
    const debitOptions = [
    { value: "Bank Loans", label: "Bank Loans" },
  ]
    return (
        <div className="bg-gray-100 rounded-2xl w-full flex flex-col gap-5 p-5 h-[98%]">
            
            <div className="flex justify-between">
                <p className="text-lg text-gray-500 font-bold">Activity Manager</p>
                <div className="flex gap-1">
                    <BsThreeDotsVertical className="bg-white p-1 text-3xl rounded-full"/>
                    <MdFullscreenExit className="bg-white p-1 text-3xl rounded-full"/>
                    <div className="bg-white px-2 flex text-xs justify-center items-center rounded-xl"><LiaFilterSolid className="text-black"/>Filters</div>
                </div>
            </div>
            {/**Second row */}
            <div className="flex justify-between">
                <div className="relative w-full max-w-sm">
                    {/* Search Icon */}
                    <CiSearch className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-500 p-1 rounded-full bg-white text-3xl font-bold" />

                    {/* Input */}
                    <input
                    type="text"
                    placeholder="Search in activities..."
                    className="w-full pl-14 pr-4 py-2 rounded-full text-gray-700 font-bold focus:outline-none focus:ring-2 focus:ring-gray-400"
                    />
                </div>

                <div className="flex gap-2">
                    <div className="flex gap-2 rounded-2xl p-2 border border-gray-300  text-gray-600 font-bold justify-center items-center text-sm shadow-sm cursor-pointer hover:shadow-2xl">
                        Team <GoDotFill className="text-orange-500 text-xl"/>
                    </div>
                    <div className="flex gap-2 rounded-3xl px-2 border border-gray-300 text-gray-600 font-bold justify-center items-center text-sm shadow-sm cursor-pointer hover:shadow-2xl">
                        Insights<RxCross2 className=" text-xl"/>
                    </div>
                    <div className="flex gap-2 rounded-3xl px-2 border border-gray-300 text-gray-600 font-bold justify-center items-center text-sm shadow-sm cursor-pointer hover:shadow-2xl">
                        Today<RxCross2 className=" text-xl"/>
                    </div>
                </div>
            </div>
            {/**Graph Part */}
            <div className="grid grid-cols-3 gap-3 h-full">
                <div className="rounded-3xl bg-white h-full w-full flex flex-col items-center">
                    <p className="text-2xl py-4 font-bold"><span className="text-orange-400">$</span>23.40 <span className="text-lg text-gray-400 font-bold">USD</span></p>
                    <ChartBarNegative/>
                    <div className="flex gap-2">
                        <div className="w-2 h-2 bg-gray-200 rounded-full"></div>
                        <div className="w-2 h-2 bg-gray-200 rounded-full"></div>
                        <div className="w-8 h-2 bg-orange-400 rounded-full"></div>
                        <div className="w-2 h-2 bg-gray-200 rounded-full"></div>

                    </div>
                </div>
                <div className="rounded-3xl bg-white h-full w-full flex flex-col gap-6 p-6">
                    <div className="flex justify-between">
                        <p className="text-sm font-bold ">Business Plans</p>
                        <PiDotsThreeCircleVerticalLight className="text-2xl"/>
                    </div>
                    <div className="relative px-2">
                        {/**line */}
                        <div className="absolute w-0.5 h-30 bg-orange-500"></div>

                        <div className="flex flex-col gap-3 ">
                            <div className="flex gap-2">
                                <MdAccountBalance className="text-3xl p-2 rounded-full bg-orange-400 text-white relative right-3"/>
                                <p>
                                    <Dropdown
                                    options={debitOptions}
                                    placeholder="Bank Loans"
                                    onChange={(val) => console.log("Selected:", val)}
                                    />
                                </p>
                            </div>
                            <div className="flex gap-2">
                                <IoBarChart className=" text-3xl p-2 rounded-full bg-orange-400 text-white relative right-3"/>
                                <p className="text-xs font-bold rounded-3xl p-2">
                                Accounting
                                </p>
                            </div>
                            <div className="flex gap-2">
                                <IoPeople className=" text-3xl p-2 rounded-full bg-orange-400 text-white relative right-3"/>
                                <p className="text-xs font-bold rounded-3xl py-2 px-1 flex">
                                HR Management
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="rounded-3xl bg-white h-full w-full flex flex-col justify-center items-start p-4 gap-1 ">
                    <AiOutlineSun className="text-5xl text-orange-600"/>
                    <p className="text-lg font-bold py-1">Wallet Verification</p>
                    <p className="text-gray-400 font-bold text-xs">Enable 2-step verification to secure your wallet</p>
                    <button className="bg-orange-500 text-white shadow-sm px-auto py-1 rounded-xl mt-1 w-full cursor-pointer hover:shadow-2xl">Enable</button>
                </div>

            </div>
        </div>
    )
}

export default ActivityManager;