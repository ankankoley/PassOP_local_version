import React from 'react'

const Navbar = () => {
    return (
        <nav className='bg-slate-800 '>
            <div className="  flex justify-between mx-6 md:mx-15 h-15 py-5 items-center">


                <div className="logo font-bold text-white text-2xl">

                    <span className='text-green-500'>&lt;</span>
                    <span>Pass</span>
                    <span className='text-green-500'>OP/&gt;</span>

                </div>
            

                <button className='flex text-white justify-center items-center font-bold cursor-pointer bg-green-600  rounded-full gap-1 ring-white ring-2'>
                    <img src="/github.svg" className='invert w-10 p-1' alt="" />
                   <span className='px-2'> Github</span>
                </button>
            </div>
        </nav>
    )
}

export default Navbar
