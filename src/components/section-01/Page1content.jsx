import React from 'react'
import LeftContent from './LeftContent'
import RightPortion from './RightPortion'

const Page1content = (props) => {
  return (
    <div className='flex items-center gap-10 pb-19 pt-6 h-[90vh]  px-14'>
        <LeftContent/>
        <RightPortion users={props.users}/>
    </div>
    
    
  )
}

export default Page1content