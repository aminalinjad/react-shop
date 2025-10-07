import Button from "../../components/Shared/Button.tsx";
import type {Product} from "../../types/products.ts";
import {useShoppingCartContext} from "../../context/ShoppingCartContext.tsx";

interface CartItem extends Product {
    qty?: number;
}

function Cart({product}: {product: CartItem}) {
    const {decreaseProductQty, increaseProductQty, removeFromCart} = useShoppingCartContext()
    return (
        <>

                <div className="shadow p-5 flex justify-between mb-4">
                    <div className="flex">
                        <img className="w-28 object-contain"
                             src={product.image}
                             alt={product.title}/>
                        <h3 className="text-purple-950 self-center ms-4">{product.title}</h3>
                    </div>

                    <div>
                        <Button onClick={() => decreaseProductQty(product)} variant="primary">-</Button>
                        <span className="mx-3">{product?.qty}</span>
                        <Button onClick={() => increaseProductQty(product)} variant="primary">+</Button>
                        <div className="text-center mt-6">
                            <Button onClick={() => removeFromCart(product.id)} variant="danger">Remove</Button>
                        </div>
                    </div>

                </div>

        </>
    )
}

export default Cart