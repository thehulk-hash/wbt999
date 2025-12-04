import React, { useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { PlaceBetUseContext } from "../../Context/placeBetContext";
import useWhiteListData from "../../hook/useWhiteListData";

const MatchOdds = ({ matchOdds, myCurrentBets, gameName, mid,marketName }) => {
  console.log({mid})
  const {
    placeBet,
    setPlaceBet,
    betData,
    setBetData,
    latestBetData,
    setLatestBetData,
  } = useContext(PlaceBetUseContext);
  const [highlightedCells, setHighlightedCells] = useState([]);
  const previousDataRef = useRef(null);
  const latestBetDataRef = useRef(betData); // Track the latest bet data with a ref

  // Memoize previous odds for comparison to avoid recalculating each time
  const previousOddData = useMemo(() => {
    return previousDataRef.current;
  }, [matchOdds]);

  // Memoize the function to compare the current and previous odds data
  const compareOdds = useMemo(() => {
    return (data, index) => {
      const previousData = previousOddData?.[index];
      if (!previousData) return {};

      return {
        b1: previousData.b1 !== data.b1,
        b2: previousData.b2 !== data.b2,
        b3: previousData.b3 !== data.b3,
        l1: previousData.l1 !== data.l1,
        l2: previousData.l2 !== data.l2,
        l3: previousData.l3 !== data.l3,
      };
    };
  }, [previousOddData]);

  // Memoized calculation of the highlighted cells
  const calculateHighlightedCells = useMemo(() => {
    return matchOdds && matchOdds?.oddDatas
      ? matchOdds.oddDatas.map((data, index) => compareOdds(data, index))
      : [];
  }, [matchOdds, compareOdds]);


  const updateLatestBetData = useCallback(() => {
    if (latestBetData && matchOdds?.oddDatas) {
      const currentOdds = matchOdds.oddDatas.find(
        (data) => data.sid === latestBetData.sid
      );

      if (
        (!currentOdds || currentOdds.matchOdd !== latestBetDataRef.current.matchOdd) &&
        betData.oddType === "match_odds"
      ) {
        // Only update if matchOdd has changed
        setLatestBetData((prev) => ({
          ...prev,
          matchOdd: currentOdds?.[latestBetData?.matchOddVariant],
        }));
      }
    }
  }, [matchOdds, latestBetData, betData, setLatestBetData]);

  // UseEffect for updating bet data when matchOdds change
  useEffect(() => {
    updateLatestBetData();
  }, [matchOdds, updateLatestBetData])

  useEffect(() => {
    if (matchOdds?.oddDatas) {
      const newHighlightedCells = calculateHighlightedCells;
      setHighlightedCells(newHighlightedCells);

      // Update the ref with the new complete dataset
      previousDataRef.current = matchOdds.oddDatas.slice(); // Clone to avoid mutation
    } else {
      setHighlightedCells([]);
      previousDataRef.current = [];
    }
  }, [matchOdds, calculateHighlightedCells]);



  // website settings
  const { baseUrl, whiteListData, isLoading, error } = useWhiteListData();

  return (
    <div className="w-full relative">
      <div className="bg-primaryBackground py-1 md:py-2 px-2 text-sm font-semibold md:mt-1 text-white flex justify-between">
        {marketName}
      </div>
      <div>
        <div className="bg-gray-200 w-full">
          <table className="w-full">
            <thead>
              <tr>
                <td className="text-xs font-bold text-primaryBackground90 pl-2 md:w-72 whitespace-nowrap">
                  Min:100.0 Max: 1L
                </td>
                <td>
                  <div className="w-10 md:w-16"></div>
                </td>
                <td>
                  <div className="w-10 md:w-16"></div>
                </td>
                <td className="flex justify-end">
                  <div className="text-center text-sm md:text-base py-1 bg-[#72BBEF] font-semibold w-12 md:w-16">
                    {whiteListData?.whiteListData?.sportsSettings?.oddsName
                      ?.matchOdd?.[0] ?? "Back"}
                  </div>
                </td>
                <td>
                  <div className="text-center text-sm md:text-base py-1 bg-[#FAA9BA] font-semibold w-12 md:w-16">
                    {whiteListData?.whiteListData?.sportsSettings?.oddsName
                      ?.matchOdd?.[1] ?? "Lay"}
                  </div>
                </td>
                <td>
                  <div className="w-10 md:w-16"></div>
                </td>
                <td>
                  <div className="w-10 md:w-16"></div>
                </td>
              </tr>
            </thead>
            <tbody>
              {matchOdds?.oddDatas?.map((data, index) => (
                <>
                  <tr
                    className="border-b border-t border-gray-400 relative"
                    key={index}
                  >
                    <td className="font-bold pl-2 max-w-[80px] md:max-w-full text-sm md:text-sm">
                      <div className="flex flex-col">
                        <span className="truncate whitespace-nowrap">
                          {data?.rname !== ""
                            ? data?.rname
                            : gameName?.split(/ v | - /)[index]}
                        </span>
                        {/* Profit/Loss ------------------>>>>>>>>>>> */}
                        {
                          <div
                            className={
                              placeBet && betData.stake > 0
                                ? betData?.oddType === "match_odds"
                                  ? betData?.betName === data?.rname
                                    ? betData?.oddCategory === "Back"
                                      ? "text-green-600 me-2"
                                      : "text-red-600 me-2"
                                    : betData?.oddCategory === "Back"
                                      ? "text-red-600 me-2"
                                      : "text-green-600 me-2"
                                  : "text-black me-2"
                                : (() => {
                                  const totalValue =
                                    myCurrentBets?.currentBets
                                      ?.filter(
                                        (doc) =>
                                          doc.currentBet.oddType ==
                                          "match_odds" &&
                                          doc.exposure.isPreviousExposure ==
                                          false
                                      )
                                      ?.sort(
                                        (a, b) =>
                                          new Date(b.createdAt) -
                                          new Date(a.createdAt)
                                      )?.[0];
                                  return Number(
                                    totalValue?.currentBet?.otherInfo?.[
                                    data.rname
                                    ]
                                  ) >= 0
                                    ? "text-green-600"
                                    : "text-red-600";
                                })()
                            }
                          >
                            {placeBet && betData.stake > 0
                              ? betData?.oddType === "match_odds"
                                ? betData?.betName === data?.rname
                                  ? betData?.oddCategory === "Back"
                                    ? betData?.profit !== undefined &&
                                      !isNaN(betData?.profit)
                                      ? `+ ${Number(betData?.profit).toFixed(
                                        0
                                      )}`
                                      : null
                                    : betData?.loss !== undefined &&
                                      !isNaN(betData?.loss)
                                      ? `- ${Number(betData?.loss).toFixed(0)}`
                                      : null
                                  : betData?.oddCategory === "Back"
                                    ? betData?.loss !== undefined &&
                                      !isNaN(betData?.loss)
                                      ? `- ${Number(betData?.loss).toFixed(0)}`
                                      : null
                                    : betData?.profit !== undefined &&
                                      !isNaN(betData?.profit)
                                      ? `+ ${Number(betData?.profit).toFixed(0)}`
                                      : null
                                : null
                              : (() => {
                                const totalValue = myCurrentBets?.currentBets
                                  ?.filter(
                                    (doc) =>
                                      doc.currentBet.oddType ==
                                      "match_odds" &&
                                      doc.exposure.isPreviousExposure == false
                                  )
                                  ?.sort(
                                    (a, b) =>
                                      new Date(b.createdAt) -
                                      new Date(a.createdAt)
                                  )?.[0];
                                return totalValue?.currentBet?.otherInfo?.[
                                  data.rname
                                ]?.toFixed(0);
                              })()}
                          </div>
                        }
                        {/* <<<<<<<-------------   Profit/Loss */}
                      </div>
                    </td>

                    <td colSpan="6" className="relative p-0">
                      {[
                        "CLOSED",
                        "SUSPENDED",
                        "Starting Soon.",
                        "Ball Running",
                        "LOSER",
                        "WINNER",
                        "THE DRAW",
                      ].includes(data?.status || matchOdds?.status) && (
                          <div className="absolute uppercase inset-0 bg-gray-700 text-[#ff0000] font-bold text-center opacity-95 flex items-center justify-center z-10 h-full text-sm">
                            {data?.status}
                          </div>
                        )}
                      <div className="flex">
                        {whiteListData?.whiteListData?.sportsSettings?.oddsName?.matchOddOptions?.[0]?.map(
                          (key, cellIndex) => (
                            <div
                              key={key}
                              className={`text-center bg-[#72BBEF] border w-full cursor-pointer ${highlightedCells[index]?.[key]
                                  ? "bg-yellow-300"
                                  : ""
                                }`}
                              onClick={() => {
                                if (Number(data[key]) > 0) {
                                  setPlaceBet(true);
                                  const newBetData = {
                                    betName: data?.rname,
                                    boxColor: "bg-[#72BBEF]",
                                    matchOddVariant: key,
                                    matchOdd: data[key],
                                    stake: 0,
                                    sid: data?.sid,
                                    mid: mid,
                                    oddType: "match_odds",
                                    oddCategory: "Back",
                                  };
                                  setBetData(newBetData);
                                  setLatestBetData(newBetData);
                                }
                              }}
                            >
                              <span className="font-bold text-sm md:text-base">
                                {data[key]}
                              </span>
                              <br />
                              <span className="text-xs md:text-xs text-gray-600 hidden md:block">
                                {data[`bs${cellIndex}`]}
                              </span>
                              <span className="text-xs md:text-xs text-gray-600 block md:hidden">
                                {(data[`bs${cellIndex + 1}`] / 1000)
                                  .toFixed(1)
                                  .replace(/\.0$/, "") + "k"}
                              </span>
                            </div>
                          )
                        )}
                        {whiteListData?.whiteListData?.sportsSettings?.oddsName?.matchOddOptions?.[1]?.map(
                          (key, cellIndex) => (
                            <div
                              key={key}
                              className={`text-center bg-[#FAA9BA] border w-full cursor-pointer ${highlightedCells[index]?.[key]
                                  ? "bg-yellow-300"
                                  : ""
                                }`}
                              onClick={() => {
                                if (Number(data[key]) > 0) {
                                  setPlaceBet(true);
                                  const newBetData = {
                                    betName: data?.rname,
                                    boxColor: "bg-[#FAA9BA]",
                                    matchOddVariant: key,
                                    matchOdd: data[key],
                                    stake: 0,
                                    sid: data?.sid,
                                    mid: mid,
                                    oddType: "match_odds",
                                    oddCategory: "Lay",
                                  };
                                  setBetData(newBetData);
                                  setLatestBetData(newBetData);
                                }
                              }}
                            >
                              <span className="font-bold text-sm md:text-base">
                                {data[key]}
                              </span>
                              <br />
                              <span className="text-xs md:text-xs text-gray-600 hidden md:block">
                                {data[`ls${cellIndex + 1}`]}
                              </span>
                              <span className="text-xs md:text-xs text-gray-600 block md:hidden">
                                {(data[`ls${cellIndex + 1}`] / 1000)
                                  .toFixed(1)
                                  .replace(/\.0$/, "") + "k"}
                              </span>
                            </div>
                          )
                        )}
                      </div>
                    </td>
                  </tr>
                  {data.remark != "" &&
                    data.remark != null &&
                    data.remark != undefined && (
                      <tr key={index}>
                        <td
                          colSpan="8"
                          className="p-0 text-sky-600 text-sm font-bold"
                        >
                          <marquee>{data?.remark}</marquee>
                        </td>
                      </tr>
                    )}
                </>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default MatchOdds;
