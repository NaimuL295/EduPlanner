import React from 'react';
import { Outlet } from 'react-router';
import authImage from '../assets/kindpng_2738804.png'; 

const Authentication = () => {
  return (
    <div className=" flex-col-reverse flex  lg:flex-row w-11/12 mx-auto min-h-screen items-center justify-center gap-6 lg:gap-12 py-8">
      
      {/* Image Section */}
      <div className="flex lg:flex-1 justify-center items-center">
        <div className="
          w-full
          max-w-xs sm:max-w-sm md:max-w-md
          lg:max-w-lg
        ">
          <img src={authImage} alt="Auth Illustration" className="w-full h-auto" />
        </div>
      </div>

      {/* Login / Outlet Section */}
      <div className="  flex-1 w-full max-w-md sm:max-w-lg lg:max-w-md mx-4">
        <Outlet />
      </div>

    </div>
  );
};

export default Authentication;
