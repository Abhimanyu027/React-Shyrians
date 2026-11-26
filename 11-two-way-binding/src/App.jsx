import React, { useState } from 'react'

const App = () => {

  const [title, settitle] = useState('')

  const submithandler = (e) =>{
      e.preventDefault()
      console.log('form submit',title)

      settitle('')
    }


  return (

    
    <div>
      <form onClick={(e)=>{
        submithandler(e)
      }}>
        <input
         value={title}
         type="text"
         placeholder='enter your name'
         onChange={(e)=>{
          settitle(e.target.value)
         }}
         
         />
         
        <button>submit</button>
      </form>
    </div>
  )
}

export default App
