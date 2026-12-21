import { useContext, useEffect, useState } from "react"
import { ShopContext } from "../context/ShopContext"
import Title from "./Title";
import ProductItem from "./ProductItem";
import Loader from "./Loader";

export const LatestCollection = () => {

    const {products, productsLoading} = useContext(ShopContext);
    const [latestProducts, setLatestProducts] = useState([]);   

    useEffect(() => {
        setLatestProducts(products.slice(0, 10));
    }, [products]);

  return (
    <div className="my-10">
        <div className="text-center py-8 text-3xl">
            <Title text1={'LATEST'} text2={'COLLECTION'} />
            <p className="w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600">
                Discover our latest collection of products, designed with the finest materials and attention to detail.
            </p>
        </div>

        {/* {Rendering Products} */}
        {productsLoading && <Loader text="Loading products..." />}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6">
            {
                latestProducts.map((item, index) => (
                    <ProductItem key={index} id={item._id} image={item.image} name={item.name} price={item.price} />
                ))
            }
        </div>
    </div>
  )
}
