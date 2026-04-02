import  { useEffect, useState } from 'react';
import Gadget from '../Gadeget/gadget';
const GadgetsList = () => {
    const [gadget,setgadget]=useState([]);


    useEffect(()=> {
        fetch("./product.json")
        .then(res=> res.json())
        .then(data => setgadget(data))
    },[])
    return (
        <div className="text-center p-4">
           <h2 className="text-3xl font-bold">Gadget:{gadget.length}</h2>
        <div className=" gap-12 mt-7 grid justify-center lg:grid-cols-1  md:grid-cols-2 gap-12  lg:grid-cols-3 pb-6 gap-12 ">
         {
            gadget.map(gadget =>  <Gadget gadget={gadget} key={gadget.product_id}></Gadget>)
         }</div>
        </div>
    );
};

export default GadgetsList;