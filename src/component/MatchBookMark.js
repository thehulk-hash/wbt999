import React, { useContext, useEffect, useRef } from "react";
import { PlaceBetUseContext } from "../Context/placeBetContext";

const MatchBookMark = ({
  matchOdds,
  mid,
  type,
  fancy,
  myCurrentCasinoBets,
}) => {
  const {
    placeBet,
    setPlaceBet,
    betData,
    setBetData,
    latestBetData,
    setLatestBetData,
  } = useContext(PlaceBetUseContext);

  const latestBetDataRef = useRef(betData); // Track the latest bet data with a ref

  useEffect(() => {
    if (latestBetData && matchOdds) {
      const currentOdds = matchOdds.find(
        (data) => data.sid || data.sectionId === latestBetData.sid
      );

      // Check if matchOdd has changed and prevent unnecessary updates
      if (
        currentOdds &&
        currentOdds.matchOdd !== latestBetDataRef.current.matchOdd &&
        betData.oddType === "casino_odds"
      ) {
        // Only update if matchOdd has changed
        setLatestBetData((prev) => ({
          ...prev,
          matchOdd: currentOdds?.[latestBetData?.matchOddVariant],
        }));
      }
    }
  }, [matchOdds]); // Add the necessary dependencies

  return (
    <div
      className={`w-full relative grid ${
        type == "cricketV3" ? "md:grid-cols-2 md:gap-2" : null
      } grid-cols-1 `}
    >
      <div className="col-span-1">
        <div className="bg-primaryBackground  py-1 md:py-2 px-4 font-semibold md:mt-1 text-white">
          Bookmaker Market
        </div>
        <div>
          <div className="flex gap-0 flex-col md:flex-row md:gap-4 bg-gray-200">
            <table className="w-full">
              <thead>
                <tr>
                  <td className="text-xs font-bold text-primaryBackground90 pl-2 md:w-16">
                    {" "}
                    Min:100.0 Max: 1L
                  </td>
                  <td>
                    <div className="text-center text-sm  md:text-base py-2 bg-[#72BBEF] font-semibold w-16">
                      Back
                    </div>
                  </td>
                  <td>
                    <div className="text-center text-sm  md:text-base py-2 bg-[#FAA9BA] font-semibold w-16">
                      Lay
                    </div>
                  </td>
                </tr>
              </thead>
              <tbody>
                {matchOdds ? (
                  <>
                    {matchOdds
                      ?.map((data, index) => (
                        <tr
                          className="border-b border-t border-gray-400 relative"
                          key={index}
                        >
                          <td className="font-bold pl-2 w-full text-sm  md:text-sm">
                            <div className="flex justify-between">
                              <div>{data?.nat ?? "-"}</div>
                              <div className="px-2">
                                <span className="text-red-600 flex justify-center items-center font-bold">
                                  {(() => {
                                    const filteredBets =
                                      myCurrentCasinoBets?.currentCasinoBets?.filter(
                                        (doc) =>
                                          doc.currentBet.oddType ===
                                            "casino_odds" &&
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
                              </div>
                            </div>
                          </td>
                          <td colSpan="3" className="relative p-0">
                            {["SUSPENDED"].includes(data?.status) ? (
                              <div className="absolute uppercase inset-0 bg-gray-700 text-[#ff0000] font-bold text-center opacity-95 flex items-center justify-center z-10 h-full text-sm">
                                {data?.status}
                              </div>
                            ) : null}
                            <div className="flex">
                              <div
                                onClick={(e) => {
                                  setPlaceBet(true);
                                  const newBetData = {
                                    betName: data?.nat,
                                    boxColor: "bg-[#B2D6F0]",
                                    matchOddVariant: "b1",
                                    matchOdd: data?.b1,
                                    stake: 0,
                                    mid: mid,
                                    sid: data?.sid,
                                    oddType: "casino_odds",
                                    oddCategory: "Back",
                                  };
                                  setBetData(newBetData);
                                  setLatestBetData(newBetData);
                                }}
                                className="text-center bg-[#72BBEF] border w-full cursor-pointer"
                              >
                                <span className="font-bold text-sm md:text-base">
                                  {data?.b1}
                                </span>
                                <br />
                                <span className="text-xs md:text-xs text-gray-600">
                                  {data?.bs1}
                                </span>
                              </div>
                              <div
                                onClick={(e) => {
                                  if (Number(data.l1) > 0) {
                                    setPlaceBet(true);
                                    const newBetData = {
                                      betName: data?.nat,
                                      boxColor: "bg-[#FAA9BA]",
                                      matchOddVariant: "l1",
                                      matchOdd: data?.l1,
                                      stake: 0,
                                      mid: mid,
                                      sid: data?.sid,
                                      oddType: "casino_odds",
                                      oddCategory: "Lay",
                                    };
                                    setBetData(newBetData);
                                    setLatestBetData(newBetData);
                                  }
                                }}
                                className="text-center bg-[#FAA9BA] border w-full cursor-pointer"
                              >
                                <span className="font-bold text-sm md:text-base">
                                  {data?.l1}
                                </span>
                                <br />
                                <span className="text-xs md:text-xs text-gray-600">
                                  {data?.ls1}
                                </span>
                              </div>
                            </div>
                          </td>
                        </tr>
                      ))
                      .reverse()}
                  </>
                ) : (
                  <>
                    {["Aus", "Ind"]
                      ?.map((data, index) => (
                        <tr
                          className="border-b border-t border-gray-400 relative"
                          key={index}
                        >
                          <td className="font-bold pl-2 w-full text-sm  md:text-sm">
                            <div className="flex justify-between">
                              <div>{data ?? "-"}</div>
                              <div className="px-2">
                                <span className="text-red-600 flex justify-center items-center font-bold">
                                  {(() => {
                                    const filteredBets =
                                      myCurrentCasinoBets?.currentCasinoBets?.filter(
                                        (doc) =>
                                          doc.currentBet.oddType ===
                                            "casino_odds" &&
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
                              </div>
                            </div>
                          </td>
                          <td colSpan="3" className="relative p-0">
                            <div className="absolute uppercase inset-0 bg-gray-700 text-[#ff0000] font-bold text-center opacity-95 flex items-center justify-center z-10 h-full text-sm">
                              {"SUSPENDED"}
                            </div>

                            <div className="flex">
                              <div className="text-center bg-[#72BBEF] border w-full cursor-pointer">
                                <span className="font-bold text-sm md:text-base">
                                  {0}
                                </span>
                                <br />
                                <span className="text-xs md:text-xs text-gray-600">
                                  {0}
                                </span>
                              </div>
                              <div className="text-center bg-[#FAA9BA] border w-full cursor-pointer">
                                <span className="font-bold text-sm md:text-base">
                                  {0}
                                </span>
                                <br />
                                <span className="text-xs md:text-xs text-gray-600">
                                  {0}
                                </span>
                              </div>
                            </div>
                          </td>
                        </tr>
                      ))
                      .reverse()}
                  </>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {type == "cricketV3" && (
        <>
          {fancy ? (
            <>
              {" "}
              <div className="col-span-1">
                <div className="bg-primaryBackground  py-1 md:py-2 px-4 font-semibold md:mt-1 text-white">
                  Fancy
                </div>
                <div>
                  <div className="flex gap-0 flex-col md:flex-row md:gap-4 bg-gray-200">
                    <table className="w-full">
                      <thead>
                        <tr>
                          <td className="text-xs font-bold text-primaryBackground90 pl-2 md:w-16">
                            {" "}
                            Min:100.0 Max: 1L
                          </td>
                          <td>
                            <div className="text-center text-sm  md:text-base py-2 bg-[#72BBEF] font-semibold w-16">
                              Yes
                            </div>
                          </td>
                          <td>
                            <div className="text-center text-sm  md:text-base py-2 bg-[#FAA9BA] font-semibold w-16">
                              No
                            </div>
                          </td>
                        </tr>
                      </thead>

                      {fancy ? (
                        <>
                          <tbody>
                            {/* {matchOdds
                    ?.map((data, index) => ( */}
                            <tr
                              className="border-b border-t border-gray-400 relative"
                              // key={index}
                            >
                              <td className="font-bold pl-2 w-full text-sm  md:text-sm">
                                <div className="flex justify-between">
                                  <div>{fancy?.nat ?? "AUS OVER 4"}</div>
                                  <div className="px-2">
                                    <span className="text-red-600 flex justify-center items-center font-bold">
                                      {(() => {
                                        const filteredBets =
                                          myCurrentCasinoBets?.currentCasinoBets?.filter(
                                            (doc) =>
                                              doc.currentBet.oddType ===
                                                "casino_odds" &&
                                              doc.currentBet.sid === fancy?.sid
                                          );
                                        return filteredBets?.length
                                          ? filteredBets.reduce(
                                              (acc, doc) =>
                                                acc +
                                                Number(doc.currentBet.stake),
                                              0
                                            ) * -1
                                          : null;
                                      })()}
                                    </span>
                                  </div>
                                </div>
                              </td>
                              <td colSpan="3" className="relative p-0">
                                {["SUSPENDED"].includes(
                                  fancy?.status || "SUSPENDED"
                                ) && (
                                  <div className="absolute uppercase inset-0 bg-gray-700 text-[#ff0000] font-bold text-center opacity-95 flex items-center justify-center z-10 h-full text-sm">
                                    {fancy?.status}
                                  </div>
                                )}
                                <div className="flex">
                                  <div
                                    onClick={(e) => {
                                      setPlaceBet(true);
                                      const newBetData = {
                                        betName: fancy?.nat,
                                        boxColor: "bg-[#B2D6F0]",
                                        matchOddVariant: "b1",
                                        matchOdd: fancy?.b1,
                                        stake: 0,
                                        mid: mid,
                                        sid: fancy?.sid,
                                        oddType: "casino_odds",
                                        oddCategory: "Yes",
                                      };
                                      setBetData(newBetData);
                                      setLatestBetData(newBetData);
                                    }}
                                    className="text-center bg-[#72BBEF] border w-full cursor-pointer"
                                  >
                                    <span className="font-bold text-sm md:text-base">
                                      {fancy?.b1}
                                    </span>
                                    <br />
                                    <span className="text-xs md:text-xs text-gray-600">
                                      {fancy?.bs1}
                                    </span>
                                  </div>
                                  <div
                                    onClick={(e) => {
                                      setPlaceBet(true);
                                      const newBetData = {
                                        betName: fancy?.nat,
                                        boxColor: "bg-[#FAA9BA]",
                                        matchOddVariant: "l1",
                                        matchOdd: fancy?.l1,
                                        stake: 0,
                                        mid: mid,
                                        sid: fancy?.sid,
                                        oddType: "casino_odds",
                                        oddCategory: "No",
                                      };
                                      setBetData(newBetData);
                                      setLatestBetData(newBetData);
                                    }}
                                    className="text-center bg-[#FAA9BA] border w-full cursor-pointer"
                                  >
                                    <span className="font-bold text-sm md:text-base">
                                      {fancy?.l1}
                                    </span>
                                    <br />
                                    <span className="text-xs md:text-xs text-gray-600">
                                      {fancy?.ls1}
                                    </span>
                                  </div>
                                </div>
                              </td>
                            </tr>
                          </tbody>
                        </>
                      ) : (
                        <tbody>
                          {/* {matchOdds
                ?.map((data, index) => ( */}
                          <tr
                            className="border-b border-t border-gray-400 relative"
                            // key={index}
                          >
                            <td className="font-bold pl-2 w-full text-sm  md:text-sm">
                              <div className="flex justify-between">
                                <div>{fancy?.nat ?? "-"}</div>
                                <div className="px-2">
                                  <span className="text-red-600 flex justify-center items-center font-bold">
                                    {(() => {
                                      const filteredBets =
                                        myCurrentCasinoBets?.currentCasinoBets?.filter(
                                          (doc) =>
                                            doc.currentBet.oddType ===
                                              "casino_odds" &&
                                            doc.currentBet.sid === fancy?.sid
                                        );
                                      return filteredBets?.length
                                        ? filteredBets.reduce(
                                            (acc, doc) =>
                                              acc +
                                              Number(doc.currentBet.stake),
                                            0
                                          ) * -1
                                        : null;
                                    })()}
                                  </span>
                                </div>
                              </div>
                            </td>
                            <td colSpan="3" className="relative p-0">
                              {["SUSPENDED"].includes(
                                fancy?.status || "SUSPENDED"
                              ) && (
                                <div className="absolute uppercase inset-0 bg-gray-700 text-[#ff0000] font-bold text-center opacity-95 flex items-center justify-center z-10 h-full text-sm">
                                  {fancy?.status}
                                </div>
                              )}
                              <div className="flex">
                                <div
                                  onClick={(e) => {
                                    setPlaceBet(true);
                                    const newBetData = {
                                      betName: fancy?.nat,
                                      boxColor: "bg-[#B2D6F0]",
                                      matchOddVariant: "b1",
                                      matchOdd: fancy?.b1,
                                      stake: 0,
                                      mid: mid,
                                      sid: fancy?.sid,
                                      oddType: "casino_odds",
                                      oddCategory: "Yes",
                                    };
                                    setBetData(newBetData);
                                    setLatestBetData(newBetData);
                                  }}
                                  className="text-center bg-[#72BBEF] border w-full cursor-pointer"
                                >
                                  <span className="font-bold text-sm md:text-base">
                                    {fancy?.b1}
                                  </span>
                                  <br />
                                  <span className="text-xs md:text-xs text-gray-600">
                                    {fancy?.bs1}
                                  </span>
                                </div>
                                <div
                                  onClick={(e) => {
                                    setPlaceBet(true);
                                    const newBetData = {
                                      betName: fancy?.nat,
                                      boxColor: "bg-[#FAA9BA]",
                                      matchOddVariant: "l1",
                                      matchOdd: fancy?.l1,
                                      stake: 0,
                                      mid: mid,
                                      sid: fancy?.sid,
                                      oddType: "casino_odds",
                                      oddCategory: "No",
                                    };
                                    setBetData(newBetData);
                                    setLatestBetData(newBetData);
                                  }}
                                  className="text-center bg-[#FAA9BA] border w-full cursor-pointer"
                                >
                                  <span className="font-bold text-sm md:text-base">
                                    {fancy?.l1}
                                  </span>
                                  <br />
                                  <span className="text-xs md:text-xs text-gray-600">
                                    {fancy?.ls1}
                                  </span>
                                </div>
                              </div>
                            </td>
                          </tr>
                          {/* )) */}
                          {/* .reverse()} */}
                        </tbody>
                      )}
                    </table>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="col-span-1">
                <div className="bg-primaryBackground  py-1 md:py-2 px-4 font-semibold md:mt-1 text-white">
                  Fancy
                </div>
                <div>
                  <div className="flex gap-0 flex-col md:flex-row md:gap-4 bg-gray-200">
                    <table className="w-full">
                      <thead>
                        <tr>
                          <td className="text-xs font-bold text-primaryBackground90 pl-2 md:w-16">
                            {" "}
                            Min:100.0 Max: 1L
                          </td>
                          <td>
                            <div className="text-center text-sm  md:text-base py-2 bg-[#72BBEF] font-semibold w-16">
                              Yes
                            </div>
                          </td>
                          <td>
                            <div className="text-center text-sm  md:text-base py-2 bg-[#FAA9BA] font-semibold w-16">
                              No
                            </div>
                          </td>
                        </tr>
                      </thead>

                      {fancy ? (
                        <>
                          <tbody>
                            {/* {matchOdds
                    ?.map((data, index) => ( */}
                            <tr
                              className="border-b border-t border-gray-400 relative"
                              // key={index}
                            >
                              <td className="font-bold pl-2 w-full text-sm  md:text-sm">
                                <div className="flex justify-between">
                                  <div>{fancy?.nat ?? "-"}</div>
                                  <div className="px-2">
                                    <span className="text-red-600 flex justify-center items-center font-bold">
                                      {(() => {
                                        const filteredBets =
                                          myCurrentCasinoBets?.currentCasinoBets?.filter(
                                            (doc) =>
                                              doc.currentBet.oddType ===
                                                "casino_odds" &&
                                              doc.currentBet.sid === fancy?.sid
                                          );
                                        return filteredBets?.length
                                          ? filteredBets.reduce(
                                              (acc, doc) =>
                                                acc +
                                                Number(doc.currentBet.stake),
                                              0
                                            ) * -1
                                          : null;
                                      })()}
                                    </span>
                                  </div>
                                </div>
                              </td>
                              <td colSpan="3" className="relative p-0">
                                {["SUSPENDED"].includes(fancy?.status) && (
                                  <div className="absolute uppercase inset-0 bg-gray-700 text-[#ff0000] font-bold text-center opacity-95 flex items-center justify-center z-10 h-full text-sm">
                                    {fancy?.status}
                                  </div>
                                )}
                                <div className="flex">
                                  <div
                                    onClick={(e) => {
                                      setPlaceBet(true);
                                      const newBetData = {
                                        betName: fancy?.nat,
                                        boxColor: "bg-[#B2D6F0]",
                                        matchOddVariant: "b1",
                                        matchOdd: fancy?.b1,
                                        stake: 0,
                                        mid: mid,
                                        sid: fancy?.sid,
                                        oddType: "casino_odds",
                                        oddCategory: "Yes",
                                      };
                                      setBetData(newBetData);
                                      setLatestBetData(newBetData);
                                    }}
                                    className="text-center bg-[#72BBEF] border w-full cursor-pointer"
                                  >
                                    <span className="font-bold text-sm md:text-base">
                                      {fancy?.b1}
                                    </span>
                                    <br />
                                    <span className="text-xs md:text-xs text-gray-600">
                                      {fancy?.bs1}
                                    </span>
                                  </div>
                                  <div
                                    onClick={(e) => {
                                      setPlaceBet(true);
                                      const newBetData = {
                                        betName: fancy?.nat,
                                        boxColor: "bg-[#FAA9BA]",
                                        matchOddVariant: "l1",
                                        matchOdd: fancy?.l1,
                                        stake: 0,
                                        mid: mid,
                                        sid: fancy?.sid,
                                        oddType: "casino_odds",
                                        oddCategory: "No",
                                      };
                                      setBetData(newBetData);
                                      setLatestBetData(newBetData);
                                    }}
                                    className="text-center bg-[#FAA9BA] border w-full cursor-pointer"
                                  >
                                    <span className="font-bold text-sm md:text-base">
                                      {fancy?.l1}
                                    </span>
                                    <br />
                                    <span className="text-xs md:text-xs text-gray-600">
                                      {fancy?.ls1}
                                    </span>
                                  </div>
                                </div>
                              </td>
                            </tr>
                            {/* )) */}
                            {/* .reverse()} */}
                          </tbody>
                        </>
                      ) : (
                        <tbody>
                          {/* {matchOdds
                ?.map((data, index) => ( */}
                          <tr
                            className="border-b border-t border-gray-400 relative"
                            // key={index}
                          >
                            <td className="font-bold pl-2 w-full text-sm  md:text-sm">
                              <div className="flex justify-between">
                                <div>{"Ind Over 3" ?? "-"}</div>
                              </div>
                            </td>
                            <td colSpan="3" className="relative p-0">
                              <div className="absolute uppercase inset-0 bg-gray-700 text-[#ff0000] font-bold text-center opacity-95 flex items-center justify-center z-10 h-full text-sm">
                                {"SUSPENDED"}
                              </div>
                              <div className="flex">
                                <div className="text-center bg-[#72BBEF] border w-full cursor-pointer">
                                  <span className="font-bold text-sm md:text-base">
                                    {0}
                                  </span>
                                  <br />
                                  <span className="text-xs md:text-xs text-gray-600">
                                    {0}
                                  </span>
                                </div>
                                <div className="text-center bg-[#FAA9BA] border w-full cursor-pointer">
                                  <span className="font-bold text-sm md:text-base">
                                    {0}
                                  </span>
                                  <br />
                                  <span className="text-xs md:text-xs text-gray-600">
                                    {0}
                                  </span>
                                </div>
                              </div>
                            </td>
                          </tr>
                          {/* )) */}
                          {/* .reverse()} */}
                        </tbody>
                      )}
                    </table>
                  </div>
                </div>
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
};

export default MatchBookMark;
