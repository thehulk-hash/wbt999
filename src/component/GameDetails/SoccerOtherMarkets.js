import React, { useContext, useEffect, useRef, useState } from "react";
import { PlaceBetUseContext } from "../../Context/placeBetContext";

const SoccerOtherMarkets = ({ otherMarketsOdds, myCurrentBets }) => {
  const { placeBet, setPlaceBet, betData, setBetData } =
    useContext(PlaceBetUseContext);
  const [highlightedCells, setHighlightedCells] = useState([]);
  const previousDataRef = useRef();

  useEffect(() => {
    let timeout;
    if (otherMarketsOdds?.oddDatas) {
      const newHighlightedCells = otherMarketsOdds.oddDatas?.map(
        (data, index) => {
          const previousData = previousDataRef.current?.[index];
          if (!previousData) return {};

          return {
            b1: previousData.b1 !== data.b1,
            b2: previousData.b2 !== data.b2,
            b3: previousData.b3 !== data.b3,
            l1: previousData.l1 !== data.l1,
            l2: previousData.l2 !== data.l2,
            l3: previousData.l3 !== data.l3,
          };
        }
      );

      setHighlightedCells(newHighlightedCells);

      // Update the ref with the new complete dataset
      previousDataRef.current = otherMarketsOdds?.oddDatas?.slice(); // Clone to avoid mutation

      // Optionally clear the highlight after a delay (adjust as needed)
      timeout = setTimeout(() => {
        setHighlightedCells(
          otherMarketsOdds?.oddDatas?.map(() => ({
            b1: false,
            b2: false,
            b3: false,
            l1: false,
            l2: false,
            l3: false,
          }))
        );
      }, 1000);
    } else {
      // Clear highlighted cells if no data or incomplete data
      setHighlightedCells([]);
      previousDataRef.current = [];
    }

    return () => clearTimeout(timeout);
  }, [otherMarketsOdds?.oddDatas]);

  return (
    <div className="w-full relative">
      <div className="bg-primaryBackground py-1 md:py-2 px-2 text-sm font-semibold md:mt-1 text-white flex justify-between">
        {otherMarketsOdds?.market}
        <i className="m-auto mr-2 fa-solid fa-circle-info cursor-pointer"></i>
      </div>
      <div>
        <div className="bg-gray-200 w-full">
          <table className="w-full">
            <thead>
              <tr className="">
                <td className="text-xs font-bold text-primaryBackground90 pl-2 md:w-14">
                  Max: 1L
                </td>
                <td></td>
                <td>
                  <div className="w-12 md:w-14"></div>
                </td>
                <td>
                  <div className="w-12 md:w-14"></div>
                </td>
                <td>
                  <div className="text-center text-sm  py-1 md:py-2 bg-[#72BBEF] font-semibold w-12 md:w-14">
                    Back
                  </div>
                </td>
                <td>
                  <div className="text-center text-sm py-1 md:py-2 bg-[#FAA9BA] font-semibold w-12 md:w-14">
                    Lay
                  </div>
                </td>
                <td>
                  <div className="w-12 md:w-14"></div>
                </td>
                <td>
                  <div className="w-12 md:w-14"></div>
                </td>
              </tr>
            </thead>
            <tbody>
              {otherMarketsOdds?.oddDatas?.map((data, index) => (
                <tr
                  className="border-b border-t border-gray-400 relative"
                  key={index}
                >
                  <td className="font-bold pl-2 w-full text-sm md:text-sm">
                    <div className="flex justify-between mr-2">
                      <span>{data?.rname ?? "-"}</span>
                      {/* Profit/Loss ------------------>>>>>>>>>>> */}
                      <span className="text-red-600 font-bold">
                        {(() => {
                          const filteredBets =
                            myCurrentBets?.currentBets?.filter(
                              (doc) =>
                                doc.currentBet.oddType === "fancy" &&
                                doc.currentBet.sid === data?.sid
                            );
                          return filteredBets?.length
                            ? filteredBets.reduce(
                                (acc, doc) =>
                                  acc + Number(doc.currentBet.stake),
                                0
                              ) * -1
                            : null;
                        })()}
                      </span>
                      {/* <<<<<<<-------------   Profit/Loss */}
                    </div>
                  </td>
                  {[
                    "CLOSED",
                    "SUSPENDED",
                    "Starting Soon.",
                    "Ball Running",
                  ].includes(data?.status) ? (
                    <td className="absolute w-[-webkit-fill-available] opacity-95">
                      <div className="uppercase w-full bg-gray-700 text-[#ff0000] font-bold text-sm text-center p-3">
                        {data?.status}
                      </div>
                    </td>
                  ) : (
                    <td></td>
                  )}
                  <td
                    onClick={() => {
                      setPlaceBet(true),
                        setBetData({
                          betName: data?.rname,
                          boxColor: "bg-[#B2D6F0]",
                          matchOdd: data?.b3,
                          stake: 0,
                        });
                    }}
                    className={`cursor-pointer bg-[#B2D6F0] text-center ${
                      highlightedCells[index]?.b3 ? "bg-yellow-300" : ""
                    }`}
                  >
                    <span className="font-semibold text-sm md:text-base">
                      {data?.b3 ?? "-"}
                    </span>
                    <br />
                    <span className="text-xs text-gray-600">
                      {data?.bs3 ?? "-"}
                    </span>
                  </td>
                  <td
                    onClick={() => {
                      setPlaceBet(true),
                        setBetData({
                          betName: data?.rname,
                          boxColor: "bg-[#92C9F0]",
                          matchOdd: data?.b2,
                          stake: 0,
                        });
                    }}
                    className={`cursor-pointer bg-[#92C9F0] text-center ${
                      highlightedCells[index]?.b2 ? "bg-yellow-300" : ""
                    }`}
                  >
                    <span className="font-semibold text-sm md:text-base">
                      {data?.b2 ?? "-"}
                    </span>
                    <br />
                    <span className="text-xs text-gray-600">
                      {data?.bs2 ?? "-"}
                    </span>
                  </td>
                  <td
                    onClick={() => {
                      setPlaceBet(true),
                        setBetData({
                          betName: data?.rname,
                          boxColor: "bg-[#72BBEF]",
                          matchOdd: data?.b1,
                          stake: 0,
                        });
                    }}
                    className={`cursor-pointer bg-[#72BBEF] text-center ${
                      highlightedCells[index]?.b1 ? "bg-yellow-300" : ""
                    }`}
                  >
                    <span className="font-semibold text-sm md:text-base">
                      {data?.b1 ?? "-"}
                    </span>
                    <br />
                    <span className="text-xs text-gray-600">
                      {data?.bs1 ?? "-"}
                    </span>
                  </td>
                  <td
                    onClick={() => {
                      setPlaceBet(true),
                        setBetData({
                          betName: data?.rname,
                          boxColor: "bg-[#FAA9BA]",
                          matchOdd: data?.l1,
                          stake: 0,
                        });
                    }}
                    className={`cursor-pointer bg-[#FAA9BA] text-center ${
                      highlightedCells[index]?.l1 ? "bg-yellow-300" : ""
                    }`}
                  >
                    <span className="font-semibold text-sm md:text-base">
                      {data?.l1 ?? "-"}
                    </span>
                    <br />
                    <span className="text-xs text-gray-600">
                      {data?.ls1 ?? "-"}
                    </span>
                  </td>
                  <td
                    onClick={() => {
                      setPlaceBet(true),
                        setBetData({
                          betName: data?.rname,
                          boxColor: "bg-[#F8BCC8]",
                          matchOdd: data?.l2,
                          stake: 0,
                        });
                    }}
                    className={`cursor-pointer bg-[#F8BCC8] text-center ${
                      highlightedCells[index]?.l2 ? "bg-yellow-300" : ""
                    }`}
                  >
                    <span className="font-semibold text-sm md:text-base">
                      {data?.l2 ?? "-"}
                    </span>
                    <br />
                    <span className="text-xs text-gray-600">
                      {data?.ls2 ?? "-"}
                    </span>
                  </td>
                  <td
                    onClick={() => {
                      setPlaceBet(true),
                        setBetData({
                          betName: data?.rname,
                          boxColor: "bg-[#F6CDD6]",
                          matchOdd: data?.l3,
                          stake: 0,
                        });
                    }}
                    className={`cursor-pointer bg-[#F6CDD6] text-center ${
                      highlightedCells[index]?.l3 ? "bg-yellow-300" : ""
                    }`}
                  >
                    <span className="font-semibold text-sm md:text-base">
                      {data?.l3 ?? "-"}
                    </span>
                    <br />
                    <span className="text-xs text-gray-600">
                      {data?.ls3 ?? "-"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default SoccerOtherMarkets;
