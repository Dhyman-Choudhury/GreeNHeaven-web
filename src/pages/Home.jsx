import React, { useEffect } from 'react';
import Banner from '../components/Banner';
import { useLocation } from 'react-router';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Home = () => {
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
            
        </div>
    );
};

export default Home;