import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [clickCounter, setClickCounter] = useState(()=>{
    const incomeNumber = localStorage.getItem("savedNumber");
    return incomeNumber ? JSON.parse(incomeNumber) : 0 ;
  })

  const clickHandler = ()=>{
    setClickCounter(clickCounter + 1);
 }
//   const clickHandler = ()=>{
//     const newCount = clickCounter + 1;
//     setClickCounter(newCount);
//     localStorage.setItem("savedNumber",JSON.stringify(newCount));
//  }

 useEffect(()=>{
  localStorage.setItem("savedNumber",JSON.stringify(clickCounter))
 },[clickCounter]);

  return (
    <>
      <div className='mainBox'>ABC
        <button onClick={clickHandler}>Click {clickCounter}</button>
      </div>
    </>
  )
}

export default App
