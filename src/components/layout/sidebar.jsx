import React from "react";
import { FaTimes } from "react-icons/fa";
import { AppContext } from "@/contexts/appContext";
import Link from "next/link";
import { useContext } from "react";

const Sidebar = () => {
  const { setIsSidebar } = useContext(AppContext);
  return (
    <div
      className="w-full h-screen sm:hidden bg-black/30 flex justify-end top-0 absolute"
      onClick={() => setIsSidebar(false)}
    >
      <div
        className="w-50 h-full p-4 bg-white"
        onClick={(e) => {
          e.stopPropagation();
        }}
      >
        <button
          className=""
          onClick={() => {
            setIsSidebar(false);
          }}
        >
          <FaTimes className="w-10 h-10" />
        </button>

        <div>
          <Link href={"/"}>
            {" "}
            <span className="font-bold text-white">00</span> HOME{" "}
          </Link>

          <Link href={"/destination"}>
            <span className="font-bold text-white">01</span> DESTINATION{" "}
          </Link>

          <Link href={"/crew"}>
            <span className="font-bold text-white">02</span> CREW{" "}
          </Link>

          <Link href={"/technology"}>
            <span className="font-bold text-white">03</span> TECHNOLOGY{" "}
          </Link>
          
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
