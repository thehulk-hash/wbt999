import React from "react";
import LatestEvent from "../component/LatestEvent";
import SportTab from "../component/SportTab";
import BottumHeader from "../component/BottumHeader";

const IntCasino = ({ showTabs }) => {
  return (
    <div className="overflow-hidden w-full">
      {/* mobile screens */}
      {showTabs != "Int. Casino" && (
        <div className="bg-primaryBackground90 pt-2 flex gap-2 w-full md:hidden overflow-x-scroll no-scrollbar">
          <LatestEvent />
        </div>
      )}

      {/* mobile screens */}
      <div className="bg-primaryBackground90 py-2 mt-[1px] px-0.5 w-full md:hidden overflow-x-scroll no-scrollbar shadow-[0_-4px_6px_10px_rgba(0,0,0,0.35)]">
        <BottumHeader />
      </div>

      {/* desktop screens */}
      {showTabs != "Int. Casino" && (
        <div className="hidden md:flex gap-1 mb-1  w-full">
          <LatestEvent />
        </div>
      )}

      <SportTab showTabs={showTabs} />
    </div>
  );
};

export default IntCasino;
