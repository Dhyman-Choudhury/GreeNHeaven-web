import React, { useEffect, useState } from 'react';
import { Link, useLoaderData } from 'react-router';

const AllPlants = () => {
    const plants = useLoaderData()
//   const [plants, setPlants] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     fetch('https://tree-care-server.vercel.app/plants')
//       .then(res => {
//         if (!res.ok) throw new Error('Failed to fetch plants');
//         return res.json();
//       })
//       .then(data => {
//         setPlants(data);
//         setLoading(false);
//       })
//       .catch(err => {
//         setError(err.message);
//         setLoading(false);
//       });
//   }, []);

//   if (loading) return <p>Loading plants...</p>;
//   if (error) return <p>Error: {error}</p>;

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">All Plants</h1>
      <table className="min-w-full border border-gray-300">
        <thead>
          <tr className="bg-green-100">
            <th className="border px-4 py-2 text-left">Plant Name</th>
            <th className="border px-4 py-2 text-left">Category</th>
            <th className="border px-4 py-2 text-left">Watering Frequency</th>
            <th className="border px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {plants.map((plant) => (
            <tr key={plant._id} className="hover:bg-green-50">
              <td className="border px-4 py-2">{plant.plant}</td>
              <td className="border px-4 py-2">{plant.category}</td>
              <td className="border px-4 py-2">{plant.watering}</td>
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
