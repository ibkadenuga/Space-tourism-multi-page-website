"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { HiMenu } from "react-icons/hi";
import { AppContext } from "@/contexts/appContext";
import { useContext } from "react";
import Sidebar from "./sidebar";

const Header = () => {
  const pathName = usePathname();
  console.log(pathName);

  const {setIsSidebar,isSidebar} = useContext(AppContext)

  return (
    <header className="max-md:none relative pt-5 font-barlow pl-16 items-center max-lg:pt-0 max-lg:h-fit max-lg:pl-4 max-sm:p-4 gap-4 flex justify-between w-full h-24">
      <Link href={"/"} className={`${pathName == "home" && "active"}`}>
        {" "}
        <svg width="48" height="48" className="shrink-0">
          <g fill="none" fillRule="evenodd">
            <circle cx="24" cy="24" r="24" fill="#FFF" />
            <path
              fill="#0B0D17"
              d="M24 0c0 16-8 24-24 24 15.718.114 23.718 8.114 24 24 0-16 8-24 24-24-16 0-24-8-24-24z"
            />
          </g>
        </svg>
      </Link>

      <button
        onClick={() => {
          setIsSidebar(true)
        }}
        className="min-lg:hidden min-sm:hidden"

      >
        <HiMenu className="text-white w-10 h-10" />
      </button>

      <nav className=" h-15 px-16 w-full max-sm:hidden lg:max-w-220  lg:min-w-184 bg-white/5 backdrop-blur-2xl">
        <div
          className="font-normal *:hover:before:duration-500 *:relative *:hover:before:w-full *:hover:before:h-1 *:hover:before:absolute 
        *:hover:before:left-0 *:hover:before:bg-gray-400 *:hover:before:bottom-0 *:hover:before:content-['']  *:flex *:gap-2 *:h-full
         *:items-center text-gray-300 flex  text-md items-center h-full justify-end gap-20"
        >
          <Link href={"/"} className={`${pathName == "/" && "active"}`}>
            {" "}
            <span className="font-bold text-white">00</span> HOME{" "}
          </Link>

          <Link
            href="/destination"
            className={`${pathName == "/destination" && "active"}`}
          >
            <span className="font-bold text-white">01</span> DESTINATION
          </Link>

          <Link href={"/crew"} className={`${pathName == "/crew" && "active"}`}>
            {" "}
            <span className="font-bold text-white">02</span>
            CREW
          </Link>

          <Link
            href={"/technology"}
            className={`${pathName == "/technology" && "active"}`}
          >
            <span className="font-bold text-white">03</span> TECHNOLOGY
          </Link>
        </div>
      </nav>
            {isSidebar && <Sidebar  />}
    </header>
  );
};

export default Header;
