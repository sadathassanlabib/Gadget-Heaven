import React from 'react';
import { NavLink } from 'react-router-dom';
import { FaBeer } from 'react-icons/fa';


const Navber = () => {
  const links=<>
  <li><NavLink to="/" className='text-xl font-bold'> Home </NavLink></li>
  <li><NavLink to="/dashboard" className='text-xl font-bold'>Dashboard</NavLink></li>
  <li><NavLink to="/blogs" className='text-xl font-bold'>Blogs</NavLink></li> 
   </>
    return (
     <div className="navbar bg-violet-600 grid grid-rows">
      <div className='flex justify-between'>
          <div className="justify-start">
             <div className="dropdown">
               <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                  <svg
                   xmlns="http://www.w3.org/2000/svg"
                   className="h-5 w-5"
                   fill="none"
                   viewBox="0 0 24 24"
                   stroke="currentColor">
                   <path
                     strokeLinecap="round"
                     strokeLinejoin="round"
                     strokeWidth="2"
                     d="M4 6h16M4 12h8m-8 6h16" />
                  </svg>
               </div>
                <ul
                 tabIndex={0}
                 className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow">
                 {links}
               </ul>
           </div>
           
                 <a className="btn btn-ghost text-xl"> <NavLink to="/" className='text-2xl font-bold'>Gadeget Haven
                  </NavLink> </a>
                </div>
                <div className="justify-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">
                 {links}
                </ul>
                </div>
                <div className="justify-end">
                   <a className="btn"> <FaBeer /></a>
                </div>

                </div>
                <div className='grid'>
                  <h1 className='text-5xl font-extrabold text-slate-200 text-center w-8/10 p-12'>Upgrade Your Tech Accessorize with  Gadget Heaven Accessories</h1>
                  <h3 className='text-3xl font-extralight text-slate-200 text-center w-8/10 px-7 pb-12'>Explore the latest gadgets that will take your experience to the next level. 
                  From smart devices to the coolest accessories, we have it all!</h3>
                  <div className='p-12'>
                  <button className="btn w-1/10">Shop Now</button></div>
                </div>
      </div>
    );
};

export default Navber;