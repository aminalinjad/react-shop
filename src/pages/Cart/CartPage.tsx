import Cart from "../../components/CartPage/Cart.tsx";
import {useShoppingCartContext} from "../../context/ShoppingCartContext.tsx";
import Button from "../../components/Shared/Button.tsx";
import {Link} from "react-router-dom";


function CartPage() {
    const {cartItems} = useShoppingCartContext()
    if (!cartItems.length) {
        return (
            <div className="container mx-auto mt-8">
                <div className="shadow flex flex-col items-center justify-center h-48">
                    <div className="text-xl">There Is No Product In your Cart</div>
                    <Link className="mt-6" to="/store">
                        <Button variant="primary">Store</Button>
                    </Link>
                </div>
            </div>
        )
    }
    return (
        <div className="container mx-auto mt-8">
            {
                cartItems.map(product => (
                    <Cart key={product.id} product={product}/>
                ))
            }

        </div>
    )
}

export default CartPage