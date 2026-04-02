import React, { useEffect, useState } from 'react';
import { useLoaderData, useParams } from 'react-router-dom';
 import { allCartItem,allWishItem } from '../Utility/AddwishList';
// const {id,product_title,product_image,category,description}=product || {}
const GadgetDetails = () => {
    const{id}=useParams();
    const data= useLoaderData();
    const ides =parseInt(id)
    const [isCart,setCart]=useState(false);

    

    const gadget = data.find(gadget => gadget.id == ides)
    console.log(gadget)

    //handel add to card//
    const handelAsCart = data =>{
       allCartItem(data)

    }
    const handelAsWish= datas =>{
        allWishItem(datas)
 
     }
    
    
    // const [detais,setDetais]=useState({});
    // useEffect(()=>{
    //     const singelData=data.find(item=> item.id=== parseInt(id))
    //     console.log(data)
    //     setDetais(singelData)
    // },[data,id])
    //  const {product_title,product_image,category,description}=data || {}
    //  console.log(data)
    return (
        <div className="hero bg-base-200 min-h-96 mb-4 mt-10  ">
        <div className="hero-content flex-col lg:flex-row">
          <img
            src={gadget.product_image}
            className="max-w-sm rounded-lg shadow-2xl" />
          <div>
            <h1 className="text-5xl font-bold text left">{gadget.product_title}</h1>
            <p className="py-6 text-xl text-left">Product Titel:
          {gadget.description}
            </p>
            <p className='pb-1 text-xl mb-6 text-left'>Specification:{gadget.Specification}</p>
            <p className='text-left text-xl font-bold pb-2'>Price{gadget.price}$</p>
           { <div className= "flex gap-6">
            <button
                 disabled={isCart}
                 onClick={()=>handelAsCart(gadget)} 
                 className="btn btn-primary"> Cart</button>
            <button onClick={()=> handelAsWish(gadget)} className="btn btn-primary"> Add Wish list</button>
            </div> }
          </div>
        </div>
      </div>
    );
};

export default GadgetDetails;