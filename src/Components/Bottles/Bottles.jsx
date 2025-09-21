import React, { use, useState } from 'react';
import Bottle from '../Bottle/Bottle';

const Bottles = ({ bottlesPromise }) => {
    const [cart, setCart] = useState([]);
    const bottles = use(bottlesPromise);
    
    const handleAddToCart = (bottle) => {
        const newCart = [...cart, bottle];
        setCart(newCart);
        // console.log("Add to bottle....", bottle);
    }
    // console.log(bottles);

    return (
        <>
        <div className='mb-[100px]'>
            <h1 className='text-2xl md:text-4xl font-bold font-Hind my-[20px] ml-[20px] md:ml-0'>Bottles: {bottles.length}</h1>
            <p>Added to cart: {cart.length}</p>
            <div className='m-[20px] md:m-0 grid-cols-3 gap-5 md:grid'>
                {
                bottles.map(bottle => <Bottle 
                    key={bottle.id} 
                    handleAddToCart={handleAddToCart}
                    bottle={bottle}></Bottle>)
            }
            </div>
        </div>

        <div className='w-full h-[80px] bg-gray-100 flex items-center justify-center'>
            <p>All CopyRight Resurved-2025 By | Shiful Islam.</p>
        </div>

        </>
    );
};

export default Bottles;