// import React from 'react'
// // import { useNavigate } from 'react-router-dom';
// import { useNavigate } from 'react-router-dom'

// const Navbar = () => {
//     const navigate = useNavigate();

//     const handleLoginClick = () => {
//         navigate('/login');
//     };
//     const email = localStorage.getItem('email');
//     const password = localStorage.getItem('password');
//     const handleLogOut = () => {
//         localStorage.removeItem('email');
//         localStorage.removeItem('password');
//         navigate('/login');
//     }
//     return (
//         <div className='py-8 px-10'>
//             <div className='flex justify-between'>
//                 <div>
//                     <span className='font-semibold text-[#4E42D9] text-[30px]'>Awwww</span>
//                     <span className='font-semibold text-[30px]' >some</span>
//                 </div>
//                 <div className='flex flex-col gap-1 justify-center cursor-pointer hidden '>
//                     <div className='border-2 w-[18px] bg-[#000000]'></div>
//                     <div className='border-2 w-[18px] bg-[#000000]'></div>
//                     <div className='border-2 w-[18px] bg-[#000000]'></div>
//                 </div>
//                 <div className='flex gap-4'>
//                     <div className='text-[24px] font-semibold cursor-pointer'
//                        onClick={() => navigate('/')}
//                     >Home</div>
//                     <div className='text-[24px] font-semibold cursor-pointer'
//                         onClick={() => navigate('/dashboard')}
//                     >Dashboard</div>
//                     <div className='text-[24px] font-semibold cursor-pointer'
//                         onClick={() => navigate('/userTable')}
//                     >UserTable</div>
//                     <div className='text-[24px] font-semibold cursor-pointer'
//                         onClick={() => navigate('/chartPage')}
//                     >Chart Page</div>
//                     {
//                         email && password && <div className='text-[24px] font-semibold cursor-pointer'
//                             onClick={() => navigate('/profile')}
//                         >Profile Page</div>
//                     }

//                     <div className='text-[24px] font-semibold cursor-pointer'
//                         onClick={handleLogOut}
//                     >LogOut</div>


//                     <div>
//                         <button className='text-[16px] font-semibold bg-[#4E42D9] text-[#FFFFFF] w-[126px] h-[50px] rounded cursor-pointer'
//                             onClick={handleLoginClick}
//                         >Login Page</button>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     )
// }

// export default Navbar


import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
    const navigate = useNavigate();
    const [isOpen, setIsOpen] = useState(false);

    const email = localStorage.getItem('email');
    const password = localStorage.getItem('password');

    const handleLoginClick = () => {
        navigate('/login');
    };

    const handleLogOut = () => {
        localStorage.removeItem('email');
        localStorage.removeItem('password');
        navigate('/login');
    };

    return (
        <div className='w-full'>
            <div className="w-full py-4 px-6 bg-white shadow-md">
                <div className="flex justify-between items-center w-full">
                    {/* Logo */}
                    <div className="flex items-center gap-1">
                        <span className="font-semibold text-[#4E42D9] text-[30px]">Awwww</span>
                        <span className="font-semibold text-[30px]">some</span>
                    </div>

                    {/* Hamburger button for mobile */}
                    {
                        !isOpen && <div>
                            <div className="md:hidden flex flex-col gap-1 cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
                                <div className="w-6 h-0.5 bg-black"></div>
                                <div className="w-6 h-0.5 bg-black"></div>
                                <div className="w-6 h-0.5 bg-black"></div>
                            </div>
                        </div>
                    }

                    {
                        isOpen && <div
                            onClick={() => setIsOpen(!isOpen)}
                        >x</div>
                    }

                    {/* Desktop Menu */}
                    <div className="hidden md:flex gap-6 items-center">
                        <div className="text-[20px] font-semibold cursor-pointer" onClick={() => navigate('/')}>Home</div>
                        <div className="text-[20px] font-semibold cursor-pointer" onClick={() => navigate('/dashboard')}>Dashboard</div>
                        <div className="text-[20px] font-semibold cursor-pointer" onClick={() => navigate('/userTable')}>UserTable</div>
                        <div className="text-[20px] font-semibold cursor-pointer" onClick={() => navigate('/chartPage')}>Chart Page</div>
                        {email && password && (
                            <div className="text-[20px] font-semibold cursor-pointer" onClick={() => navigate('/profile')}>Profile Page</div>
                        )}
                        <div className="text-[20px] font-semibold cursor-pointer" onClick={handleLogOut}>LogOut</div>
                        <button
                            className="text-[16px] font-semibold bg-[#4E42D9] text-white w-[126px] h-[50px] rounded"
                            onClick={handleLoginClick}
                        >
                            Login Page
                        </button>
                    </div>
                </div>


                {/* Mobile Menu */}

            </div>
            {isOpen && (
                <div className="flex flex-col justify-center gap-4 mt-4 w-[90%] max-w-[250px] mx-auto sm:w-[200px] md:hidden">
                    <div
                        className="text-[16px] sm:text-[18px] font-semibold cursor-pointer"
                        onClick={() => { navigate('/'); setIsOpen(false); }}
                    >
                        Home
                    </div>
                    <div
                        className="text-[16px] sm:text-[18px] font-semibold cursor-pointer"
                        onClick={() => { navigate('/dashboard'); setIsOpen(false); }}
                    >
                        Dashboard
                    </div>
                    <div
                        className="text-[16px] sm:text-[18px] font-semibold cursor-pointer"
                        onClick={() => { navigate('/userTable'); setIsOpen(false); }}
                    >
                        UserTable
                    </div>
                    <div
                        className="text-[16px] sm:text-[18px] font-semibold cursor-pointer"
                        onClick={() => { navigate('/chartPage'); setIsOpen(false); }}
                    >
                        Chart Page
                    </div>

                    {email && password && (
                        <div
                            className="text-[16px] sm:text-[18px] font-semibold cursor-pointer"
                            onClick={() => { navigate('/profile'); setIsOpen(false); }}
                        >
                            Profile Page
                        </div>
                    )}

                    <div
                        className="text-[16px] sm:text-[18px] font-semibold cursor-pointer"
                        onClick={() => { handleLogOut(); setIsOpen(false); }}
                    >
                        LogOut
                    </div>

                    <button
                        className="text-[15px] sm:text-[16px] font-semibold bg-[#4E42D9] text-white w-full h-[45px] sm:h-[50px] rounded"
                        onClick={() => { handleLoginClick(); setIsOpen(false); }}
                    >
                        Login Page
                    </button>
                </div>
            )}


        </div>

    );
};

export default Navbar;

