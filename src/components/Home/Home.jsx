import React from 'react';
import GadgetsList from '../GadegetsList/GadgetsList';
import { Outlet, useLoaderData } from 'react-router-dom';
import HomeLink from './HomeLink';


const Home = () => {
    const categories=useLoaderData()
    return (<>
       <HomeLink categories={categories}></HomeLink>

       <Outlet></Outlet>
        </>
    );
};

export default Home;