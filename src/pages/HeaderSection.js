import React, { useEffect, useState } from "react";
import TopHeader from "../component/TopHeader";
import BottumHeader from "../component/BottumHeader";
import { useLocation } from "react-router-dom";

const HeaderSection = () => {
  const location = useLocation();

  const [showBottumHeader, setShowBottumHeader] = useState(true); //display

  useEffect(() => {
    // Conditionally update the showShareIcons state based on location or any other logic
    if (
      location.pathname === "/deposit" ||
      location.pathname === "/withdrawal"
    ) {
      setShowBottumHeader(false); // Update the value as needed
    } else {
      setShowBottumHeader(true); // Update the value as needed
    }
  }, [location.pathname, setShowBottumHeader]);

  return (
    <div className="min-w-[350px] md:w-full">
      <div className="">
        <TopHeader />
        <div
          className={`hidden ${showBottumHeader ? "md:block" : "md:hidden"}`}
        >
          {/* <Marquee /> */}
          <BottumHeader />
        </div>
        <div className="pt-[61px] md:pt-[20.5px]"> <Marquee /></div>
      </div>
    </div>
  );
};

const Marquee = () => {
  return (
    <div className="marquee-div ">
      <marquee>
        {/* <li id="marqmessage " > */}
          Welcome To Play2020
          {/* </li> */}
      </marquee>
    </div>
  );
};


export default HeaderSection;
