import React from 'react'

const Footer = () => {
    return (
        <div className='bg-slate-800  flex text-white flex-col justify-center items-center  w-full '>

            <div className="logo font-bold text-white text-xl ">

                <span className='text-green-500'>&lt;</span>
                <span>Pass</span>
                <span className='text-green-500'>OP/&gt;</span>

            </div>
            <div className='flex gap-2  justify-center items-center text-xl'>
                Created with <img className='w-7 ' src="/heart.svg" alt="" />by Ankan
            </div>
        </div>
    )
}

export default Footer
