
import Footer from "./Component/Footer"
import ProductDashBoard from "./Component/ProductDashBoard"
import Paragraph from "./Component/Paragraph"
import UseEffect from "./Component/useEffect"

//import Use  from "./Component/Use.jsx"


function App() {
  return(
    <>

 <div className="text-4xl bg-blue-700 py-4">
    <Footer name="TJACKSON.COM" /></div>
 <Paragraph/>
 <UseEffect />

   <ProductDashBoard />
   <div className="text-center text-2xl bg-blue-700  w-330 h-30 ">
   <Footer name=" vist wwwtjackson.com" /></div>
  

</>
  )
}

export default App
