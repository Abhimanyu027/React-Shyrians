// import React from 'react'
// import { useState } from 'react'
// import { useEffect } from 'react'

// const App = () => {
//   const [num, setNum] = useState(0)
//   const [num2, setNum2] = useState(100)
//   useEffect(function(){
//     console.log('use effect is running')
//   },[num] /* by this the useEffect only runs ones*/)
//   return (
    
//     <div>
//       <h1>The value of num:{num}</h1> 
//       <h1>The value of num2:{num2}</h1>
//       <button 
//       onMouseEnter={function(){
//         setNum(num+1)
//       }}
//       onMouseLeave={function(){
//         setNum2(num2+10)
//       }}
//       >press</button> 
//     </div>
//   )
// }

// export default App







import React, { useEffect, useState } from 'react'

const App = () => {

  const [a, setA] = useState(0)
  const [b, setB] = useState(0)

  useEffect(function(){
    aChanging()
  },[b])
  const aChanging = () =>{
    console.log('a is chnaging')
  }
  const bChanging = () =>{
    console.log('b is chnaging')
  }
  return (
    <div >
      <h1>A is {a}</h1>
      <h1>B is {b}</h1>
      <button
      onClick={()=>{
        setA(a+1)
      }}
      >Change A</button>
      <button
      onClick={()=>{
        setB(b-1)
      }}
      >Change B</button>
    </div>
  )
}

export default App

