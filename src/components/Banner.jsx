import React from 'react';

const Banner = () => {
    return (
        <div className="carousel w-full  h-[80vh] ">
            
            <div id="slide1" className="carousel-item relative w-full bg-cover  bg-center" style={{ backgroundImage: "url('https://www.checkbook.org/V2/graphics/articles/Tree-Care/1024/planting-tree.jpg')" }}>
                <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-4">
                    <h2 className="text-white text-3xl md:text-5xl font-bold mb-4">
                         Plant a Tree with the Next Generation
                    </h2>
                    <p className="text-white text-lg mb-6">
                        Teach the next generation to protect the Earth—starting with the simple, powerful act of planting one tree at a time.
                    </p>
                    <button className="btn btn-primary">Explore Now</button>
                </div>
                <div className="absolute left-5 right-5 top-1/2 flex justify-between transform -translate-y-1/2">
                    <a href="#slide3" className="btn btn-circle">❮</a>
                    <a href="#slide2" className="btn btn-circle">❯</a>
                </div>
            </div>

            
            <div id="slide2" className="carousel-item relative w-full bg-cover bg-center" style={{ backgroundImage: "url('https://grangettos.com/cdn/shop/articles/shutterstock_171481493_1500x.jpg?v=1631639572')" }}>
                <div className="absolute inset-0  flex flex-col justify-center items-center text-center px-4">
                    <h2 className="text-white text-3xl md:text-5xl font-bold mb-4">
                        Nourish with Care: The Lifeline of Every Tree Begins with a Drop of Water
                    </h2>
                    <p className="text-white text-lg mb-6">
                        Watering trees regularly ensures deep roots, healthy growth, and long-lasting environmental benefits.
                    </p>
                    <button className="btn btn-primary">Explore Now</button>
                </div>
                <div className="absolute left-5 right-5 top-1/2 flex justify-between transform -translate-y-1/2">
                    <a href="#slide1" className="btn btn-circle">❮</a>
                    <a href="#slide3" className="btn btn-circle">❯</a>
                </div>
            </div>

            
            <div id="slide3" className="carousel-item relative w-full bg-cover bg-center" style={{ backgroundImage: "url('https://www.mistralbonsai.com/wp-content/uploads/2023/07/DSC9633.jpg')" }}>
                <div className="absolute inset-0  flex flex-col justify-center items-center text-center px-4">
                    <h2 className="text-white text-3xl md:text-5xl font-bold mb-4">
                      Bonsai: Cultivating Patience and Beauty in Every Tiny Tree 
                    </h2>
                    <p className="text-white text-lg mb-6">
                        Bonsai trees symbolize patience and harmony, bringing natural beauty into homes.
                    </p>
                    <button className="btn btn-primary">Explore Now</button>
                </div>
                <div className="absolute left-5 right-5 top-1/2 flex justify-between transform -translate-y-1/2">
                    <a href="#slide2" className="btn btn-circle">❮</a>
                    <a href="#slide1" className="btn btn-circle">❯</a>
                </div>
            </div>
        </div>


    );
};

export default Banner;