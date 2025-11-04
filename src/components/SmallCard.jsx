import React from 'react';

const SmallCard = ({func, obj}) => {
    return (
        <div className='flex items-start border rounded-md gap-3 text-start p-4 font-outfit bg-white text-black'>
            <div className='w-[140px] border rounded-xs'>
                <img className='w-full' src={obj.image} alt="" />
            </div>
            <div>
                <div>
                    <p className=' font-semibold'>{obj.title}</p>
                    <p>{obj.author}</p>
                </div>
                <div className='flex justify-end'>
                    <button className='px-3 py-2 border hover:bg-black hover:text-white rounded-xs transition-all duration-200 cursor-pointer' onClick={()=> func(obj.id)}>Read Blog</button>
                </div>
            </div>
        </div>
    );
};

export default SmallCard;