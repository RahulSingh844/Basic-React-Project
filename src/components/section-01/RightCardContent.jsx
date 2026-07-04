import React from 'react'

const RightCardContent = (props) => {
  return (
    <div className='h-full w-full absolute top-0 left-0 p-8 flex  flex-col justify-between'>
                <h2 className=' bg-white text-xl rounded-full h-12 w-12 flex justify-center text-black font-extrabold items-center  '>
                   {props.id+1}
                </h2>
                <div>
                    <p className='text-xl text-white mb-2 p-2 leading-relaxed'>
                        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Similique dignissimos repudiandae, maxime tenetur, distinctio repellat, doloribus ipsum rerum aperiam nisi at consectetur quia et a iste dicta. Vero, exercitationem sed.
                    </p>
                    <div className='flex justify-between'>
                        <button style={{backgroundColor:props.color}} className='text-white font-medium px-8 py-2 rounded-full bg-blue-700'>{props.tag}</button>
                        <button style={{backgroundColor:props.color}} className='text-white font-medium px-3 py-2 rounded-full bg-blue-600'>
                            <i className="ri-arrow-right-line  "></i>
                        </button>
                    </div>
                </div>

            </div>
  )
}

export default RightCardContent