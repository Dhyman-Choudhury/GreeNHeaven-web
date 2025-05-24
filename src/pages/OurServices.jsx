import React, { use } from 'react';
const promiseData = fetch('services.json')
.then(res=>res.json())


const OurServices = () => {
    const services =use(promiseData);
    // console.log(services)

    return (
        <section className="">
            <div className="max-w-6xl  mx-auto px-4 py-10 text-center">
                <h2 className="text-3xl font-bold text-white mb-4">Our Services</h2>
                <p className="text-gray-200 mb-12">
                    We provide professional tree care services tailored to your environment.
                </p>
                <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="bg-base-100 p-6 rounded-2xl shadow-md hover:shadow-xl transition"
                        >
                            <div className="mb-4 ">
                                <img className='rounded-lg' src={service.image} alt="" />
                            </div>
                            <h3 className="text-xl font-semibold text-green-700 mb-2">
                                {service.title}
                            </h3>
                            <p className="text-gray-600">{service.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default OurServices;