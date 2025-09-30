import React, { useState } from 'react'
import { Link } from "react-router-dom"
import {  Bars3Icon, XCircleIcon } from '@heroicons/react/24/solid'
import HomeIcon from '@mui/icons-material/Home';

function Header() {
    const [isOpen, setIsOpen] = useState(false);

  return (
    <div className='flex justify-between px-3 pl-3 pr-3 m-3 font-cursive'>
        <div className='px-3'>
            <h2 className='text-2xl font-semibold font-serif p-2'> My <span>Profile</span></h2>
        </div>
        <div>
            <div onClick={() => setIsOpen(!isOpen)} className='md:hidden fixed top-4 right-4'>
                <span>
                { isOpen === true ? <XCircleIcon className="size-6 text-blue-500" /> : 
              <Bars3Icon className="size-6 text-blue-500" /> }
                </span>
            </div>
            <div className='gap-2 font-bold text-black p-2 class mr-14'>
            <nav>
                <ul className={`md:flex absolute duration-1000 md:static ${isOpen ? "top-0" : "-top-60"}`}>
                    <li className='mr-2 md: gap-2'>
                    <Link to="/"><HomeIcon />Home</Link>
                    </li>
                    <li className='mr-2 md: gap-2'>
                    <Link to="/profile">Profile</Link>
                    </li>
                    <li className='mr-2 md: gap-2'>
                    <Link to="/work">Work</Link>
                    </li>
                    <li className='mr-2 md: gap-2'>
                    <Link to="/About">About</Link>
                    </li>
                    <li className='mr-2 md: gap-2'>
                    <Link to="/Clock">Clock</Link>
                    </li>
                </ul>
            </nav>
            </div>
        </div>
    </div>
  )
}

export default Header