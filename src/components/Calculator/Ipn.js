import React, { useState } from "react";


function Ipnr() {
const [num, setNum] = useState({
  p: "",
  n: "",
  r: ""
})

const [calculate, setCalculate] = useState(null);

const handleChange = (event) => {
  const { name, value } = event.target;
  setNum((prevState) => ({
    ...prevState,
    [name]: value // Update the specific property in the object
  }));
};

const principle = Number(num.p);

function calculateChange(){
  const total = Number(num.p) * Number(num.n) * Number(num.r/100);
  setCalculate(total);
}
  return <div className="flex justify-around mt-6">
    <div className="flex items-center flex-col gap-2">
      <input type="number" name="p" value={num.p} onChange={handleChange} className="border-2 border-black font-extrabold" placeholder="Principle Balance"/>
      <input type="number" name="n" value={num.n} onChange={handleChange} className="border-2 border-black font-extrabold" placeholder="Time"/>
      <input type="number" name="r" value={num.r} onChange={handleChange} className="border-2 border-black font-extrabold" placeholder="Rate"/>
      <button className="border-[2px] border-black" onClick={calculateChange}>Calculate</button>
    </div>
    <div className="flex items-start flex-col gap-2">
      <h1 className="mt-6 font-serif font-semibold text-3xl">Profit: <span className="font-thin">{calculate !== null ? calculate : "Enter all numbers"}</span></h1>
      <h2 className="font-serif font-semibold text-2xl"> Principle Balance: <span className="font-thin">{principle}</span></h2>
      <h2 className="font-serif font-semibold text-2xl"> Final Balance: <span className="font-thin"> {calculate + principle} </span></h2>
    </div>
  </div>
}

export default Ipnr;