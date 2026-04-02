

import { toast } from "react-toastify"; 
 const getAllData= ()=>{

     const allCart= localStorage.getItem("cart");
           if(allCart){
           const storedListed =JSON.parse(allCart)
           return storedListed; 
           }
           else{
           return  [];
           }
 } 

// add gadget to local storage
const allCartItem = id =>{
     console.log(id)
     const card=getAllData();
     console.log(card)
     const isExist= card.find(product=>product.id == id.id)
     
     if(isExist)return toast.error("Alreaday Exist")
        card.push(id)
     localStorage.setItem("cart", JSON.stringify(card))
     toast.success('Successfully toasted!')
 

}




const getWishData= ()=>{

    const allWish = localStorage.getItem("wish");
            if(allWish){
            const storedListed =JSON.parse(allWish)
            return storedListed; 
            }
            else{
            return  [];
            }
} 

// add gadget to local storage
const allWishItem = wish =>{
    console.log(wish)
    const cards=getWishData();
    console.log(cards)
    const isExists= cards.find(product=>product.id == wish.id)
    
    if(isExists) return toast.error("Already Exist")
        cards.push(wish)
    localStorage.setItem("wish", JSON.stringify(cards))
    toast.success('Successfully toasted!')

    
}

export  {allCartItem,getAllData,allWishItem,getWishData}