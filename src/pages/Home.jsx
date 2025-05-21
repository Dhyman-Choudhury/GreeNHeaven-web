import React, { useEffect } from 'react';
import Banner from '../components/Banner';
import { useLoaderData, useLocation } from 'react-router';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import OurServices from './OurServices';

const Home = () => {
    const data=useLoaderData()
    const location = useLocation();

    useEffect(() => {
        if (location.state?.message) {
            toast.success(location.state.message);
            window.history.replaceState({}, document.title);
        }
    }, [location]);

    return (
        <div>
            <ToastContainer/>
            <Banner></Banner>
            <OurServices services={data}></OurServices>
            
        </div>
    );
};

export default Home;