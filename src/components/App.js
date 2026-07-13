
import React, { useEffect, useState } from "react";
import './../styles/App.css';

const App = () => {

  const [input ,setInput] = useState('');
  const [ numbers,setNumbers] = useState([]);
  const [sum,setSum] = useState(0);

  const handleChange = (e) =>{
    const value = e.target.value;
    setInput(value);

    if(value === "") return;

    setNumbers((prev) => [...prev,parseInt(value)]);
  }

  useEffect(() => {
    const total = numbers.reduce((acc,curr) => acc + curr, 0);
    setSum(total);
  },[numbers]);
  return (
    <div>
      <h1>Sum Calculator</h1>

       <input 
        type="number"
        id="num"
        value={input}
        onChange={(e) => handleChange(e)}
       />

       <h3>Sum : {sum}</h3>
    </div>
  )
}

export default App
