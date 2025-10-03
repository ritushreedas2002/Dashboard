import ActivityManager from "./ActivityManager";
import Annual from "./Annual";
import Card1 from "./Card1";
import Card2 from "./Card2";
import Card3 from "./Card3";
import Charger from "./Charger";
import Header from "./Header";
import ReviewRating from "./ReviewRating";
import Stock from "./Stock";
import Time from "./Time";
import Timeline from "./Timeline";

const Dashboard=()=>{
    return (
        <div className="flex flex-col min-h-screen max-w-screen">
  {/* Header */}
  <div className="px-11 pt-11 pb-5 bg-gray-100 h-[30%]">
    <Header/>
  </div>

  {/* Main content */}
  <div className="grid grid-cols-[75%_24%] flex-1 gap-5 h-[70%] p-3">
    {/* First column */}
    <div className="grid grid-rows-[45%_55%] gap-3">
      <div className="grid grid-cols-[45%_55%] gap-5">
        <div className="grid grid-cols-[12%_88%] gap-3">
            <Charger/>
            <Card1/>
        </div>
        <div className="grid grid-cols-[75%_25%] gap-2">
            <Card2/>
            <Card3/>
        </div>
        
      </div>
      <div className="grid grid-cols-[40%_60%] gap-3">
        <div><Annual/></div>
        <div><ActivityManager/></div>
      </div>
    </div>

    {/* Second column */}
    <div className="flex flex-col gap-2 h-full w-full">
      <div className="h-[30%] flex gap-2">
        <Time/>
        <Timeline/>
      </div>
      <Stock/>
    <ReviewRating/>
    </div>
  </div>
</div>
    )

}

export default Dashboard;
