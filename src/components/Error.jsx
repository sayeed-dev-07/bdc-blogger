import React from 'react';
import { Link } from 'react-router';

const Error = () => {
    return (
        <div className='w-full h-[90vh] font-outfit items-center justify-center flex-col gap-y-4'>
            <p className='text-4xl'>Something went wrong</p>
            <Link className='text-2xl underline text-blue-600' to='/'>Click here to go to Home page</Link>
        </div>
    );
};

export default Error;