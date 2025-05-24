import React, { useEffect } from 'react';
import { useLoaderData, useLocation} from 'react-router';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { toast, ToastContainer } from 'react-toastify';

const PlantsDetails = () => {

    const event = useLoaderData();

      useEffect (() => {
            document.title = "Plant Details | GreeNHeaveN"
        }, [])

        const location = useLocation();
        
            useEffect(() => {
                if (location.state?.message) {
                    toast.success(location.state.message);
                    window.history.replaceState({}, document.title);
                }
            }, [location]);
    // const {id}=useParams()
    // const event = data.filter(plant => plant._id === id)
    
    return (
        <div>
            <Navbar></Navbar>
            <div className='py-10 bg-base-100'>
                <ToastContainer/>
                <div className=" w-11/12 mx-auto flex flex-col gap-5 lg:flex-row  lg:gap-10 bg-green-300 shadow-md rounded-xl overflow-hidden p-5">
                    {/* Image Section */}
                    <div className='w-1/2'>
                        <img
                        src={event.photo}
                        alt={event.plant}
                        className="rounded-xl  "
                    />
                    </div>
                    
                    {/* Content Section */}
                    <div className="p-5 w-1/2">
                        <h2 className="text-xl font-bold text-gray-900 mb-1">{event.plant}</h2>
                        <p className="text-sm  text-gray-700"><span className='font-semibold text-gray-900'>Category:</span> {event.category}</p>
                        <p className="text-sm text-gray-700 "><span className='font-semibold text-gray-900'>Description:</span> {event.description}</p>
                        <p className="text-sm  text-gray-700"><span className='font-semibold text-gray-900'>Care Level:</span> {event.care}</p>
                        <p className="text-sm  text-gray-700 mb-2"><span className='font-semibold text-gray-900'>Watering Frequency:</span> {event.watering}</p>
                        <p className="text-sm  text-gray-700 mb-2"><span className='font-semibold text-gray-900'>Last Watered Date:</span> {event.lastWatered}</p>
                        <p className="text-sm  text-gray-700 mb-2"><span className='font-semibold text-gray-900'>Next Watered Date:</span> {event.nextWatered}</p>
                        <p className="text-sm  text-gray-700 mb-2"><span className='font-semibold text-gray-900'>Heath Condition:</span> {event. health}</p>
                        <p className="text-sm  text-gray-700 mb-2"><span className='font-semibold text-gray-900'>User Name:</span> {event.name}</p>
                        <p className="text-sm  text-gray-700 mb-2"><span className='font-semibold text-gray-900'>User Email:</span> {event.email}</p>
                        <p className="text-sm  text-gray-700 mb-2"><span className='font-semibold text-gray-900'>Event Date:</span> {event.eventDate}</p>
                    </div>
                </div>
            </div>
            <Footer></Footer>
        </div>
    );
};

export default PlantsDetails;