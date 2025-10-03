import { SiVisa } from "react-icons/si";
import { FiEdit3 } from "react-icons/fi";
import { Dropdown } from "./ui/Dropdown";


const Card1=()=>{
    const debitOptions = [
    { value: "card", label: "Card Payment" },
    { value: "upi", label: "UPI Transfer" },
    { value: "bank", label: "Bank Account" },
  ]
    return (
        <div className="bg-gray-100 rounded-4xl h-full w-full p-1">
            <div className="h-[70%] rounded-3xl bg-white w-full flex flex-col gap-5 p-5 shadow-sm">
                <div className="flex justify-between">
                    <SiVisa className="text-4xl"/>
                    
                    <Dropdown
                        options={debitOptions}
                        placeholder="Debit Details"
                        onChange={(val) => console.log("Selected:", val)}
                    />
    
                </div>
                <div className="flex flex-col items-start">
                    <p className="text-xs text-gray-400">Linked to main account</p>
                    <p className="font-bold text-sm">***** <span>{" "}2719</span></p>
                </div>
                <div className="flex gap-2">
                    <button className="bg-black text-white flex justify-center items-center px-5 py-1 rounded-3xl shadow-xl cursor-pointer hover:shadow-2xl">Receive</button>
                    <button className="bg-gray-200 flex justify-center items-center px-7 py-1 rounded-3xl shadow-xl cursor-pointer hover:shadow-2xl">Send</button>
                </div>
            </div>
            <div className="mx-5 mt-3 flex justify-between">
                <div className="flex flex-col">
                    <p className="text-xs text-gray-400">Monthly regular fee</p>
                    <p className="text-lg font-bold"><span className="text-orange-500">$</span>25.00</p>
                </div>
                <div className="flex items-start">
  
                <div className="flex items-center gap-2">
                    <div className="bg-orange-400 w-6 h-6 flex items-center justify-center rounded-full">
                        <FiEdit3 className="text-white text-sm" />
                    </div>
                    <div className="flex flex-col mt-1 text-orange-600 font-bold text-sm">
                        <p className="">Edit</p>
                        <p className="">configuration</p>
                    </div>
                    
                </div>
                
            </div>


            </div>
        </div>
    )
}

export default Card1;