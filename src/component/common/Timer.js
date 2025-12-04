import FlipClockCountdown from "@leenguyen/react-flip-clock-countdown";
import React from "react";

const Timer = ({ time }) => {
  return (<>
  
  
    <div className="md:block hidden">
      <FlipClockCountdown
        to={time}
        labels={["", "", "", ""]}
        showLabels={false}
        digitBlockStyle={{
          height: "40px",
          fontSize: "36px",
          width: "30px",
          background: "linear-gradient(to right, var(--secondary-background), var(--primary-background))",
        }}
        showSeparators={false}
        renderMap={[false, false, false, true]}
        hideOnComplete={false}
      />
    </div>
    <div className="md:hidden block">
      <FlipClockCountdown
        to={time}
        labels={["", "", "", ""]}
        showLabels={false}
        digitBlockStyle={{
          height: "30px",
          fontSize: "26px",
          width: "20px",
          background: "linear-gradient(to right, var(--secondary-background), var(--primary-background))",
          fontWeight:"bold"
        }}
        showSeparators={false}
        renderMap={[false, false, false, true]}
        hideOnComplete={false}
      />
    </div>
  </>
  );
};

export default Timer;
