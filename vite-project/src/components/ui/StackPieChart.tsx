const StackPieChart = () => {
  const rings = [
    { label: "14K", size: 280, color: "bg-red-100", textColor: "text-black" },
    { label: "9.3K", size: 200, color: "bg-red-200", textColor: "text-black" },
    { label: "6.8K", size: 140, color: "bg-red-300", textColor: "text-black" },
    { label: "4K",  size: 90,  color: "bg-red-400", textColor: "text-white" },
  ];

  return (
    <div className="relative w-full h-full flex justify-center">
      {rings.map((r, idx) => (
        <div
          key={idx}
          className={`absolute rounded-full ${r.color} flex justify-center`}
          style={{
            width: `${r.size}px`,
            height: `${r.size}px`,
            bottom: 0,
          }}
        >
          
          <span
            className={`absolute top-2 font-bold flex items-start justify-center ${r.textColor}`}
          >
            <span className="text-orange-600 mr-1">$</span>
            {r.label}
          </span>
        </div>
      ))}
    </div>
  );
};

export default StackPieChart;
