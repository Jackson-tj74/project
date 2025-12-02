
import {useEffect} from "react"

 const Use = () => {
   // const[countries,setCountries]=useSate([])
    useEffect(()=>{
        const fetchData = async () =>{
            const response= await fetch("https://jsonplaceholder.typicode.com/photos")

            const data= await response.json();
            console.log(data);
            

        }
        fetchData();
    },[]
    )
  return (
    <div>Use</div>
  )
}
export default Use;
