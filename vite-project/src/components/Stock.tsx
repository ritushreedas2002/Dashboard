import { ChartLineInteractive } from "./ui/chart-line-interactive";

const Stock=()=>{
    return (
    <div className="h-[35%] bg-gray-100 rounded-3xl p-5 flex flex-col">
        <div className="flex justify-between h-[25%]">
            <div className="w-10 h-10 rounded-full bg-white flex justify-center items-center">
                <img src="/image/unnamed.png" alt="icon" />
            </div>
            <p className="text-xl font-bold"><span className="text-orange-400">$</span>16,073.95</p>
        </div>
        <div className="h-[40%] ">
            <ChartLineInteractive/>
        </div>
        <div>
        <div className="flex justify-between h-[35%] mt-1">
            <div className="flex flex-col font-bold">
                <p className="text-xl">Main Stocks</p>
                <p className="text-sm text-gray-500">Extended and Limited</p>
            </div>
            <div className="mt-2">
                <button className="text-orange-500 font-bold text-xl px-5 py-1 rounded-3xl border-2 border-gray-400 shadow-lg">+9.3%</button>
            </div>
        </div>
        </div>
    </div>
    ) 
}


export default Stock;