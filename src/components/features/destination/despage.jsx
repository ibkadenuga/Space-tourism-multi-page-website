"use client";
import { useState, useEffect ,useContext} from "react";
import Leftdes from "./leftdes";
import Rightdes from "./rightdes";

const destinations = {
  moon: {
    name: "MOON",
    description:
      "See our planet as you’ve never seen it before. A perfect relaxing trip away to help regain perspective and come back refreshed. While you’re there, take in some history by visiting the Luna 2 and Apollo 11 landing sites.",
    distance: "384,400 KM",
    time: "3 Days",
    image: "/assets/destination/image-moon.png",
  },
  mars: {
    name: "MARS",
    description:
      "Don’t forget to pack your hiking boots. You’ll need them to tackle Olympus Mons, the tallest planetary mountain in our solar system. It’s two and a half times the size of Everest!",
    distance: "225 MIL. KM",
    time: "9 MONTHS",
    image: "/assets/destination/image-mars.png",
  },
  europa: {
    name: "EUROPA",
    description:
      "The smallest of the four Galilean moons orbiting Jupiter, Europa is a winter lover’s dream. With an icy surface, it’s perfect for a bit of ice skating, curling, hockey, or simple relaxation in your snug wintery cabin.",
    distance: "628 MIL. KM",
    time: "3 YEARS",
    image: "/assets/destination/image-europa.png",
  },
  titan: {
    name: "TITAN",
    description:
      "The only moon known to have a dense atmosphere other than Earth, Titan is a home away from home (just a few hundred degrees colder!). As a bonus, you get striking views of the Rings of Saturn.",
    distance: "1.6 BIL. KM",
    time: "7 YEARS",
    image: "/assets/destination/image-titan.png",
  },
};

const Despage = () => {
  const [current, setCurrent] = useState("moon");
  const [data, setData] = useState(null);
  useEffect(() => {
    setData(destinations[current]);
  }, [current]);


  return (
    <div className="flex flex-col min-h-screen w-full gap-8 sm:gap-10 p-5 sm:p-8 md:p-10 lg:px-20 xl:px-40">

  <div className="text-white flex items-center gap-2 text-sm sm:text-base">
    <span className="text-gray-400">01</span>
    <span>PICK YOUR DESTINATION</span>
  </div>

  {data && (
    <div className="flex flex-col items-center justify-between gap-10 md:gap-12 lg:flex-row lg:gap-16 w-full">

      {/* Destination image */}
      <div className="w-full lg:w-1/2 flex justify-center">
        <Leftdes image={data.image} />
      </div>

      {/* Destination information */}
      <div className="w-full lg:w-1/2">
        <Rightdes
          setCurrent={setCurrent}
          current={current}
          data={data}
        />
      </div>

    </div>
  )}
</div>
  );
};

export default Despage;
