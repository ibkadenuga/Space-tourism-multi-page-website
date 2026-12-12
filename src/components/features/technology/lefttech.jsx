
import React from "react";

const Lefttech = ({ data, current, setCurrent }) => {
  const steps = ["one", "two", "three"];

  return (
    <div className="text-white w-full md:w-1/2 pt-18 sm:pt-10 md:pt-16 lg:pt-20 h-fit flex justify-between gap-8">
      
      {/* Number Navigation */}
      <div className="flex flex-col gap-5 shrink-0">
        {steps.map((step, index) => (
          <button
            key={step}
            onClick={() => setCurrent(step)}
            className={`
              w-10 h-10 rounded-full border
              flex items-center justify-center
              transition-all duration-300
              ${
                current === step
                  ? "bg-white text-black border-white"
                  : "bg-transparent text-white border-gray-500 hover:border-white"
              }
            `}
          >
            {index + 1}
          </button>
        ))}
      </div>

      {/* Technology Information */}
      <div className="flex flex-col">
        <h3 className="text-sm text-gray-400 mb-3">
          {data?.title}
        </h3>

        <h2 className="text-3xl mb-3">
          {data?.name}
        </h2>

        <p className="text-[10px] w-68 leading-relaxed">
          {data?.description}
        </p>
      </div>

    </div>
  );
};

export default Lefttech;
