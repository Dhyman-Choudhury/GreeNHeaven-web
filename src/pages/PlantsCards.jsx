import React from 'react';
import { Link, NavLink } from 'react-router';

const PlantsCards = ({ newPlants }) => {

    // console.log(newPlants)

    return (
        <div className='w-10/12 mx-auto py-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
            {
                newPlants.map(event => <div key={event._id} className="bg-white shadow-md rounded-xl overflow-hidden mb-6 w-full md:w-[400px]">
                    {/* Image Section */}
                    <img
                        src={event.photo}
                        alt={event.name}
                        className="w-full p-5 rounded-xl object-contain"
                    />

                    {/* Content Section */}
                    <div className="p-5">
                        <h2 className="text-xl font-bold text-gray-900 mb-1">{event.plant}</h2>
                        <p className="text-sm text-gray-600 "><span className='font-semibold text-gray-800'>Category :</span> {event.category}</p>
                        <p className="text-sm  text-gray-600"><span className='font-semibold text-gray-800'>Care Level:</span> {event.care}</p>
                        <p className="text-sm  text-gray-600 mb-2"><span className='font-semibold text-gray-800'>Health Status:</span> {event.health}</p>
                        <Link to={`/plantDetails/${event._id}`}>
                            <button className='btn btn-primary'>View Details</button>
                        </Link>
                    </div>
                </div>)
            }
        </div>
    );
};

export default PlantsCards;