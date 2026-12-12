import React from "react";
import Link from "next/link";

const Hero = () => {
  return (
    <div className="flex-1 flex flex-col items-center justify-center">
      <div className="max-md:flex-col max-md:items-center max-md:w-full max-md:pt-0 
      max-md:gap-20
       max-w-250 pt-20 w-full flex justify-between">
        <div className="max-md:w-full max-md:items-center max-md:text-center
        text-[#D0d6f9] w-1/2 flex flex-col hero gap-4">
          <p className="text-xl">SO, YOU WANT TO TRAVEL TO</p>
          <h2 className="max-md:text-8xl text-white text-9xl font-bellefair">SPACE</h2>
          <p className="max-md:w-80 text-lg">
            Let’s face it; if you want to go to space, you might as well
            genuinely go to outer space and not hover kind of on the edge of it.
            Well sit back, and relax because we’ll give you a truly out of this
            world experience!
          </p>
        </div>
        <Link
          href={"/destination"}
          className="text-black w-50 h-50 text-xl after:content-[''] after:w-full after:h-full after:rounded-full after:absolute relative 
          after:top-0 after:left-0 after:duration-900 hover:after:scale-160 after:bg-white/10 flex  items-center justify-center rounded-full bg-white 
          font-bold"
        >
          EXPLORE
        </Link>
      </div>
    </div>
  );
};

export default Hero;
