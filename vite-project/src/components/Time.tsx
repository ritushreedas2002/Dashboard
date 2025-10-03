import { FaRegClock } from "react-icons/fa6";

const Time=()=>{
    return (
        <div className="w-1/2 h-full bg-gray-100 rounded-4xl flex flex-col gap-3 items-start pl-5 pt-3">
            <FaRegClock className="text-3xl p-2 bg-white shadow-sm rounded-full"/>
            <div>
            <p className="font-bold text-xl ">13 Days</p>
            <p className="font-bold text-xs ">109  hours, 23 minutes</p>
            </div>
            <div className="grid grid-cols-10 gap-[1px]">
                {Array(10).fill(10).map((_,key)=>(
                    <div key={key} className="rounded-full bg-orange-500 w-3 h-3">
                    </div>
                ))}
                {Array(10).fill(10).map((_,key)=>(
                    <div key={key} className={`rounded-full w-3 h-3 ${key<6?"bg-orange-500":"bg-gray-300"}`}>
                    </div>
                ))}
                {Array(10).fill(10).map((_,key)=>(
                    <div key={key} className="rounded-full bg-gray-300 w-3 h-3 ">
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Time;