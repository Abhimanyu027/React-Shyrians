import React from 'react'
import Section1 from './Components/Section1/Section1'
import Section2 from './Components/Section2/Section2'

const App = () => {

  const users = [
    {
      img:'https://plus.unsplash.com/premium_photo-1661680262186-107e86b264aa?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      intro:'',
      tags:'Satisfied'
    },
    {
      img:'https://plus.unsplash.com/premium_photo-1664303363681-aef67ce44993?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      intro:'',
      tags:'Devatecated'
    },
    {
      img:'https://plus.unsplash.com/premium_photo-1661504946636-d1464c85b022?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      intro:'',
      tags:'Overwelmed'
    },

  ]


  return (
    <div className=''>
      app
      <Section1 users={users}/>
      <Section2 />
    </div>
  )
}

export default App
