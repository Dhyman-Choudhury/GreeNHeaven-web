import React, { useEffect, useState } from 'react';
import { FaEye, FaPen } from 'react-icons/fa';
import { MdDelete } from 'react-icons/md';
import { Link, useLoaderData } from 'react-router';
import Swal from 'sweetalert2';

const MyPlants = () => {

      useEffect(() => {
            document.title = "MyPlants | GreeNHeaveN"
        }, [])
    const initialData = useLoaderData();
    const [data, setData] = useState(initialData)

    const handleDelete = id => {

        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed) {
                fetch(`https://tree-care-server.vercel.app/plants/email/${id}`, {
                    method: 'DELETE'
                })
                    .then(res => res.json())
                    .then(data => {
                        if (data.deletedCount) {
                            Swal.fire({
                                title: "Deleted!",
                                text: "Your file has been deleted.",
                                icon: "success"
                            });
                            const remainingPlants = data.filter(plant => plant._id !==id)
                            setData(remainingPlants);
                        }
                    })

            }
        });

    }


    return (
        <div className='min-h-[calc(100vh-340px)] bg-green-100'>
            <div className=' grid grid-cols-1 lg:grid-cols-2 gap-5 w-10/12 mx-auto py-10'>
                {
                    data.map(event => (<div key={event._id} className="flex justify-around bg-green-200 rounded-lg p-5">
                        <figure>
                            <img
                                src={event.photo}
                                alt={event.plant}
                                className="object-cover rounded-xl w-full  py-6"
                            />
                        </figure>
                        <div className="p-5">
                            <h2 className="text-xl font-bold text-gray-900 mb-1">{event.plant}</h2>
                            <p className="text-sm  text-gray-700"><span className='font-semibold text-gray-900'>Category:</span> {event.category}</p>
                            <p className="text-sm text-gray-700 "><span className='font-semibold text-gray-900'>Description:</span> {event.description}</p>
                            <p className="text-sm  text-gray-700"><span className='font-semibold text-gray-900'>Care Level:</span> {event.care}</p>
                            <p className="text-sm  text-gray-700 mb-2"><span className='font-semibold text-gray-900'>Watering Frequency:</span> {event.watering}</p>
                            <p className="text-sm  text-gray-700 mb-2"><span className='font-semibold text-gray-900'>Last Watered Date:</span> {event.lastWatered}</p>
                            <p className="text-sm  text-gray-700 mb-2"><span className='font-semibold text-gray-900'>Next Watered Date:</span> {event.nextWatered}</p>
                            <p className="text-sm  text-gray-700 mb-2"><span className='font-semibold text-gray-900'>Heath Condition:</span> {event.health}</p>
                            <p className="text-sm  text-gray-700 mb-2"><span className='font-semibold text-gray-900'>User Name:</span> {event.name}</p>
                            <p className="text-sm  text-gray-700 mb-2"><span className='font-semibold text-gray-900'>User Email:</span> {event.email}</p>
                            <p className="text-sm  text-gray-700 mb-2"><span className='font-semibold text-gray-900'>Event Date:</span> {event.eventDate}</p>
                        </div>
                        <div className="my-5 ">
                            <div className="join join-vertical space-y-1">
                                {/* <Link to={`//${_id}`}><button className="p-3 rounded-lg bg-[#6F4E37] text-white"><FaEye size={22} /></button></Link> */}
                                <Link to={`/updatePlants/${event._id}`}><button className="p-3 rounded-lg bg-gray-700 text-white"><FaPen size={20} /></button></Link>
                                <button onClick={() => handleDelete(event._id)} className="p-3 rounded-lg bg-red-500 text-white"><MdDelete size={22} /></button>

                            </div>
                        </div>
                    </div>))
                }
            </div>
        </div>
    );
};

export default MyPlants;