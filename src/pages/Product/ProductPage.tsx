import {useParams} from "react-router-dom";
import Button from "../../components/Shared/Button.tsx";
import {useEffect, useState} from "react";
import type {Product} from "../../types/products.ts";
import {getProduct} from "../../services/modules/product.ts";
import {useShoppingCartContext} from "../../context/ShoppingCartContext.tsx";
interface CartItem extends Product {
    qty?: number;
}

function ProductPage() {


    const {increaseProductQty} = useShoppingCartContext()
    const params = useParams<{ id: string }>()
    const [product, setProduct] = useState<CartItem | null>(null);
    const [loading, setLoading] = useState<boolean>(false);

    useEffect(() => {
        setLoading(true);
        const fetchData = () => {
            getProduct(params.id as string).then(res => {
                setProduct(res)
            }).finally(() => {
                setLoading(false);
            })
        };
        fetchData();
    }, []);
    if (loading) {
        return (
            <div className="container mx-auto mt-8">
                <div className="shadow h-48 text-center flex items-center justify-center">
                    loading ...!
                </div>
            </div>
        )
    }
    if (product) {
        return (
            <div className="container mx-auto mt-8">
                <div className="grid grid-cols-12 shadow">
                    <div className="col-span-3 p-4">
                        <img className="w-full h-48 object-contain"
                             src={product?.image}
                             alt={product?.title}/>

                    </div>

                    <div className="col-span-9 flex flex-col justify-between p-5">
                        <div>
                            <h1 className="font-bold text-xl text-purple-950">{product?.title}</h1>
                            <p>{product?.description}</p>
                        </div>

                        <div className="self-end">
                            <Button variant="primary" onClick={() => increaseProductQty(product)}>Add To Cart</Button>
                        </div>
                    </div>


                </div>

            </div>
        )
    }

}

export default ProductPage