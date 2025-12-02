
import {useState} from "react";
import React from 'react'
function ProductCard ({name,price,status,derively,quality}) {
    const [isLiked, setIsLiked] = useState(false)

 const [count, setCount] = useState(0)

    function incrementCount() {
        setCount(prevCount => prevCount + 1)
    }

    function decrementCount() {
        setCount(prevCount =>Math.max (prevCount - 1,0))
    }
    
    return(
        <div className=" bg-gray-500 w-90">
        <p>name:{name}</p>
        <p>price:{price}</p>
        <p>status:{ price = 0 ? "unvaliable" : "valiable"}</p>
        <p>derively:{derively}</p>
        <p>quality:{quality}</p>
        <div className="grid grid-cols-2 gap-x-4">
        <button className="text-1xl bg-blue-500 w-14 h-5"onClick={() => setIsLiked(prevIsLiked => ! prevIsLiked)}>like{isLiked ? "❤️ ": "🖤"} </button>
       
         <>
            <h1>Count: {count}</h1>

            <button onClick={incrementCount} className="bg-blue-500 px-1 py-1 w-20 h-7 
            ">AddCard</button>
            <button onClick={decrementCount} className="bg-red-300 px-1 py-1 w-25 h-7 " >RemoveCard</button>
        </>
        
        </div>
        </div>
        
    )
}
export default ProductCard;
