import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';


import  { useEffect, useState } from 'react';


import { getAllData, getWishData } from '../Utility/AddwishList';
import Gadget from '../Gadeget/Gadget';

const Dashboard = () => {
    const [gadget,setGadget]=useState([])
    useEffect(()=>{
        const cartList= getAllData()
        setGadget(cartList)
    },[])
    console.log(gadget)

    const [prod,setGadgets]=useState([])
    useEffect(()=>{
        const wishList= getWishData()
        setGadgets(wishList)
    },[])
    console.log(gadget)


    

    
    return (
     


    <>
    <div className='flex justify-center p-5'>
<div className="dropdown j">
<div tabIndex={0} role="button" className="btn m-1 text-right">Short</div>
<ul tabIndex={0} className="dropdown-content menu bg-base-100 rounded-box z-[1] w-52 p-2 shadow">
  <li><a>Rating</a></li>
  <li><a>Number of Pages</a></li>
</ul>
</div>
</div>

<div>      
  <Tabs>
    <TabList>
      <Tab>Cart</Tab>
      <Tab>Wish List</Tab>
    </TabList>

    <TabPanel>
    <div>
            <h3 className=' text-3xl font-bold p-12'></h3>
       <div className=" mx-auto  gap-12 mt-7 grid  grid-cols-1 md:grid-cols-2 lg:grid-cols-3 pb-6 ">
            { 
             gadget.map(product => (
                <Gadget key={product.id} product={product} />
            ))} 
        </div>
    </div>
    </TabPanel>

    <TabPanel>
    <div>
            <h3 className=' text-3xl font-bold p-12'></h3>
       <div className=" mx-auto  gap-12 mt-7 grid  grid-cols-1         md:grid-cols-2 lg:grid-cols-3 pb-6 ">
            { 
             prod.map(product => (
                <Gadget key={product.id} product={product} />
            ))} 
        </div>
    </div>
    </TabPanel>
  </Tabs>
</div>
</>
    );
};

export default Dashboard;