// import React from "react";
// import Demo from "@/assets/Hero.png";
// import { Link } from "react-router-dom";
// import { NavHashLink } from "react-router-hash-link";
// const Banner = () => {
//   return (
//     <section>
//       <div className="  w-full md:h-[1000px] h-[800px] relative border-none">
//         <img src={Demo} alt="Banner" className="w-full h-full object-cover" />

//         <NavHashLink to={"#custom_form"} className="absolute top-[65%] rounded-[4px] left-[50%] translate-x-[-50%] translate-y-[-50%] px-6 py-2 bg-white border-[1px] border-[#CF4978] text-[#FF69B4] text-base font-[800] uppercase">
//         Sign Up
//         </NavHashLink>
//       </div>
//     </section>
//   );
// };

// export default Banner;
import React from "react";
import Demo from "@/assets/demo.mp4";
import { NavHashLink } from "react-router-hash-link";
import pole from "@/assets/pole.png";

const Banner = () => {
  return (
    <section>
      <div className="w-full mx-auto h-[1400px] relative overflow-hidden -mt-60">

        {/* Background Video */}
        <video
          className="absolute top-0 left-0 w-full h-full object-cover z-[-1]"
          src={Demo}
          autoPlay
          loop
          muted
          playsInline
        />
           
          <div
          to="#custom_form"
          className="absolute top-[50%] left-[50%] max-w-[450px] translate-x-[-50%] translate-y-[-50%] "
        >
         <img src={pole} alt="Pole" className=" w-full " />
        </div>
        {/* Button */}
        <NavHashLink
          to="#custom_form"
          className="absolute xxs:top-[60%] top-[54%] left-[50%] translate-x-[-50%] translate-y-[-50%] px-6 py-2 bg-white border border-[#CF4978] text-[#FF69B4] text-base font-extrabold uppercase rounded"
        >
          Sign Up
        </NavHashLink>
       
      </div>
        <div className=" h-16 left-0 w-full bg-gradientBg">

           </div>
    </section>
  );
};

export default Banner;
