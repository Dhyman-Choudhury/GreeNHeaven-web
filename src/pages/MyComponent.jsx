import React from 'react';
import { Tooltip } from 'react-tooltip';
import 'react-tooltip/dist/react-tooltip.css';


const MyComponent = () => {
  return (
    <div className="p-20 text-center">
      <h1 className="text-4xl font-semibold text-center text-white py-5">This was built by using Tooltip React</h1>
      <button
        id="fancy-tooltip-btn"
        className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-bold text-lg rounded-lg shadow-lg transition duration-300"
      >
        Hover me 😎
      </button>

      <Tooltip
        anchorSelect="#fancy-tooltip-btn"
        content="🌟 This is a Tree Care Website!"
        className="custom-tooltip"
        place="top"
      />
    </div>
  );
};

export default MyComponent;
