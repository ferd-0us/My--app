import React, { useState, useEffect } from 'react'

function Minute(props) {
  
    const [date, setDate] = useState(new Date());


  // Update the clock every second
  useEffect(() => {
    const intervalled = setInterval(() => {
      setDate(new Date());
    }, 1000);
    return () => clearInterval(intervalled);
  }, []);

  const minutes = date.getMinutes();

    const min = [];
    for (let i=0; i<=59; i++) {
        min.push(i);
    }


    
    const radius1 = 200;

  return (
    <div>
        <h1>
            {min.map((m) => {
                const angle1 = (m / 60) * 360;
                const a = radius1 + radius1 * Math.cos((angle1 - 90) * (Math.PI / 180));
                const b = radius1 + radius1 * Math.sin((angle1 - 90) * (Math.PI / 180));
                return (
                    <div key={m} className={`absolute text-black transform -translate-x-1/2 -translate-y-1/2 ${m === minutes ?"text-2xl font-extrabold text-blue-950" : ""}`} 
                    style={{
                        left: `${a}px`,
                        top: `${b}px`,
                      }}>
                    {m}
                </div>
                )
            })}
        </h1>
    </div>
  )
}

export default Minute