import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { FaHome, FaGamepad } from "react-icons/fa";


function Header() {
    const [toggle, settoggle] = useState(false);

    const handleToggle = () => {
        settoggle(prev => !prev);
    }


    return (
        <div className='bg-gray-600 p-1.5 text-white flex justify-between'>

            <div>
                <button
                aria-label='Toggle menu'
                    onClick={handleToggle}
                    className="sm:hidden flex flex-col gap-1 cursor-pointer"
                >
                    {toggle ? (
                        <>
                            <span className="w-6 h-0.5 bg-white rotate-45 translate-y-1.5 transition-all"></span>
                            <span className="w-6 h-0.5 bg-white opacity-0 transition-all"></span>
                            <span className="w-6 h-0.5 bg-white -rotate-45 -translate-y-1.5 transition-all"></span>
                        </>
                    ) : (
                        <>
                            <span className="w-6 h-0.5 bg-white transition-all"></span>
                            <span className="w-6 h-0.5 bg-white transition-all"></span>
                            <span className="w-6 h-0.5 bg-white transition-all"></span>
                        </>
                    )}
                </button>


                {toggle && (
                    <div className="sm:hidden absolute top-12 left-0 w-full bg-gray-700 flex flex-col gap-2 p-3 z-50">
                        <NavLink to="/" className={({isActive})=>isActive?"p-2 rounded-lg bg-blue-400":"p-2 rounded-lg"}>Home</NavLink>
                        <NavLink to="/games" className={({isActive})=>isActive?"p-2 rounded-lg bg-blue-400":"p-2 rounded-lg"}>Game</NavLink>
                        <NavLink to="/document" className={({isActive})=>isActive?"p-2 rounded-lg bg-blue-400":"p-2 rounded-lg"}>Docs</NavLink>
                    </div>
                )}


                <div className='sm:flex sm:justify-between hidden'>
                    <div className='sm:w-auto w-1.5'>
                        <svg
                            width="150"
                            height="56"
                            viewBox="0 0 220 80"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <defs>
                                <linearGradient id="grad" x1="0" y1="0" x2="1" y2="1">
                                    <stop offset="0%" stop-color="#22D3EE" />
                                    <stop offset="100%" stop-color="#7C3AED" />
                                </linearGradient>
                            </defs>

                            <path
                                d="M40 30
                        C30 30, 20 40, 20 50
                        C20 60, 30 65, 40 65
                        H80
                        C90 65, 100 60, 100 50
                        C100 40, 90 30, 80 30
                        Z"
                                fill="url(#grad)"
                            />

                            <rect x="40" y="42" width="14" height="4" rx="2" fill="white" />
                            <rect x="45" y="37" width="4" height="14" rx="2" fill="white" />

                            <circle cx="78" cy="42" r="3" fill="#FACC15" />
                            <circle cx="86" cy="48" r="3" fill="#22C55E" />
                            <circle cx="86" cy="36" r="3" fill="#EF4444" />

                            <text
                                x="120"
                                y="55"
                                font-size="32"
                                font-weight="700"
                                fill="url(#grad)"
                                font-family="Arial, Helvetica, sans-serif"
                            >
                                SGP
                            </text>
                        </svg>
                    </div>
                    <div className='flex justify-between sm:w-xs md:w-2xs w-auto p-2 text-shadow-lg'>
                        <NavLink to='/' className='cursor-pointer mx-2 font-sans'>
                            <FaHome size={28} />
                        </NavLink>
                        <NavLink to='/games' className='cursor-pointer mx-2 font-stretch-75%'>
                            <FaGamepad size={30} />
                        </NavLink>
                        <NavLink to='/document' className='cursor-pointer mx-2 font-stretch-75%'>
                            <span className='font-semibold text-xl'>Docs</span>
                        </NavLink>
                    </div>
                </div>
            </div>

            <div className='sm:w-80'>
                <div className='flex justify-between w-auto cursor-pointer p-2'>
                    <NavLink to='/signup' className='mx-4 font-semibold cursor-pointer sm:text-lg'>
                        signup
                    </NavLink>
                    <NavLink to='/login' className='mx-2 font-semibold sm:text-lg cursor-pointer'>
                        Login
                    </NavLink>
                </div>
            </div>
        </div>
    )
}
export default Header