import { SlShare } from "react-icons/sl";

const Charger = () => {
  return (
    <div className="flex flex-col gap-2 h-full w-full">
      <div className="h-[80%] border border-gray-400 rounded-full shadow-sm">
        <p className="relative top-[76%] text-3xl left-[32%]">+</p>
      </div>
      
      <div className="ml-1 flex items-center justify-center w-[90%] h-[18%] rounded-full shadow-md border border-gray-400 p-3">
        <SlShare className="text-black text-xl" />
      </div>

    </div>
  );
};

export default Charger;
