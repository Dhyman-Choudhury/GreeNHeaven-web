// src/pages/AddPlants.jsx

import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../Provider/AuthProvider';
import { toast, ToastContainer } from 'react-toastify';


const AddPlants = () => {

      useEffect(() => {
            document.title = "Add Plants | GreeNHeaveN"
        }, [])
    const { user } = useContext(AuthContext);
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

    const handleAddPlants = (e) => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const plantsData = Object.fromEntries(formData.entries());
        // console.log(plantsData)

        fetch('https://tree-care-server.vercel.app/plants', {
            method: "POST",
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(plantsData)
        })
            .then(res => res.json())
            .then(data => {
                if(data.insertedId){
                toast.success('Plant added successfully!');
                form.reset();}
            });
    };

    return (
        <div className="min-h-[calc(100vh-340px)] my-10">
            <ToastContainer />
            <div className="card bg-green-800 max-w-6xl mx-auto shadow-2xl py-5 px-10">
                <h2 className="text-4xl font-semibold text-white text-center">Add Your Plants</h2>
                <div className="card-body">
                    <form onSubmit={handleAddPlants} className="fieldset">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div>
                                <label className="label text-white font-semibold">Photo URL</label>
                                <input type="text" name="photo" className="input w-full" placeholder='Photo URL' required />
                            </div>

                            <div>
                                <label className="label text-white font-semibold">Plant Name</label>
                                <input type="text" name="plant" className="input w-full" placeholder='Plant Name' required />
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
                                <input type="text" name="description" className="input w-full" placeholder='Description' required />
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
                                <input type="text" name="watering" className="input w-full" placeholder='Watering Frequency' required />
                            </div>

                            <div>
                                <label className="label text-white font-semibold">Last Watered Date</label>
                                <input type="date" name="lastWatered" className="input w-full" required min="2025-01-01" max="2025-12-31" />
                            </div>

                            <div>
                                <label className="label text-white font-semibold">Next Watered Date</label>
                                <input type="date" name="nextWatered" className="input w-full" required min="2025-01-01" max="2025-12-31" />
                            </div>

                            <div>
                                <label className="label text-white font-semibold">Health Status</label>
                                <input type="text" name="health" className="input w-full" placeholder='Health Status' required />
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

export default AddPlants;
