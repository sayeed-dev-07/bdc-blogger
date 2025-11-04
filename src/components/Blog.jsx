import React, { useContext } from 'react';
import { Link, useParams } from "react-router";
import BlogContext from './BlogContext';
const Blog = () => {
    const { id } = useParams();
    const { data } = useContext(BlogContext);
    const obj = data.find(item => item.id == id);

    if (!obj) return <p>Blog not found</p>;


    return (
        <div className='lg:px-[10%] px-[5%] font-outfit py-[5%]  flex items-center justify-center bg-white text-black'>
            <div className='border-[#c6c1ba] w-full border-2 lg:w-[60%] shadow-md rounded-xl bg-[#d8cfbc]'>
                <div className='rounded-t-xl  md:h-[50vh] rounded-b-0 overflow-hidden'>
                    <img className='w-full rounded-t-xl rounded-b-0' src={obj.image} alt={obj.slug} />
                </div>
                <div className='py-8 px-3 md:px-6 flex flex-col gap-y-4 '> 
                    <div className='flex items-center justify-between flex-wrap'>
                    <p className='text-xl font-semibold'>{`Author : ${obj.author}`}</p>
                    <p className='font-semibold'>{`Date : ${obj.date}`}</p>
                </div>
                <p className='text-2xl font-semibold'>{`${obj.title}`}</p>
                <p className='font-semibold text-xl wrap-break-word'>{`🏷️ Tags: ${String(obj.tags)}`}</p>
                <p>{obj.long_description}</p>
                </div>
            </div>
            <Link to='/'>
            <div  className='fixed group border border-black bg-white hover: left-[5%] bottom-[10%] cursor-pointer px-2 py-5 rounded-full hover:bg-black z-50 animate-slide-in'>
                <svg className='className=" fill-black group-hover:fill-white transition-all duration-200"' xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="50px" ><path d="M360-240 120-480l240-240 56 56-144 144h568v80H272l144 144-56 56Z"/></svg>
            </div>
            </Link>
        </div>
    );
};

export default Blog;