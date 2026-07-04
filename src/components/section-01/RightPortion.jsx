import React from 'react'
import Rightcard from './Rightcard'

const RightContent = (props) => {
  return (
    <div id='right' className='h-full w-10/15 px-13 flex  overflow-y-auto gap-10 '>
      {props.users.map(function(elem , idx){
        return<Rightcard key={idx} color={elem.color} id={idx} img={elem.img} tag={elem.tag} />
      })}
      
      </div>
   
  )
}

export default RightContent