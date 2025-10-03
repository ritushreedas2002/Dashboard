import { TrendingUp } from "lucide-react";
import { IoRefreshCircleSharp } from "react-icons/io5";
import { Dropdown } from "./ui/Dropdown";

const Card2=()=>{
     const debitOptions = [
    { value: "weekly", label: "weekly" },
    { value: "monthly", label: "monthly" },
    { value: "yearly", label: "yearly" },
  ]
    return (
        <div className="bg-gray-100 rounded-4xl h-full w-full p-1">
            <div className="h-[50%] rounded-3xl bg-white w-full flex flex-col gap-5 p-4 shadow-sm">
                <div className="flex justify-between">
                    <IoRefreshCircleSharp className="text-4xl text-gray-500"/>
                    <Dropdown
                        options={debitOptions}
                        placeholder="weekly"
                        onChange={(val) => console.log("Selected:", val)}
                    />
                </div>
                <div className="flex flex-col items-start">
                    <p className="text-xs text-gray-400">Total Income</p>
                    <p className="font-bold text-lg"><span className="text-orange-400">$</span>25,0000.90</p>
                </div>
            </div>
            <div className="flex flex-col gap-3 p-5">
                <div className="flex justify-between">
                    <IoRefreshCircleSharp className="text-4xl text-gray-500 shadow-xs"/>
                    <Dropdown
                        options={debitOptions}
                        placeholder="weekly"
                        onChange={(val) => console.log("Selected:", val)}
                    />
                </div>
                <div className="flex justify-between">
                    <div className="flex flex-col items-start">
                        <p className="text-xs text-gray-400">Total Paid</p>
                        <p className="font-bold text-lg"><span className="text-orange-400">$</span>18,900.90</p>
                    </div>
                    <div className="flex text-orange-600 gap-1 mt-2 font-bold ">
                        <TrendingUp className="text-white bg-orange-400 text-sm shadow-xs rounded-full p-1"/>
                        <div className="flex flex-col text-sm">
                            <p>View</p>
                            <p>chat on mode</p>
                        </div>
                    </div>
                </div>
                
            </div>
        </div>
    )
}

export default Card2;