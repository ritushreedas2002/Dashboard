import { FaUnlockAlt } from "react-icons/fa";
import { RoundedPieChart } from "./ui/rounded-pie-chart";

const Card3=()=>{
    return (
        <div className="flex flex-col gap-4 h-full">
            <div className="rounded-full bg-gray-200 w-[90%] h-[50%] flex justify-center items-center p-4">
                <div className="flex flex-col justify-center items-center">
                    <FaUnlockAlt className="text-2xl"/>
                    <p className="text-xs">SystemLock</p>
                </div>
                
            </div>
            <div className="rounded-full bg-gray-700 w-[90%] h-[50%] p-3 relative">
                <RoundedPieChart/>
            </div>
                
            </div>
    )
}

export default Card3;