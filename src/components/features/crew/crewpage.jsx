"use client";
import { useState, useEffect } from "react";
import Leftcrew from "./leftcrew";
import Rightcrew from "./rightcrew";

const crew = {
  doug: {
    title: "COMMANDER",
    name: "Douglas Hurley",
    description:
      "Douglas Gerald Hurley is an American engineer, former Marine Corps pilot and former NASA astronaut. He launched into space for the third time as commander of Crew Dragon Demo-2.",
    image: "/assets/crew/image-douglas-hurley.png",
  },
  mark: {
    title: "MISSION SPECIALIST",
    name: "MARK SHUTTLEWORTH",
    description:
      "Mark Richard Shuttleworth is the founder and CEO of Canonical, the company behind the Linux-based Ubuntu operating system. Shuttleworth became the first South African to travel to space as a space tourist.",
    image: "/assets/crew/image-mark-shuttleworth.png",
  },
  victor: {
    title: "PILOT",
    name: "VICTOR GLOVER",
    description:
      "Pilot on the first operational flight of the SpaceX Crew Dragon to the International Space Station. Glover is a commander in the U.S. Navy where he pilots an F/A-18.He was a crew member of Expedition 64, and served as a station systems flight engineer.",
    image: "/assets/crew/image-victor-glover.png",
  },
  anousheh: {
    title: "FLIGHT ENGINEER",
    name: "ANOUSHEH ANSARI",
    description:
      "Anousheh Ansari is an Iranian American engineer and co-founder of Prodea Systems. Ansari was the fourth self-funded space tourist, the first self-funded woman to fly to the ISS, and the first Iranian in space.",
    image: "/assets/crew/image-anousheh-ansari.png",
  },
};

const Crewpage = () => {
  const [current, setCurrent] = useState("doug");
  const [data, setData] = useState(null);
  useEffect(() => {
    setData(crew[current]);
  }, [current]);
  return (
    <div className="flex-1 flex flex-col
    min-h-screen px-5 sm:px-8 md:px-12 lg:px-20 xl:px-30">
      <div className="text-white flex space-x-2">
        <span className="text-gray-400">02</span>
        <span>MEET YOUR CREW</span>
      </div>

      {data && (   // Ensure data is loaded before rendering by makimg this condition...
        <div className="flex flex-col-reverse items-center w-full lg:flex-row">
          <Leftcrew setCurrent={setCurrent} current={current} data={data} />
          <Rightcrew image={data.image && data.image} />
        </div>
      )}
    </div>
  );
};

export default Crewpage;
