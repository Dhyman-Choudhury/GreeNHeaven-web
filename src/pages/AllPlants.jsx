import React, { useEffect } from 'react';
import { Link, useLoaderData } from 'react-router';

const AllPlants = () => {
    useEffect(() => {
          document.title = "All Plants | GreeNHeaveN"
      }, [])
    const newPlants = useLoaderData()
    const plants = [...newPlants].sort((a, b) => new Date(a.nextWatered) - new Date(b.nextWatered));
    return (
        <div className="container mx-auto p-6 min-h-[calc(100vh-340px)] bg-green-100">
      <h1 className="text-2xl font-bold mb-6">All Plants</h1>
      <table className="min-w-full border border-gray-300">
        <thead>
          <tr className="bg-green-100">
            <th className="border px-4 py-2 text-left">Plant Name</th>
            <th className="border px-4 py-2 text-left">Category</th>
            <th className="border px-4 py-2 text-left">Watering Frequency</th>
            <th className="border px-4 py-2 text-left">Next Watered Date</th>
            <th className="border px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {plants.map((plant) => (
            <tr key={plant._id} className="hover:bg-green-800 hover:text-white">
              <td className="border px-4 py-2">{plant.plant}</td>
              <td className="border px-4 py-2">{plant.category}</td>
              <td className="border px-4 py-2">{plant.watering}</td>
              <td className="border px-4 py-2">{plant.nextWatered}</td>
              <td className="border px-4 py-2 text-center">
                <Link to={`/plantDetails/${plant._id}`}>
                  <button className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600">
                    View Details
                  </button>
                </Link>
              </td>
            </tr>
          ))}
          {plants.length === 0 && (
            <tr>
              <td colSpan="4" className="text-center py-4">No plants found.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
    );
};

export default AllPlants;