import React from 'react'

import { useContext } from 'react'
import { cartContext } from './context/cartContect'

const Contextapi_item = ({name,price}) => {
  const cart = useContext(cartContext)
  console.log( cart)
  return (
    <div className='text-center m-2 text-2xl p-3'>
    
<h1 className='mt-10 text-center m-3'>Name: {name}</h1>    
    <p>Price: Rs. {price}</p>
     <button className='bg-blue-900 w-60 h-16 px-10  text-center rounded-2xl text-white m-3' onClick={()=> cart.setItems([...cart.items, {name, price}])} > Add to cart</button>
    
    </div>
  )
}

export default Contextapi_item