import React, { useEffect, useRef, useState } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';

const Manager = () => {


    let ref = useRef()
    let passwordref = useRef()
    const [form, setform] = useState({ site: "", username: "", password: "" })
    const [passwordsarry, setpasswordsarry] = useState([])


    useEffect(() => {

        let passwords = localStorage.getItem("passwords")


        if (passwords) {
            setpasswordsarry(JSON.parse(passwords))
        }

    }, [])





    const showpassword = (params) => {
        passwordref.current.type = "text";

        if (ref.current.src.includes("/eyecross.svg")) {
            ref.current.src = "/eye.svg";
            passwordref.current.type = "text";


        }
        else {
            ref.current.src = "/eyecross.svg";
            passwordref.current.type = "password";
        }
    }

    const savepassword = (params) => {

        if(form.site.length>3 && form.username.length>3 && form.password.length>3 ){
        setpasswordsarry([...passwordsarry, { ...form, id: uuidv4() }])
        setform({ site: "", username: "", password: "" })

        localStorage.setItem("passwords", JSON.stringify([...passwordsarry, { ...form, id: uuidv4() }]))

        
        toast('Password saved', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark"
            
        });

    }


    else{
        toast("Error: password not saved")

    }

    }

    const editpassword = (id) => {

      
        console.log("edit password with id ",id);
        setform(passwordsarry.filter(i=>i.id==id)[0])
         setpasswordsarry(passwordsarry.filter(item=>item.id!==id))


    }

    const deletepassword = (id) => {

         toast('Password deleted!', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark"

        });

        console.log("deleting password with id ",id);
        let c = confirm("Do you really want to delete this password ?")
        if(c){

            setpasswordsarry(passwordsarry.filter(item=>item.id!==id))
            
            localStorage.setItem("passwords", JSON.stringify(passwordsarry.filter(item=>item.id!==id)))
            
        }
    }




    const handlechange = (e) => {
        setform({ ...form, [e.target.name]: e.target.value })
    }

    const copyText = (text) => {
        toast('Copy to clipboard!', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark"

        });
        navigator.clipboard.writeText(text)
    }





    return (



        <>


            <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"

            />

            <div className="absolute top-0 z-[-2] h-screen w-screen rotate-180 transform bg-green-50
         bg-[radial-gradient(60%_120%_at_50%_50%,hsla(0,0%,100%,0)_0,rgba(252,205,238,.5)_100%)]"></div>


            <div className=" md:mycontanair p-2 px-2 md:px-40 min-h-[90vh]">

                <h1 className='text-4xl font-bold text-center'>

                    <span className='text-green-500'>&lt;</span>
                    <span>Pass</span>
                    <span className='text-green-500'>OP/&gt;</span></h1>
                <p className='text-greeen-900 text-center text-lg'> Your Own Password Manager.</p>

                <div className=" flex flex-col  p-4 gap-8 items-center">

                    <input value={form.site} onChange={handlechange} className="rounded-full border border-green-500 w-full p-4 py-1" placeholder='Enter Website URL' type="text" name="site" id="site" />

                    <div className="flex md:flex-row flex-col gap-8 w-full">
                        <input value={form.username} onChange={handlechange} className='rounded-full border border-green-500 w-full p-4 py-1 ' placeholder='Enter Username' type="text" name="username" id="username" />

                        <div className="relative flex items-center">

                            <input ref={passwordref} value={form.password} onChange={handlechange} className='rounded-full border border-green-500 w-full p-4 py-1 ' placeholder='Enter Password' type="password" name="password" id="password" />

                            <span className='absolute right-0 p-2 items-center cursor-pointer' onClick={showpassword}>
                                <img ref={ref} src="./public/eye.svg" className='h-5 w-5 ' alt="" />
                            </span>
                        </div>

                    </div>

                    <button onClick={savepassword} className='flex gap-2 justify-center items-center font-bold bg-green-500 rounded-full px-4 py-2  w-fit hover:bg-green-400 border-1 border-green-900'><lord-icon
                        src="https://cdn.lordicon.com/vjgknpfx.json"
                        trigger="hover"
                        stroke="bold"
                        colors="primary:#000000,secondary:#000000"
                    >
                    </lord-icon>Save Password</button>
                </div>

                <div className="passwords">
                    <h2 className='text-2xl font-bold py-4'>your Passwords</h2>
                    {passwordsarry.length === 0 && <div>No paswords to show </div>}
                    {passwordsarry.length != 0 && <table className="table-auto w-full rounded-md overflow-hidden">
                        <thead className=' bg-green-800 text-white'>
                            <tr>
                                <th className='py-2'>Site</th>
                                <th className='py-2'>Username</th>
                                <th className='py-2'>Password</th>
                                <th className='py-2'>Action</th>
                            </tr>
                        </thead>
                        <tbody className='bg-green-100'>

                            {passwordsarry.map((item, index) => {

                                return <tr key={index}>
                                    <td className='text-center  py-2 border border-white '>


                                        <div className='flex justify-center items-center gap-2'>
                                            <a href="{item.site}" target='_blank'>{item.site}</a>

                                            <div onClick={() => { copyText(item.site) }} className='flex items-center cursor-pointer'>
                                                <span className="material-symbols-outlined">
                                                    copy_all
                                                </span>
                                            </div>

                                        </div>
                                    </td>

                                    <td className='text-center  py-2 border border-white' >

                                        <div className='flex justify-center items-center gap-2'>
                                            <span>{item.username}</span>

                                            <div onClick={() => { copyText(item.username) }} className='flex items-center cursor-pointer'>
                                                <span className="material-symbols-outlined">
                                                    copy_all
                                                </span>
                                            </div>
                                        </div>
                                    </td>
                                    <td className='text-center   py-2 border border-white'>


                                        <div className='flex justify-center items-center gap-2'>
                                            <span>{item.password}</span>

                                            <div onClick={() => { copyText(item.password) }} className='flex items-center cursor-pointer'>
                                                <span className="material-symbols-outlined">
                                                    copy_all
                                                </span>
                                            </div>
                                        </div>

                                    </td>


                                    <td className='text-center   py-2 border border-white flex items-center justify-center'>

                                        <span onClick={()=>{editpassword(item.id)}} className='cursor-pointer mx-1'>

                                            <lord-icon
                                                src="https://cdn.lordicon.com/exymduqj.json"
                                                trigger="hover"
                                                stroke="bold"
                                                style={{ "width": "25px", "height": "25px" }}
                                            >
                                            </lord-icon>

                                        </span>

                                        <span onClick={()=>{deletepassword(item.id)}} className='cursor-pointer '>

                                            <lord-icon
                                                src="https://cdn.lordicon.com/jzinekkv.json"
                                                trigger="hover"
                                                stroke="bold"
                                                style={{ "width": "25px", "height": "25px" }}
                                            >
                                            </lord-icon>
                                        </span>

                                    </td>


                                </tr>
                            })}
                        </tbody>
                    </table>}



                </div>

            </div>

        </>
    )
}

export default Manager
