import React from 'react';
import { Link } from 'react-router';

const Navbar = () => {
  return (
    <div className='lg:px-[10%] px-[5%] w-full top-0 sticky bg-[#d8cfbc] flex items-center justify-between py-6 font-outfit z-50 shadow-xs text-black'>
      <div>
        <Link className='text-3xl sm:text-5xl font-semibold font-outfit' to='/'>BLOGERS</Link>
      </div>
      <div className='lg:flex hidden items-center justify-center gap-12'>
        <div className='flex font-semibold text-xl items-center justify-center gap-x-4'>
          <Link to='/'>
            <div className='group cursor-pointer'>
              <p className=''>Home</p>
              <div className='w-0 h-[0.1rem] bg-[crimson] group-hover:w-full transition-all duration-200'></div>
            </div>
          </Link>
          <div className='group cursor-pointer'>
            <p className=''>Success Story</p>
            <div className='w-0 h-[0.1rem] bg-[crimson] group-hover:w-full transition-all duration-200'></div>
          </div>
          <div className='group cursor-pointer'>
            <p className=''>About</p>
            <div className='w-0 h-[0.1rem] bg-[crimson] group-hover:w-full transition-all duration-200'></div>
          </div>
          <div className='group cursor-pointer'>
            <p className=''>Blog</p>
            <div className='w-0 h-[0.1rem] bg-[crimson] group-hover:w-full transition-all duration-200'></div>
          </div>
          <div className='group cursor-pointer'>
            <p className=''>Contact</p>
            <div className='w-0 h-[0.1rem] bg-[crimson] group-hover:w-full transition-all duration-200'></div>
          </div>

        </div>
        
      </div>
      <div>
          <button className='capitalize sm:px-7 sm:py-3 py-2 px-5 bg-black text-xl border-black rounded-md text-white cursor-pointer border hover:bg-transparent hover:text-black transition-all duration-200'>join now</button>
        </div>
    </div>
  )
};

export default Navbar;