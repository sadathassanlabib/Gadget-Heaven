import { useLoaderData, useParams } from 'react-router-dom';
import Gadget from './gadget';
import { useEffect, useState } from 'react';

const AllGadgets = () => {
    const data = useLoaderData();
    const { category } = useParams();
    const [coffee, setCoffee] = useState([]);

    console.log('category', category)
    
    useEffect(()=> {
        if(category){const selectedCa = data.filter(item =>
            item.category=== category)
            setCoffee(selectedCa)}
        else{
        setCoffee(data)
        }
        },[category,data])
 
   
    return (
        <div>
            <h3 className=' text-3xl font-bold p-12'>{category}</h3>
            <div className=" mx-auto  gap-12 mt-7 grid  grid-cols-1  md:grid-cols-2 lg:grid-cols-3 pb-6 ">
                { 
                 coffee.map(product => (
                    <Gadget key={product.id} product={product} />
                ))} 
            </div>
        </div>
    );
};

export default AllGadgets;
