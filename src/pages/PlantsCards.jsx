import React from 'react';
import { Link, NavLink } from 'react-router';

const PlantsCards = ({ newPlants }) => {
    // if (!Array.isArray(newPlants)) {
    //     return <div className="text-center mt-10 text-red-500">No plant data available or data format is invalid.</div>;
    // }
     const sortedPlants = [...newPlants].sort((a, b) => new Date(b.eventDate) - new Date(a.eventDate));
    return (
        <div>
            <h2 className='text-5xl font-bold text-white text-center pt-10'>New Plants</h2>
             <div className='w-10/12 mx-auto py-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
            
            {
                sortedPlants.map(event => (
                    <div key={event._id} className="bg-base-100 shadow-md rounded-xl overflow-hidden m-6 w-full ">
                        <img
                            src={event.photo}
                            alt={event.name}
                            className="w-full p-5 object-cover rounded-xl h-2/3"
                        />
                        <div className="p-5">
                            <h2 className="text-xl font-bold text-green-700 mb-1">{event.plant}</h2>
                            <p className="text-sm text-gray-600 "><span className='font-semibold text-green-700'>Category :</span> {event.category}</p>
                            <p className="text-sm text-gray-600"><span className='font-semibold text-green-700'>Care Level:</span> {event.care}</p>
                            <p className="text-sm text-gray-600 mb-2"><span className='font-semibold text-green-700'>Health Status:</span> {event.health}</p>
                            <Link to={`/plantDetails/${event._id}`}>
                                <button className='btn btn-primary'>View Details</button>
                            </Link>
                        </div>
                    </div>
                ))
            }
        </div>
        </div>
       
    );
};


export default PlantsCards;