import React from 'react'

const App = () => {
  const submithandeler=(e)=>{
    e.preventDefault()  // *by this we can prevent the default behaviour of form so that we can see the form submittes on the console*
    console.log('form submitted')
  }

  return (
    <div>
      <form onSubmit={(e) =>{
        submithandeler(e)
      }}>
        <input type="text" placeholder='enter your name'/>
        <button>Submit</button>
      </form>
    </div>
  )
}

export default App
