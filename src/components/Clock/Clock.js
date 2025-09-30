import React, { useEffect, useState } from "react";
import Minute from "../Clock/Minute";
import Hour from "../Clock/Hour";

function Clock(props) {
  const [date, setDate] = useState(new Date());

  // Update the clock every second
  useEffect(() => {
    const intervalled = setInterval(() => {
      setDate(new Date());
    }, 1000);
    return () => clearInterval(intervalled);
  }, []);

  // Numbers from 0 to 59
  const numbers = Array.from({ length: 60 }, (_, i) => i);

  // Time string
  const time = date.toLocaleTimeString();


  const seconds = date.getSeconds();
  // const hours = date.getHours();
  // Radius for the main circular layout
  const outerRadius = 250;
  const innerRadius = 200; 
  const hourInnerRadius = 150;

  return (
    <div className="text-center m-12">
      {/* Shared container for both circles */}
      <div
        className="relative mx-auto"
        style={{
          width: `${outerRadius * 2}px`,
          height: `${outerRadius * 2}px`,
        }}
      >
        {/* Outer Circle */}
        <div
          className="absolute w-full h-full rounded-full"
          style={{
            position: "absolute",
          }}
        >
          {numbers.map((number) => {
            const angle = (number / 60) * 360; // Angle for each number
            const x = outerRadius + outerRadius * Math.cos((angle - 90) * (Math.PI / 180));
            const y = outerRadius + outerRadius * Math.sin((angle - 90) * (Math.PI / 180));
            return (
              <div
                key={number}
                className={`absolute text-black transform -translate-x-1/2 -translate-y-1/2 ${
                  seconds === number ? "text-2xl font-extrabold text-red-900" : ""
                }`}
                style={{
                  left: `${x}px`,
                  top: `${y}px`,
                }}
              >
                {number}
              </div>
            );
          })}
        </div>

        {/* Inner Circle */}
        <div
          className="absolute rounded-full"
          style={{
            width: `${innerRadius * 2}px`,
            height: `${innerRadius * 2}px`,
            top: `${outerRadius - innerRadius}px`,
            left: `${outerRadius - innerRadius}px`,
          }}
        >
          <Minute min={Minute.min}/>
        </div>
        {/* 2nd inner Radius */}
        <div 
        className="absolute rounded-full"
        style={{
          width: `${hourInnerRadius * 2}px`,
          height: `${hourInnerRadius * 2}px`,
          top: `${outerRadius - innerRadius + (innerRadius - hourInnerRadius)}px`,
          left: `${outerRadius - innerRadius + (innerRadius - hourInnerRadius)}px`,
        }}
        ><Hour hour={Hour.hour}/>
        </div>
      </div>

      <h1 className="text-2xl mt-5">{time}</h1>
      
    </div>
  );
}

export default Clock;
