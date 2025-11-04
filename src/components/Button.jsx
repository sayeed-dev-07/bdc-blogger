import React from 'react';

const Button = ({obj, func}) => {
    return (
        <div onClick={()=> func(obj.id)} className='border cursor-pointer m-1 rounded-md inline-block p-3 font-outfit font-semibold bg-white'>
            <p className=''>{obj.name}</p>
        </div>
    );
};

export default Button;