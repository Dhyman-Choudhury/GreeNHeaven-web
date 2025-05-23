import React, { use, useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import { AuthContext } from '../Provider/AuthProvider';
import Swal from 'sweetalert2';


const UpdatePlants = () => {

      useEffect(() => {
            document.title = "Update | GreeNHeaveN"
        }, [])
    const { user } = use(AuthContext); 
    
    const [dateTime, setDateTime] = useState("");

    useEffect(() => {
        const updateTime = () => {
            const now = new Date();
            const offset = now.getTimezoneOffset();
            const localISOTime = new Date(now.getTime() - offset * 60000)
                .toISOString()
                .slice(0, 16);
            setDateTime(localISOTime);
        };

        updateTime(); // initial call

        const interval = setInterval(updateTime, 1000); // update every second

        return () => clearInterval(interval); // cleanup on unmount
    }, []);


    const { _id, plant, photo, description, watering, health, lastWatered, nextWatered } = useLoaderData()

    const handleUpdatePlants = e => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const updatedData = Object.fromEntries(formData.entries())


        fetch(`https://tree-care-server.vercel.app/plants/${_id}`,{
            method:'PUT',
            headers:{
                'content-type':'application/json'
            },
            body:JSON.stringify(updatedData)
        })
        .then(res =>res.json())
        .then(data=>{
            if(data.modifiedCount){
                 Swal.fire({
                    position: "top-end",
                    icon: "success",
                    title: "Plant updated successfully.",
                    showConfirmButton: false,
                    timer: 1500
                  });
            }
        })

    }
    return (
        <div className="min-h-[calc(100vh-340px)] my-10">
            <div className="card bg-green-800 max-w-6xl mx-auto shadow-2xl py-5 px-10">
                <h2 className="text-4xl font-semibold text-white text-center">Update Your Plants</h2>
                <div className="card-body">
                    <form onSubmit={handleUpdatePlants} className="fieldset">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div>
                                <label className="label text-white font-semibold">Photo URL</label>
                                <input type="text" name="photo" className="input w-full" defaultValue={photo} required />
                            </div>

                            <div>
                                <label className="label text-white font-semibold">Plant Name</label>
                                <input type="text" name="plant" className="input w-full" defaultValue={plant} required />
                            </div>

                            <div>
                                <label className="label text-white font-semibold">Category</label>
                                <select name="category" className="select w-full" required>
                                    <option disabled selected value="">Pick a Category</option>
                                    <option>Succulent</option>
                                    <option>Fern</option>
                                    <option>Flowering</option>
                                </select>
                            </div>

                            <div>
                                <label className="label text-white font-semibold">Description</label>
                                <input type="text" name="description" className="input w-full" defaultValue={description} required />
                            </div>

                            <div>
                                <label className="label text-white font-semibold">Care Level</label>
                                <select name="care" className="select w-full" required>
                                    <option disabled selected value="">Care Level</option>
                                    <option>Easy</option>
                                    <option>Moderate</option>
                                    <option>Difficult</option>
                                </select>
                            </div>

                            <div>
                                <label className="label text-white font-semibold">Watering Frequency</label>
                                <input type="text" name="watering" className="input w-full"  defaultValue={watering} required />
                            </div>

                            <div>
                                <label className="label text-white font-semibold">Last Watered Date</label>
                                <input type="date" name="lastWatered" className="input w-full" defaultValue={lastWatered} required min="2025-01-01" max="2025-12-31" />
                            </div>

                            <div>
                                <label className="label text-white font-semibold">Next Watered Date</label>
                                <input type="date" name="nextWatered" className="input w-full" defaultValue={nextWatered} required min="2025-01-01" max="2025-12-31" />
                            </div>

                            <div>
                                <label className="label text-white font-semibold">Health Status</label>
                                <input type="text" name="health" className="input w-full" defaultValue={health} required />
                            </div>

                            <div>
                                <label className="label text-white font-semibold">User Name</label>
                                <input type="text" name="name" value={user?.displayName || ''} readOnly className="input w-full" />
                            </div>

                            <div>
                                <label className="label text-white font-semibold">Email</label>
                                <input type="email" name="email" value={user?.email || ''} readOnly className="input w-full" />
                            </div>
                            <div>
                                <label className="label text-white font-semibold"> Date and Time</label>
                                <input

                                    type="datetime-local"
                                    value={dateTime}
                                    name="eventDate"
                                    className='w-full input'
                                />
                            </div>
                        </div>

                        <input className="btn btn-primary mt-4" type="submit" value="Submit" />
                    </form>
                </div>
            </div>
        </div>
    );
};

export default UpdatePlants;