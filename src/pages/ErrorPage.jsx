import React from 'react';
import { NavLink } from 'react-router';

const ErrorPage = () => {
    return (
        <>
            
            <div className='min-h-screen bg-gradient-to-br from-[#d0f0c0] via-[#a8d5ba] to-[#dbe9c2] p-10 flex items-center justify-center'>
                <div className='w-1/2 mx-auto rounded-xl py-12 text-center space-y-5 bg-gradient-to-br from-[#2e7d32] via-[#4caf50] to-[#a5d6a7]'>
                    <h1 className='text-7xl font-thin text-white'> 404 page/ not found page!</h1>
                    <p className='text-xl text-white'>This page is not available here! </p>
                    <NavLink to='/'>
                        <button className='btn btn-primary text-white'>Go to Home</button>
                    </NavLink>
                </div>

            </div>
        

        </>
    );
};

export default ErrorPage;