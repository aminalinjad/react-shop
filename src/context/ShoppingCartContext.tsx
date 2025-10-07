import React, {createContext, useContext, useEffect, useState} from "react";
import type {Product} from "../types/products.ts";
import {toast} from "react-toastify";

interface ShoppingCartProvider {
    children: React.ReactNode
}

interface CartItem extends Product {
    qty?: number;
}

interface IShoppingCartContext {
    cartItems: CartItem[],
    increaseProductQty: (product: CartItem) => void,
    decreaseProductQty: (product: CartItem) => void,
    removeFromCart: (productId: number) => void,
    cartQty: number
}

export const ShoppingCartContext = createContext({} as IShoppingCartContext)

// create hooks for get the data
export const useShoppingCartContext = () => {
    return useContext(ShoppingCartContext);
}


export function ShoppingCartProvider({children}: ShoppingCartProvider) {
    let localCart = localStorage.getItem("cartItems")
    const [cartItems, setCartItems] = useState<CartItem[] | []>(() => {
        if (localCart) {
           return JSON.parse(localCart);
        } else {
            return []
        }
    })

    useEffect(() => {
        localStorage.setItem("cartItems", JSON.stringify(cartItems));
    }, [cartItems])



    const increaseProductQty = (product: CartItem) => {
        setCartItems((current) => {
            let selectItem = current.find(item => item.id == product.id)
            toast.success('Add To Cart!');
            if (!selectItem) {
                localStorage.setItem("cartItems", JSON.stringify([...current, {...product, qty: 1}]));
                return [...current, {...product, qty: 1}]
            } else {
                return current.map(item => {
                    if (item.id == selectItem.id) {
                        return {
                            ...item,
                            qty: item.qty! + 1,
                        }
                    } else {
                        return item
                    }
                })
            }
        })
    }

    const decreaseProductQty = (product: CartItem) => {
        setCartItems((current) => {
            let selectItem = current.find(item => item.id == product.id)
            if (!selectItem) {
                return current
            } else {
                return current.map(item => {
                    if (item.id == selectItem.id) {
                        if (item.qty !== 1) {
                            return {
                                ...item,
                                qty: item.qty! - 1,
                            }
                        } else {
                            return item
                        }

                    } else {
                        return item
                    }
                })
            }
        })
    }

    const removeFromCart = (productId: number) => {
        toast.error("Remove From Your Cart!")
        setCartItems((current) => current.filter((i) => i.id !== productId));
    };

    const cartQty = cartItems.reduce((totalQty, item) => {
        return totalQty + item.qty!;
    }, 0)


    return (
        <ShoppingCartContext.Provider value={{cartItems, increaseProductQty, decreaseProductQty, removeFromCart,cartQty}}>
            {children}
        </ShoppingCartContext.Provider>
    )
}