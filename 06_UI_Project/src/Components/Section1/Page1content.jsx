import React from 'react'
import Leftcontent from './Leftcontent'
import Rightcontent from './Rightcontent'

const Page1content = (props) => {
  return (
    <div className=' h-[90vh] flex
    gap-10 items-center px-18 py-10'>
      
      <Leftcontent />
      <Rightcontent users={props.user}/>
    </div>
  )
}

export default Page1content
