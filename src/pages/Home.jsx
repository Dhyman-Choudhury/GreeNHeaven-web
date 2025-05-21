import React, { useEffect } from 'react';
import Banner from '../components/Banner';
import { useLoaderData, useLocation } from 'react-router';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import OurServices from './OurServices';
import ContactSection from './ContactSection';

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
        <div className='bg-gradient-to-br from-[#8fad80] via-[#5c9673] to-[#65ad69]'>
            <ToastContainer/>
            <Banner></Banner>
            <OurServices services={data}></OurServices>
            <ContactSection></ContactSection>
            
        </div>
    );
};

export default Home;