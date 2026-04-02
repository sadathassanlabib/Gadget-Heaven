import React from 'react';
import Navber from '../Navber/Navber';
import Footer from '../Footer/Footer';
import { Outlet } from 'react-router-dom';
import { ToastContainer} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Root = () => {
    return (<>
      <ToastContainer></ToastContainer>
       <Navber></Navber>
       <div className='min-h-[calc(100vh-352px)]'>
       <Outlet></Outlet>
       </div>
       <Footer> </Footer>
       </>
    );
};

export default Root;