import {Link} from "react-router-dom";
import {useShoppingCartContext} from "../../context/ShoppingCartContext.tsx";
import {LucideLogIn, ShoppingCart} from "lucide-react"
import {useContext} from "react";
import {LoginContext} from "../../context/LoginContext.tsx";

function Header() {

    const {cartQty} = useShoppingCartContext()

    const {isLogin} = useContext(LoginContext)

    return (
        <>
            <div className="h-14 shadow flex items-center">
                <div className="container mx-auto flex justify-between px-5">
                    <ul className="flex items-center space-x-4">
                        <li>
                            <Link to="/">Home</Link>
                        </li>
                        <li>
                            <Link to="/store">Store</Link>
                        </li>

                    </ul>

                    <div className="relative flex gap-4">
                        {isLogin ? (
                            <Link to="/dashboard" className="text-blue-600 hover:underline">
                                Dashboard
                            </Link>
                        ) : (
                            <Link to="/login">
                                <LucideLogIn
                                    className="cursor-pointer text-gray-600 hover:text-black"
                                />
                            </Link>

                        )}
                        <Link to="/cart">
                            <ShoppingCart/>
                            <button
                                className="absolute size-5 flex items-center justify-center rounded-full -top-2.5 -right-2 bg-purple-950 text-white py-1 cursor-pointer">{cartQty}</button>
                        </Link>


                    </div>
                </div>
            </div>
        </>
    )
}

export default Header