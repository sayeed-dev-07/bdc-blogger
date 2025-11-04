
import React, { useState } from 'react';
import BlogContext from './BlogContext';
import { useContext } from 'react';
import SmallCard from './SmallCard';
import Button from './Button';

const Sidebar = ({ handleClick }) => {
    const { data, catg } = useContext(BlogContext)
    const [categories, setCategories] = useState(data)

    function handleCatg(id) {
        if (id === "all") {
            // show all again
            setCategories(data);
        } else {
            const filtered = data.filter(item => item.category_id === id);
            setCategories(filtered);
        }
    }

    return (
        <div className='p-4 md:w-[350px] w-full lg:w-[400px] rounded-md border-slate-500  text-black bg-[#8c8a7dd4] border-[0.1rem]'>
            <div className='my-5'>
                <Button func={() => setCategories(data)} obj={{ id: "all", name: "All" }} />
                {catg.map(item => (
                    <Button func={handleCatg} key={item.id} obj={item} />
                ))}
            </div>

            <div className='flex flex-col gap-y-3'>
                {
                    categories.map(item => (
                        <SmallCard key={item.id} func={handleClick} obj={item} />
                    ))
                }
            </div>
        </div>
    );
};

export default Sidebar;