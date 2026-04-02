import React from 'react';
import { NavLink,  } from 'react-router-dom';
const HomeLink = ({categories}) => {

    // console.log('categories', categories.category)
    // categories.map((item)=>{
    //     console.log(item.category)
    // })


    return (
       
            <div>
            <h1 className='text-4xl font-bold text-center p-7'>Explore Cutting-Edge   Gadgets</h1>
    
            <div role="tablist" className="tabs  tabs-boxed">
               
           {categories.map(category=>
            ( <NavLink key={category.category} 
            to={`/${category.category}`} 
            role="tab" className={({isActive}) =>`tab text-2xl ${isActive? 'tab-active':''}`}  >
                {category.category}</NavLink>))}
          
            </div>
        
         

        </div>
    
    );
};

export default HomeLink;