import React, { useEffect } from 'react';
import { useLoaderData, useParams } from 'react-router';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const PlantsDetails = () => {

      useEffect (() => {
            document.title = "Plant Details | GreeNHeaveN"
        }, [])
    // const {id}=useParams()
    const event = useLoaderData();
    // const event = data.filter(plant => plant._id === id)
    console.log(event)
    return (
        <div>
            <Navbar></Navbar>
            <div className='py-10 bg-teal-50'>
                <div className=" w-11/12 mx-auto flex flex-col gap-5 lg:flex-row  lg:gap-10 bg-green-300 shadow-md rounded-xl overflow-hidden p-5">
                    {/* Image Section */}
                    <img
                        src={event.photo}
                        alt={event.plant}
                        className="object-cover rounded-xl "
                    />
                    
                    {/* Content Section */}
                    <div className="p-5">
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