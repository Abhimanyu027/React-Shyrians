import React, { useState } from 'react'

const App = () => {
const [num, setnum] = useState(10)

const btnclicked = () => {

  // *batch Handling* 
  setnum(prev => (prev + 1))
  setnum(prev => (prev + 1))
  setnum(prev => (prev + 1))
  




  // *using array*
  // const newNum = [...num]
  // newNum.push(99)
  // setnum(newNum)


  // *using objects*
  // const newNum = {...num}
  // newNum.user='aman'
  // newNum.age = 40
  // setnum(newNum)
  
}

  return (
    <div>
      <h1>{num}</h1>
      <button onClick={btnclicked}>click</button>
    </div>
  )
}

export default App
