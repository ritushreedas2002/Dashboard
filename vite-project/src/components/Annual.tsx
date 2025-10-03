import { Dropdown } from "./ui/Dropdown";
import StackPieChart from "./ui/StackPieChart";

const Annual=()=>{
    const debitOptions = [
    { value: "weekly", label: "weekly" },
    { value: "monthly", label: "monthly" },
    { value: "yearly", label: "yearly" },
  ]
    return (
        <div className="w-full bg-gray-100 rounded-2xl p-5 h-[98%] flex flex-col gap-4">
             <div className="flex justify-between h-[10%]">
                <p className="text-gray-500 text-lg font-bold">Annual Profits</p>
                <Dropdown
                    options={debitOptions}
                    placeholder="weekly"
                    onChange={(val) => console.log("Selected:", val)}
                />
               
            </div>
            <div className="h-[88%] w-full">
                <StackPieChart/>   
            </div>
                        


        </div>
    )
}

export default Annual;