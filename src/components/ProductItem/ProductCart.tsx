import {Link} from "react-router-dom";
import type {Product} from "../../types/products.ts";

function ProductCart({product}: {product: Product}) {


    return (
        <>
            <div className="border rounded-md p-4">
                <img className="w-full h-64 object-contain" src={product.image} alt={product.title}/>
                <h3 className="text-purple-950 my-2 line-clamp-1">{product.title}</h3>
                <p className="text-gray-500 line-clamp-2">{product.description}</p>

                <div className="text-right">
                    <Link to={`/product/${product.id}`}>
                        <button className="bg-purple-950 text-white rounded-lg px-5 py-1 mt-3 cursor-pointer">See Products</button>
                    </Link>
                </div>
            </div>
        </>
    )
}

export default ProductCart