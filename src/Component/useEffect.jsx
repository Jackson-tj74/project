import  { useEffect} from "react"
 import {useState} from "react"
const UseEffect = () => {
const[products,setProducts]=useState([])
  const [isLiked, setIsLiked] = useState(false)

 const [count, setCount] = useState(0)

    function incrementCount() {
        setCount(prevCount => prevCount + 1)
    }

    function decrementCount() {
        setCount(prevCount =>Math.max (prevCount - 1,0))
    }
    useEffect(() => {
        const frechData = async () => {
            const response = await fetch("https://fakestoreapi.com/products")
            const data= await response.json();
           setProducts(data)
            console.log(data);
        }
        frechData();

    },[]);



return (
    <>
    
    <h1>best products you didn't ever see before</h1>
    <div className="grid grid-cols-4 gap-4 bg-gray-500">
        {
            products.map((product)=>(
                <div key={product.id}>
                <img src={product.image} alt={product.title} width="100"/>
                <p>{product.title}</p>
            </div>
            ))
        }
   </div>
</>

)
}
export default UseEffect
