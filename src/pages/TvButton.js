
import React, { useState } from "react";
import VideoPopup from "../PopUps/VideoPopup";
import '../../src/index.css'
const TvButton = ({ eventId, sportId }) => {
  const [showTv, setShowTv] = useState(false);
  const toggleTv = () => setShowTv(!showTv);

  return (
    <>
      <div 
        className="dragOuter-toggler z-[88888]"
        onClick={toggleTv}       
        id="tvDiv"
         style={{
          zIndex:"88888",
          width: "50px",
          height: "50px",
          borderRadius: "50%",
          boxShadow: "0 0 16px #0000004d, 0 0 8px #0000004d",
          backgroundColor: "var(--primary)",
          position: "fixed",
          right: "50px",
          bottom: "50px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          cursor: "pointer",
        }}
            >
        <svg
        className=""
          version="1.0"
          xmlns="http://www.w3.org/2000/svg"
          width="25"
          height="25"
          viewBox="0 0 512.000000 512.000000"
          preserveAspectRatio="xMidYMid meet"
        >
          <g
            transform="translate(0.000000,512.000000) scale(0.100000,-0.100000)"
            fill="white"
            stroke="none"
          >
            <path d="M1535 5096 c-27 -13 -62 -36 -77 -52 -92 -98 -72 -269 40 -347 41 -28 57 -32 123 -35 l76 -4 234 -234 234 -234 -865 0 c-713 0 -877 -3 -933 -15 -182 -38 -330 -193 -358 -377 -6 -39 -8 -603 -7 -1513 3 -1311 5 -1454 20 -1495 53 -148 156 -249 303 -300 53 -18 84 -20 331 -20 l272 0 4 -197 c3 -218 6 -230 66 -259 46 -22 98 -11 134 28 26 28 28 36 28 109 l0 79 1400 0 1400 0 0 -79 c0 -73 2 -81 28 -109 36 -39 88 -50 134 -28 60 29 63 41 66 259 l4 197 272 0 c247 0 278 2 331 20 147 51 250 152 303 300 15 41 17 184 20 1495 1 910 -1 1474 -7 1513 -21 135 -117 270 -238 335 -105 56 -110 57 -1053 57 l-865 0 234 234 234 234 76 4 c66 3 82 7 123 35 112 78 132 249 40 347 -38 40 -118 76 -172 76 -52 0 -134 -35 -167 -71 -38 -42 -65 -115 -62 -170 l3 -50 -320 -320 -319 -319 -65 0 -65 0 -319 319 -320 320 3 50 c3 55 -24 128 -62 170 -33 36 -115 71 -167 71 -27 0 -66 -10 -95 -24z m3210 -1159 c51 -23 91 -61 118 -112 l22 -40 3 -1425 c2 -975 -1 -1441 -8 -1476 -15 -69 -59 -127 -122 -158 l-52 -26 -2146 0 -2146 0 -52 26 c-63 31 -107 89 -122 158 -7 35 -10 501 -8 1476 l3 1425 22 41 c37 69 91 107 178 127 11 3 976 4 2145 3 2024 -1 2127 -2 2165 -19z"></path>
          </g>
        </svg>
      </div>
      {/* --- Responsive Video Popup desktop  --- */}
      {showTv && (
        <div
          className={` hidden md:block
            fixed z-99 bg-white border border-gray-300 rounded-lg shadow-2xl overflow-hidden animate-slide-up
            w-full sm:w-[400px]
            ${window.innerWidth <= 768 ? "top-2 left-1/2 -translate-x-1/2" : "bottom-[0px] right-0"}
          `}
        >
          <button
            className="absolute top-1 right-2 text-gray-600 text-xl hover:text-black z-10"
            //  className="dragOuter-toggler"
            onClick={toggleTv}
          >
            ✖
          </button>

          <VideoPopup
            showHeadingTab={false}
            showStreaming={true}
            eventId={eventId}
            sportId={sportId}
          />
        </div>
      )}
      {/* --- Responsive Video Popup mobile  --- */}
      {showTv && (
        <div
          className={` md:hidden block
             z-50 bg-white border border-gray-300 rounded-lg shadow-2xl overflow-hidden animate-slide-up
            w-full sm:w-[400px]           
          `}
        >
          <button
            className="absolute top-1 right-2 text-gray-600 text-xl hover:text-black z-10"
            //  className="dragOuter-toggler"
           
            onClick={toggleTv}
          >
            ✖
          </button>

          <VideoPopup
            showHeadingTab={false}
            showStreaming={true}
            eventId={eventId}
            sportId={sportId}
          />
        </div>
      )}
    </>
  );
};
export default TvButton;




