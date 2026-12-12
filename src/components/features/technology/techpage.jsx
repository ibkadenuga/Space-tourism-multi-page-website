"use client";
import { useState, useEffect } from "react";
import Lefttech from "./lefttech";
import Righttech from "./righttech";

const tech = {
  one: {
    title: "THE TERMINOLOGY...",
    name: "LAUNCH VEHICLE",
    description:
      "A launch vehicle or carrier rocket is a rocket-propelled vehicle used to carry a payload from Earth's surface to space, usually to Earth orbit or beyond. Our WEB-X carrier rocket is the most powerful in operation. Standing 150 metres tall, it's quite an awe-inspiring sight on the launch pad!",
    image: "/assets/technology/image-launch-vehicle-portrait.jpg",
  },
  two: {
    title: "THE TERMINOLOGY...",
    name: "SPACEPORT",
    description:
      "A spaceport or cosmodrome is a site for launching (or receiving) spacecraft, by analogy to the seaport for ships or airport for aircraft. Based in the famous Cape Canaveral, our spaceport is ideally situated to take advantage of the Earth’s rotation for launch.",
    image: "/assets/technology/image-spaceport-landscape.jpg",
  },
  three: {
    title: "THE TERMINOLOGY",
    name: "SPACE CAPSULE",
    description:
      "A space capsule is an often-crewed spacecraft that uses a blunt-body reentry capsule to reenter the Earth's atmosphere without wings. Our capsule is where you'll spend your time during the flight. It includes a space gym, cinema, and plenty of other activities to keep you entertained.",
    image: "/assets/technology/image-space-capsule-portrait.jpg",
  },
};

const Techpage = () => {
  const [current, setCurrent] = useState("one");
  const [data, setData] = useState(null);
  useEffect(() => {
    setData(tech[current]);
  }, [current]);
  return (
    <div className="flex flex-col min-h-screen gap-8 p-4 sm:p-8 md:p-10 lg:px-20 xl:px-40">
      <div className="text-white flex items-center gap-2 text-sm sm:text-base">
        <span className="text-gray-400">03</span>
        <span>SPACE LAUNCH 101</span>
      </div>
      {data && (
        <div className="flex flex-col-reverse items-center justify-center w-full lg:flex-row">
          <Lefttech setCurrent={setCurrent} current={current} data={data}/>
          <Righttech image={data.image && data.image} />
        </div>
      )}
    </div>
  );
};

export default Techpage;
