import React from "react";
import Demo from "@/assets/Hero.png";
import { Link } from "react-router-dom";
const Banner = () => {
  return (
    <section>
      <div className="  w-full md:h-[1000px] h-[800px] relative border-none">
        <img src={Demo} alt="Banner" className="w-full h-full object-cover" />

        <Link to={"#"} className="absolute top-[65%] rounded-[4px] left-[50%] translate-x-[-50%] translate-y-[-50%] px-6 py-2 bg-white border-[1px] border-[#CF4978] text-[#FF69B4] text-base font-[800] uppercase">
        Sign Up
        </Link>
      </div>
    </section>
  );
};

export default Banner;
