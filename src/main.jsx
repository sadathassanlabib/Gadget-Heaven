import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import Root from './components/Root/Root.jsx';
import Home from './components/Home/Home.jsx';
import Statistics from './components/Statistics/Statistics.jsx';
import Dashboard from './components/Dashboard/Dashboard.jsx';
import Blogs from './components/Blogs/Blogs.jsx';

import AllGadgets from './components/Gadeget/AllGadgets.jsx';
import GadgetDetails from './components/Gadeget/GadgetDetails.jsx';
import Error from './components/Error/Error.jsx';


const router = createBrowserRouter([
  {
    path: "/",
    element: <Root></Root>,
    
    children:[
      {
        path: "/",
        element: <Home></Home>,
        loader:()=>fetch('/category.json'),
        children:[
        {
          path: "/:category",
          element: <AllGadgets></AllGadgets>,
          loader:()=> fetch('/product.json'),
        },

       ]
        
      },
      {
        path: "/details/:id",
        element: <GadgetDetails></GadgetDetails>,
        loader:()=> fetch('/product.json')
      },
      {
        path: "/dashboard",
        element: <Dashboard></Dashboard>,
      },
      {
        path: "/blogs",
        element: <Blogs></Blogs>,
      }
      
      

    ]
  },
  {
    path: "/happy",
    element: <App></App>,
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
      <RouterProvider router={router} />
  </StrictMode>,
)
