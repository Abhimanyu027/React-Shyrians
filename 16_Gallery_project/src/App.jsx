import axios from 'axios'
import React, { useState } from 'react'

const App = () => {

  const [userData, setUserData] = useState([])
  const getdata = async () => {
    // console.log('data aa gya')
    const response = await axios.get('https://picsum.photos/v2/list?page=2&limit=30')
    setUserData(response.data)
        console.log(response.data)

  }

  let PrintUserData = 'No user data available'

  if(userData.length>0){
    PrintUserData = userData.map(function(elem,idx){
      return <div key={idx}>
        <a href={elem.url} target='_blank'>
          <div className='h-50 w-60 overflow-hidden rounded-xl'>
        <img className='h-full w-full object-cover' src={elem.download_url} alt="" />
        </div>
        <h1 className='font-bold text-2xl'>{elem.author}</h1>
        </a>
      </div>
    })
  }
  return (
    <div className='bg-black h-screen overflow-auto p-4 text-white'>
      
      <button 
      onClick={()=>{
        getdata()
      }}
      className='bg-green-600 active:scale-95 m-8 rounded text-white px-10 py-2'>get data</button>
      
      <div className='flex flex-wrap gap-3'>
        {PrintUserData}
      </div>
    </div>
  )
}

export default App
