import React from 'react';

const Loading = () => {
    return (
        <div className='min-h-screen bg-gradient-to-br from-[#d0f0c0] via-[#a8d5ba] to-[#dbe9c2]  flex justify-center items-center'>
           <span className="loading loading-bars loading-xl"></span>
        </div>
    );
};

export default Loading;