import React from "react";
import Image from "next/image";

const Leftdes = ({ image }) => {
  return (
    <div className="w-1/2 max-md:w-full">
      <Image
        src={image}
        alt="moon"
        width={100}
        height={100}
        className="max-md:w-50 max-md:h-50
        w-80 h-80"
      />
    </div>
  );
};

export default Leftdes;
