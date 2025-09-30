import React, { useState, useEffect } from "react";

function Hour(props){

    const [date, setDate] = useState(new Date());

  // Update the clock every second
  useEffect(() => {
    const intervalled = setInterval(() => {
      setDate(new Date());
    }, 1000);
    return () => clearInterval(intervalled);
  }, []);

    const hours = date.getHours() % 12 || 12;

  const hour = Array.from({ length: 12 }, (_, i) => i + 1); // Numbers from 1 to 12
  const radius = 150; // Radius of the circular layout

  return (
    <div className="flex justify-center items-center">
      <div
        className="relative rounded-full shadow-lg"
        style={{
          width: `${radius * 2}px`,
          height: `${radius * 2}px`,
        }}
      >
        

        {/* Hours on the watch face */}
        {hour.map((h) => {
          const angle = (h / 12) * 360; // Calculate angle for each hour
          const x = radius + radius * 0.9 * Math.cos((angle - 90) * (Math.PI / 180)); // Position X
          const y = radius + radius * 0.9 * Math.sin((angle - 90) * (Math.PI / 180)); // Position Y

          return (
            <div
              key={h}
              className={`absolute text-black transform -translate-x-1/2 -translate-y-1/2 ${h === hours ? "text-3xl font-extrabold text-green-950" : ""}`}
              style={{
                left: `${x}px`,
                top: `${y}px`,
              }}
            >
              {h}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Hour;
