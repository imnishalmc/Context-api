import { useState, createContext } from "react";

export const cartContext = createContext(null)
export const CartProvider = ({ children })=>{

    const [items,setItems] =useState([])

    return (
        <cartContext.Provider value={{items, setItems}}>
            {children}
{/* //Without this  any component inside the wrapper or the provider will not be rendered  */}
        </cartContext.Provider>
    )
 }