import React, { useState } from 'react'

const App = () => {

const [first, setfirst] = useState( [10 ,20 ,30] )

function clickbtn(){
 
  const arr =[...first];
  arr.push(99);
  setfirst(arr)
  





}







  return (
    <div>
      <h1>{first}</h1>
      <button onClick={clickbtn}>click me</button>
    </div>
  )
}

export default App
