import {useState} from "react"
const Paragraph = () =>{
    const[showMore,setShowMore]= useState(false)
    return(
        <>
        <div>
          <p className="text-blue-600 text-4xl py-7 px-5"><u>TJACKSON.COM</u></p>
    <p className="text-2xl text-gray-600 px-80"> wellcome here to</p>
    <h2 className="text-blue-600 text-2xl  px-130"><u>TJACKSON.COM</u></h2>
    <h3 className="text-2xl text-center py-10 "><i>Booking product   here online</i></h3>
    <p>wellcome here on our website.  you can buy a best product you never 
        see it else where you can go.here you booking a best product you are interested
        after that we will derived what you bought to your home as well as you want. 
        but if you don't want that you can either taking it at our post on your place.
        your are our customer so we have to do anything you wanna according our responseblitities.booking
        whatever you want is you choice to choose the best without restriction
        you are wellcome again ClICK HERE IF YOU WANT KNOW MORE </p>
        <div>
        <button className="text-2xl bg-blue-500" 
        onClick={()=>setShowMore(!showMore)}>{showMore ? 
         "HIDE" :"MORE"}</button>
        {showMore &&(
        <p>wellcome try your best to be smart for buying best clothers to 
            wear through booking it here</p>)}</div>
    <h4 className="text-2xl py-10 px-50 "><u><i>YOUR BEST PRODUCT IS HERE</i></u></h4>
</div>



        
        </>
    )
}
export default Paragraph;

    