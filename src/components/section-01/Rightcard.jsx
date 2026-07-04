import React from 'react'
import RightCardContent from './RightCardContent'

const Rightcard = (props) => {
    return (
        <div className='h-full w-80 relative overflow-hidden rounded-4xl shrink-0'>
            <img className='h-full w-full object-cover' src={props.img} alt="" />

            <RightCardContent color={props.color} id={props.id} tag={props.tag} />
        </div>
    )
}

export default Rightcard