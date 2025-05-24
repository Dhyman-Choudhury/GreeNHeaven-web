import React, { Suspense, useEffect } from 'react';
import Banner from '../components/Banner';
import { useLoaderData, useLocation } from 'react-router';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import OurServices from './OurServices';
import ContactSection from './ContactSection';
import PlantsCards from './PlantsCards';
import Loading from './Loading';
import MyAnimation from './MyAnimation';
import MyComponent from './MyComponent';
import ThemeToggle from './ThemeToggle';



const Home = () => {

    useEffect(() => {
        document.title = "Home | GreeNHeaveN"
    }, [])
    const newPlants = useLoaderData()
    const location = useLocation();

    useEffect(() => {
        if (location.state?.message) {
            toast.success(location.state.message);
            window.history.replaceState({}, document.title);
        }
    }, [location]);

    return (
        <div className='bg-base-100 '>
            <div className="my-5 flex justify-end pr-20">
                <div>
                    <ThemeToggle />
                    <h2 className='text-2xl text-gray-600'>Dark/Light theme toggle</h2>
                </div>
            </div>

            <div className=' w-11/12 mx-auto bg-[#65ad69] my-5 p-5'>
                <ToastContainer />
                <Banner></Banner>
            </div>

            <div className=' w-11/12 mx-auto bg-[#65ad69] my-10'>
                <PlantsCards newPlants={newPlants}></PlantsCards>
            </div>
            <div className=' w-11/12 mx-auto bg-[#65ad69] my-10'>
                <MyComponent></MyComponent>
                <MyAnimation></MyAnimation>
            </div>
            <div className=' w-11/12 mx-auto bg-[#65ad69] my-10'>
                <Suspense fallback={<span className="loading loading-bars loading-xl"></span>}>
                    <OurServices></OurServices>
                </Suspense>
            </div>
            <div className=' w-11/12 mx-auto bg-[#65ad69] mb-10'>
                <ContactSection></ContactSection>
            </div>




        </div>
    );
};

export default Home;