import React from 'react';
const Card = ({ obj, func }) => {
    return (
        <div className="card bg-[white] text-black shadow-sm font-outfit">
            <figure>
                <img
                    src={obj.image}
                    alt="Shoes" />
            </figure>
            <div className="card-body flex flex-col gap-y-6">
                <h2 className="card-title text-2xl">{obj.title}</h2>
                <p className='text-xl'>{obj.short_description}</p>
                <div className="card-actions flex items-center justify-between">
                    <div className='font-semibold'>
                        <p>{`Read Time : ${obj.read_time}`}</p>
                        <p>{`Views : ${obj.views}`}</p>
                    </div>
                    <button onClick={() => func(obj.id)} className="btn btn-primary ">Read More</button>
                </div>
            </div>
        </div>
    );
};

export default Card;