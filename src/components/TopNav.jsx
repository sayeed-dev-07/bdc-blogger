import React from 'react';

const TopNav = () => {
    return (
        <div className='flex py-2 bg-[#8b837a] text-black font-outfit font-semibold px-[5%] lg:px-[10%] items-center justify-between'>
            <div className='hidden sm:flex items-center justify-center gap-7'>
                <div className='cursor-pointer'>
                    <img src="/facebook.svg" alt="" />
                </div>
                <div className='cursor-pointer'><img src="/instagram.svg" alt="" /></div>
                <div className='cursor-pointer'><img src="/youtube.svg" alt="" /></div>
            </div>
            <div className='flex items-center justify-center gap-3'>
                <p className='cursor-pointer hover:text-[#a0233c] transition-all duration-150'>About Us</p>
                <p  className='cursor-pointer hover:text-[#a0233c] transition-all duration-150'>Contact Us</p>
                <p  className='cursor-pointer hover:text-[#a0233c] transition-all duration-150'>Sucess Story</p>
            </div>
        </div>
    );
};

export default TopNav;