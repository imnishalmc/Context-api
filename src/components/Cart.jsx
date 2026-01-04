//this is actualaly to show what i have add in the cart also calculate the  total price and all 
//basically it gives me the overview that what i have added to the cart 

import React from 'react';
import { useContext } from 'react';
import { cartContext } from '../context/cartContect';

const Cart = () => {
    const cart = useContext(cartContext);
    const total = cart.items.reduce((a,b) => a + b.price,0 )
    return (
        <>
            <div className=' text-2xl text-center '>
                <h1 className='mt-10 text-3xl font-bold'>This is where all your add to cart items will appear </h1>
                {cart && cart.items.map(item=>
                    <li className='font-bold mt-8  text-2xl'>{item.name} - Rs.{ item.price}</li>
                )}

                <h4 className='font-bold text-2xl text-blue-900'>Total : ${total}</h4>
            </div>

        </>
    )
}
export default Cart 