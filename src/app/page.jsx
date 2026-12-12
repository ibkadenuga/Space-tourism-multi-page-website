'use client'
import { useState } from "react";
import Header from "@/components/layout/header";
import Hero from "@/components/features/home/hero";


const Home = () => {
  return (
    <div className="home h-fit min-h-screen flex flex-col">
      <Header />
      <Hero/>

    </div>
  );
};

export default Home;
