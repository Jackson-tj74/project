import ProductCard from "./ProductCard";
const ProductDashBoard=()=>{
    return(
    <>
        <div className="grid grid-cols-2  gap-x-4 bg-gray-500  py-6">
           <ProductCard name="T-shirt" price={2000} status={Boolean} derively="home" quality="high"/>
           <ProductCard name="T-shirt" price={(100)} status={Boolean} derively="home" quality="high "/>
             <ProductCard name="Laptop" price={(20000)} status={Boolean} derively="home" quality="high"/>
                 <ProductCard name="Shoes" price={(200)} status={Boolean} derively="home" quality="high"/>
                
        <ProductCard name="suit" price={(200)} status={Boolean} derively="home" quality="high"/>
           <ProductCard name="jeans" price={(200)} status={Boolean} derively="home" quality="high "/>
             <ProductCard name="cap chica bulls" price={(1000)} status={Boolean} derively="home" quality="high"/>
                 <ProductCard name="pants chicago bull" price={(1000)} status={Boolean} derively="home" quality="high"/>
                
        </div>
    
        </>

    )
}
export default ProductDashBoard;



