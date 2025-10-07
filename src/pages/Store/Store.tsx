import ProductCart from "../../components/ProductItem/ProductCart.tsx";
import { useEffect, useState } from "react";
import { getProducts } from "../../services/modules/product.ts";
import type {Product} from "../../types/products.ts";

function Store() {
    const [products, setProducts] = useState<Product[]>([]);

    useEffect(() => {
        const fetchData = () => {
            getProducts().then(res => {
                setProducts(res)
            })
        };
        fetchData();
    }, []);
    return (
        <>
            <div className="container mx-auto mt-8">
                <h1 className="text-2xl font-bold text-purple-950 border-b-2 border-purple-950 w-fit mb-10 mx-auto">Product List</h1>
                <div className="grid grid-cols-1 sm:grid-cols-2  md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {
                        products.map((product: Product) => (
                            <ProductCart key={product.id} product={product}/>
                        ))
                    }


                </div>
            </div>

        </>
    )
}

export default Store