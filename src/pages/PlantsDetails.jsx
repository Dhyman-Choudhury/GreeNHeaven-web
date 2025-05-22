import React from 'react';
import { useLoaderData, useParams } from 'react-router';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const PlantsDetails = () => {
    // const {id}=useParams()
    const event = useLoaderData();
    // const event = data.filter(plant => plant._id === id)
    console.log(event)
    return (
        <div>
            <Navbar></Navbar>
            <div className='py-10'>
                <div className=" w-11/12 mx-auto flex flex-col gap-5 lg:flex-row  lg:gap-10 bg-gray-200 shadow-md rounded-xl overflow-hidden p-5">
                    {/* Image Section */}
                    <img
                        src={event.photo}
                        alt={event.plant}
                        className="object-cover rounded-xl w-full lg:w-1/2"
                    />
                    
                    {/* Content Section */}
                    <div className="p-5">
                        <h2 className="text-xl font-bold text-gray-900 mb-1">{event.plant}</h2>
                        <p className="text-sm  text-gray-600"><span className='font-semibold text-gray-800'>Category:</span>{event.category}</p>
                        <p className="text-sm text-gray-600 "><span className='font-semibold text-gray-800'>Description:</span> {event.description}</p>
                        <p className="text-sm  text-gray-600"><span className='font-semibold text-gray-800'>Care Level:</span> {event.care}</p>
                        <p className="text-sm  text-gray-600 mb-2"><span className='font-semibold text-gray-800'>Watering Frequency:</span> {event.watering}</p>
                        <p className="text-sm  text-gray-600 mb-2"><span className='font-semibold text-gray-800'>Last Watered Date:</span> {event.lastWatered}</p>
                        <p className="text-sm  text-gray-600 mb-2"><span className='font-semibold text-gray-800'>Next Watered Date:</span> {event.nextWatered}</p>
                        <p className="text-sm  text-gray-600 mb-2"><span className='font-semibold text-gray-800'>Heath Condition:</span> {event. health}</p>
                        <p className="text-sm  text-gray-600 mb-2"><span className='font-semibold text-gray-800'>User Name:</span> {event.name}</p>
                        <p className="text-sm  text-gray-600 mb-2"><span className='font-semibold text-gray-800'>User Email:</span> {event.email}</p>
                        <p className="text-sm  text-gray-600 mb-2"><span className='font-semibold text-gray-800'>Event Date:</span> {event.eventDate}</p>
                    </div>
                </div>
            </div>
            <Footer></Footer>
        </div>
    );
};

export default PlantsDetails;