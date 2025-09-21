import React from 'react';

const Bottle = ({bottle, handleAddToCart}) => {
    const { img, name, price, stock } = bottle;
    // console.log(bottle);

    return (
        <div className='p-[20px] rounded-lg shadow-lg'>
            <img src={img} className='w-[400px] rounded-lg shadow-lg mb-[20px]' alt="" />
            <h2 className='text-[22px] font-semibold text-[#464545] mb-2'>Name: {name}</h2>
            <h3 className='text-[18px] font-bold text-[#464545]'>Price: ${price}</h3>
            <h4 className='text-[16px] font-semibold text-[#464545]'>Available: {stock}</h4>
            <button onClick={() => handleAddToCart(bottle)} className='px-4 py-1 mt-2 font-bold text-red-500 bg-gray-300 rounded-lg cursor-pointer hover:bg-gray-400'>Bye Now</button>
        </div>
    );
};

export default Bottle;