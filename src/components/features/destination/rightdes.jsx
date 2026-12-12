import React from "react";

const Rightdes = ({ data, current, setCurrent }) => {
  return (
    <div
      className="
    text-white w-1/2 flex flex-col"
    >
      <div className="max-md:gap-10">
        <div className="flex gap-3 *:text-[12px] *:relative *:flex *:gap-2 *:h-full *:items-center">
          {["moon", "mars", "europa", "titan"].map((planet) => (
            <button
              key={planet}
              onClick={() => setCurrent(planet)}
              className={`relative pb-2 transition-all duration-300
          ${
            current === planet
              ? "before:absolute before:content-[''] before:w-full before:h-1 before:bg-gray-400 before:left-0 before:bottom-0"
              : "before:absolute before:content-[''] before:w-0 before:h-1 before:bg-gray-400 before:left-0 before:bottom-0 hover:before:w-full"
          }
          before:transition-all before:duration-500`}
            >
              {planet.toUpperCase()}
            </button>
          ))}
        </div>

        <div className="w-80">
          <h2 className="text-6xl mt-3 mb-3">{data && data.name}</h2>

          <p className="text-[13px] mb-3">{data && data.description}</p>

          <hr className="border-gray-700 mt-5 mb-5" />

          <div className="flex gap-10">
            <div>
              <p className="text-[9px]">AVG. DISTANCE</p>
              <span className="text-sm">{data && data.distance}</span>
            </div>

            <div>
              <p className="text-[9px]">EST. TRAVEL TIME</p>
              <span className="text-sm">{data && data.time}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Rightdes;
