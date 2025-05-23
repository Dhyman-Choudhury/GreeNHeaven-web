// Example: src/components/MyAnimation.js
import React from "react";
import Lottie from "lottie-react";
import myAnimation from "../../Animation - 1748000121540.json"; // path to your Lottie JSON file

const MyAnimation = () => {
  return (
    <div className=" w-1/2 h-30vh mx-auto my-10">
        <h1 className="text-4xl font-semibold text-center text-white py-5">My Animation by using Lottie React</h1>
      <Lottie animationData={myAnimation} loop={true} />
    </div>
  );
};

export default MyAnimation;
