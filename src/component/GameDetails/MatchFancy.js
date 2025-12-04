import React, { useContext, useEffect, useRef, useState } from "react";
import { PlaceBetUseContext } from "../../Context/placeBetContext";
import ShowRunListPopup from "../ShowRunListPopup";

const MatchFancy = ({ fancyData, myCurrentBets }) => {
  const {
    placeBet,
    setPlaceBet,
    betData,
    setBetData,
    latestBetData,
    setLatestBetData,
  } = useContext(PlaceBetUseContext);
  const latestBetDataRef = useRef(betData); // Track the latest bet data with a ref

  const divideArrayInHalf = (arr) => {
    const AllNormal = arr;
    const middleIndex = Math.ceil(arr.length / 2);
    const firstHalf = arr.slice(0, middleIndex);
    const secondHalf = arr.slice(middleIndex);
    return { firstHalf, secondHalf, AllNormal };
  };

  const { firstHalf, secondHalf, AllNormal } = divideArrayInHalf(
    fancyData.filter((doc) => !doc.rname.includes("fancy1"))
  );

  useEffect(() => {
    // Compare lastBetData with the current fancyodds
    if (latestBetData && fancyData) {
      const currentOdds = fancyData?.find(
        (data) => data.sid === latestBetData.sid
      );
      // hey there

      if (
        (!currentOdds ||
          currentOdds.matchOdd !== latestBetDataRef.current.matchOdd) &&
        betData.oddType == "fancy"
      ) {
        // Only update if matchOdd has changed
        setLatestBetData((prev) => ({
          ...prev,
          matchOdd: currentOdds?.[latestBetData?.matchOddVariant],
        }));
      }
    }
  }, [fancyData]);

  const [showRunList, setShowRunList] = useState(false);

  const [betName, setBetName] = useState(false);

  const [allRuns, setAllRuns] = useState([]);

  // Filter Bet To Show Profit Loss On Expected Run List
  const filterAllRuns = (allBets) => {
    const newRuns = []; // Accumulate unique runs here

    // last same odd bets found
    allBets?.forEach((doc) => {
      const currentProfitLoss = (run) =>
        allBets.reduce((acc, bet) => {
          const isYesCategory =
            bet?.currentBet?.oddCategory.toLowerCase() === "yes";
          const matchOdd = Number(bet.currentBet.matchOdd);

          return (
            acc +
            (run < matchOdd
              ? isYesCategory
                ? -Number(bet.currentBet.loss)
                : Number(bet.currentBet.profit)
              : isYesCategory
              ? Number(bet.currentBet.profit)
              : -Number(bet.currentBet.loss))
          );
        }, 0);

      // Create runs based on the current bet
      const runs = [
        {
          run: Number(doc.currentBet.matchOdd) - 1,
          profitLoss: currentProfitLoss(Number(doc.currentBet.matchOdd) - 1),
        },
        {
          run: Number(doc.currentBet.matchOdd),
          profitLoss: currentProfitLoss(Number(doc.currentBet.matchOdd)),
        },
        {
          run: Number(doc.currentBet.matchOdd) + 1,
          profitLoss: currentProfitLoss(Number(doc.currentBet.matchOdd) + 1),
        },
      ];

      // Add unique runs to the newRuns array
      runs.forEach((run) => {
        // Find index of the existing run in allRuns
        const index = newRuns.findIndex((key) => key.run === run.run);

        if (index !== -1) {
          // If the run already exists, remove the old one and replace it with the new one
          newRuns.splice(index, 1, run); // This replaces the existing run at the found index
        } else {
          // If the run doesn't exist, just add it to the array
          newRuns.push(run);
        }
      });
    });

    // Sort newRuns array by 'run' in ascending order (low to high)
    newRuns.sort((a, b) => a.run - b.run);

    // Update the state with the unique runs
    setAllRuns(newRuns);
  };

  return (
    <div className="w-full">
      {firstHalf.length > 0 && (
        <>
          <div className="bg-primaryBackground py-1 px-2 font-semibold mt-1 text-white flex justify-between">
            Fancy1
          </div>
          <div>
            <div className="hidden md:block">
              {secondHalf?.length > 1 ? (
                <div className="w-full flex gap-4">
                  <table className="w-full bg-gray-200">
                    <thead>
                      <tr>
                        <td className="text-xs font-bold text-primaryBackground90 pl-2 w-14">
                          {" "}
                          Min:100.0 Max: 1L
                        </td>
                        <td></td>
                        <td>
                          <div className="text-center text-sm  md:text-base py-2 bg-[#72BBEF] font-semibold w-14">
                            Back
                          </div>
                        </td>
                        <td>
                          <div className="text-center text-sm  md:text-base py-2 bg-[#FAA9BA] font-semibold w-14">
                            Lay
                          </div>
                        </td>
                      </tr>
                    </thead>
                    <tbody>
                      {firstHalf?.map((data, index) => (
                        <>
                          <tr
                            className="border-b border-t border-gray-400 relative"
                            key={index}
                          >
                            <td className="font-normal pl-2 w-full text-sm  md:text-sm normal-case">
                              <div className="flex justify-between mr-2">
                                <span
                                  onClick={() => {
                                    return (
                                      setShowRunList(!showRunList),
                                      setBetName(data?.rname),
                                      filterAllRuns(
                                        myCurrentBets?.currentBets?.filter(
                                          (doc) =>
                                            doc.currentBet.oddType == "fancy" &&
                                            doc.currentBet.sid == data?.sid
                                        )
                                      )
                                    );
                                  }}
                                >
                                  {data?.rname ?? "-"}
                                </span>
                                {/* Profit/Loss ------------------>>>>>>>>>>> */}
                                <span className="text-red-600 font-bold">
                                  {(() => {
                                    const filteredBet =
                                      myCurrentBets?.currentBets
                                        ?.filter(
                                          (doc) =>
                                            doc.currentBet.oddType ===
                                              "fancy" &&
                                            doc.currentBet.sid === data?.sid &&
                                            doc.exposure.isPreviousExposure ==
                                              false
                                        )
                                        .sort(
                                          (a, b) =>
                                            new Date(b.createdAt) -
                                            new Date(a.createdAt)
                                        )?.[0];
                                    return filteredBet?.exposure?.exposure?.toFixed(
                                      0
                                    );
                                  })()}
                                </span>
                                {/* <<<<<<<-------------   Profit/Loss */}
                              </div>
                            </td>
                            <td colSpan="3" className="relative p-0">
                              {[
                                "CLOSED",
                                "SUSPENDED",
                                "Starting Soon.",
                                "Ball Running",
                              ].includes(data?.status) ? (
                                <div className="absolute uppercase inset-0 bg-gray-700 text-[#ff0000] font-bold text-center opacity-95 flex items-center justify-center z-10 h-full text-sm">
                                  {data?.status}
                                </div>
                              ) : null}
                              <div className="flex">
                                <div
                                  className="text-center bg-[#72BBEF] border w-full cursor-pointer"
                                  onClick={() => {
                                    if (Number(data?.b1) > 0) {
                                      setPlaceBet(true);
                                      const newBetData = {
                                        betName: data?.rname,
                                        boxColor: "bg-[#72BBEF]",
                                        matchOddVariant: "b1",
                                        matchOdd: data?.b1,
                                        betRate: data?.bs1,
                                        stake: 0,
                                        sid: data?.sid,
                                        oddType: "fancy",
                                        oddSubType: "normal",
                                        oddCategory: "Yes",
                                      };
                                      setBetData(newBetData);
                                      setLatestBetData(newBetData);
                                    }
                                  }}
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
                                  className="text-center bg-[#FAA9BA] border w-full cursor-pointer"
                                  onClick={() => {
                                    if (Number(data?.l1) > 0) {
                                      setPlaceBet(true);
                                      const newBetData = {
                                        betName: data?.rname,
                                        boxColor: "bg-[#FAA9BA]",
                                        matchOddVariant: "l1",
                                        matchOdd: data?.l1,
                                        betRate: data?.ls1,
                                        stake: 0,
                                        sid: data?.sid,
                                        oddType: "fancy",
                                        oddSubType: "normal",
                                        oddCategory: "No",
                                      };
                                      setBetData(newBetData);
                                      setLatestBetData(newBetData);
                                    }
                                  }}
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
                          {data.remark != "" &&
                            data.remark != null &&
                            data.remark != undefined && (
                              <tr>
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

                  <table className="w-full bg-gray-200">
                    <thead>
                      <tr>
                        <td className="text-xs font-bold text-primaryBackground90 pl-2 w-14">
                          {" "}
                          Min:100.0 Max: 1L
                        </td>
                        <td></td>
                        <td>
                          <div className="text-center text-sm  md:text-base py-2 bg-[#72BBEF] font-semibold w-14">
                            Back
                          </div>
                        </td>
                        <td>
                          <div className="text-center text-sm  md:text-base py-2 bg-[#FAA9BA] font-semibold w-14">
                            Lay
                          </div>
                        </td>
                      </tr>
                    </thead>
                    <tbody>
                      {secondHalf?.map((data, index) => (
                        <>
                          <tr
                            className="border-b border-t border-gray-400 relative"
                            key={index}
                          >
                            <td className="font-normal pl-2 w-full text-sm  md:text-sm normal-case">
                              <div className="flex justify-between mr-2">
                                <span
                                  onClick={() => {
                                    return (
                                      setShowRunList(!showRunList),
                                      setBetName(data?.rname),
                                      filterAllRuns(
                                        myCurrentBets?.currentBets?.filter(
                                          (doc) =>
                                            doc.currentBet.oddType == "fancy" &&
                                            doc.currentBet.sid == data?.sid
                                        )
                                      )
                                    );
                                  }}
                                >
                                  {data?.rname ?? "-"}
                                </span>
                                {/* Profit/Loss ------------------>>>>>>>>>>> */}
                                <span className="text-red-600 font-bold">
                                  {(() => {
                                    const filteredBet =
                                      myCurrentBets?.currentBets
                                        ?.filter(
                                          (doc) =>
                                            doc.currentBet.oddType ===
                                              "fancy" &&
                                            doc.currentBet.sid === data?.sid &&
                                            doc.exposure.isPreviousExposure ==
                                              false
                                        )
                                        .sort(
                                          (a, b) =>
                                            new Date(b.createdAt) -
                                            new Date(a.createdAt)
                                        )?.[0];
                                    return filteredBet?.exposure?.exposure?.toFixed(
                                      0
                                    );
                                  })()}
                                </span>
                                {/* <<<<<<<-------------   Profit/Loss */}
                              </div>
                            </td>

                            <td colSpan="3" className="relative p-0">
                              {[
                                "CLOSED",
                                "SUSPENDED",
                                "Starting Soon.",
                                "Ball Running",
                              ].includes(data?.status) ? (
                                <div className="absolute uppercase inset-0 bg-gray-700 text-[#ff0000] font-bold text-center opacity-95 flex items-center justify-center z-10 h-full text-sm">
                                  {data?.status}
                                </div>
                              ) : null}
                              <div className="flex">
                                <div
                                  className="text-center bg-[#72BBEF] border w-full cursor-pointer"
                                  onClick={() => {
                                    if (Number(data?.b1) > 0) {
                                      setPlaceBet(true);
                                      const newBetData = {
                                        betName: data?.rname,
                                        boxColor: "bg-[#72BBEF]",
                                        matchOddVariant: "b1",
                                        matchOdd: data?.b1,
                                        betRate: data?.bs1,
                                        stake: 0,
                                        sid: data?.sid,
                                        oddType: "fancy",
                                        oddSubType: "normal",
                                        oddCategory: "Yes",
                                      };
                                      setBetData(newBetData);
                                      setLatestBetData(newBetData);
                                    }
                                  }}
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
                                  className="text-center bg-[#FAA9BA] border w-full cursor-pointer"
                                  onClick={() => {
                                    if (Number(data?.l1) > 0) {
                                      setPlaceBet(true);
                                      const newBetData = {
                                        betName: data?.rname,
                                        boxColor: "bg-[#FAA9BA]",
                                        matchOddVariant: "l1",
                                        matchOdd: data?.l1,
                                        betRate: data?.ls1,
                                        stake: 0,
                                        sid: data?.sid,
                                        oddType: "fancy",
                                        oddSubType: "normal",
                                        oddCategory: "No",
                                      };
                                      setBetData(newBetData);
                                      setLatestBetData(newBetData);
                                    }
                                  }}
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
                          {data.remark != "" &&
                            data.remark != null &&
                            data.remark != undefined && (
                              <tr>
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
              ) : (
                <div className="w-full">
                  <table className="w-full bg-gray-200">
                    <thead>
                      <tr>
                        <td className="text-xs font-bold text-primaryBackground90 pl-2 w-14">
                          {" "}
                          Min:100.0 Max: 1L
                        </td>
                        <td></td>
                        <td>
                          <div className="text-center text-sm  md:text-base py-2 bg-[#72BBEF] font-semibold w-14">
                            Back
                          </div>
                        </td>
                        <td>
                          <div className="text-center text-sm  md:text-base py-2 bg-[#FAA9BA] font-semibold w-14">
                            Lay
                          </div>
                        </td>
                      </tr>
                    </thead>
                    <tbody>
                      {AllNormal?.map((data, index) => (
                        <>
                          <tr
                            className="border-b border-t border-gray-400 relative"
                            key={index}
                          >
                            <td className="font-normal pl-2 w-full text-sm md:text-sm normal-case">
                              <div className="flex justify-between mr-2">
                                <span
                                  onClick={() => {
                                    return (
                                      setShowRunList(!showRunList),
                                      setBetName(data?.rname),
                                      filterAllRuns(
                                        myCurrentBets?.currentBets?.filter(
                                          (doc) =>
                                            doc.currentBet.oddType == "fancy" &&
                                            doc.currentBet.sid == data?.sid
                                        )
                                      )
                                    );
                                  }}
                                >
                                  {data?.rname ?? "-"}
                                </span>

                                {/* Profit/Loss ------------------>>>>>>>>>>> */}
                                <span className="text-red-600 font-bold">
                                  {(() => {
                                    const filteredBet =
                                      myCurrentBets?.currentBets
                                        ?.filter(
                                          (doc) =>
                                            doc.currentBet.oddType ===
                                              "fancy" &&
                                            doc.currentBet.sid === data?.sid &&
                                            doc.exposure.isPreviousExposure ==
                                              false
                                        )
                                        .sort(
                                          (a, b) =>
                                            new Date(b.createdAt) -
                                            new Date(a.createdAt)
                                        )?.[0];
                                    return filteredBet?.exposure?.exposure?.toFixed(
                                      0
                                    );
                                  })()}
                                </span>
                                {/* <<<<<<<-------------   Profit/Loss */}
                              </div>
                            </td>

                            <td colSpan="3" className="relative p-0">
                              {[
                                "CLOSED",
                                "SUSPENDED",
                                "Starting Soon.",
                                "Ball Running",
                              ].includes(data?.status) ? (
                                <div className="absolute uppercase inset-0 bg-gray-700 text-[#ff0000] font-bold text-center opacity-95 flex items-center justify-center z-10 h-full text-sm">
                                  {data?.status}
                                </div>
                              ) : null}
                              <div className="flex">
                                <div
                                  className="text-center bg-[#72BBEF] border w-full cursor-pointer"
                                  onClick={() => {
                                    if (Number(data?.b1) > 0) {
                                      setPlaceBet(true);
                                      const newBetData = {
                                        betName: data?.rname,
                                        boxColor: "bg-[#72BBEF]",
                                        matchOddVariant: "b1",
                                        matchOdd: data?.b1,
                                        betRate: data?.bs1,
                                        stake: 0,
                                        sid: data?.sid,
                                        oddType: "fancy",
                                        oddSubType: "normal",
                                        oddCategory: "Yes",
                                      };
                                      setBetData(newBetData);
                                      setLatestBetData(newBetData);
                                    }
                                  }}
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
                                  className="text-center bg-[#FAA9BA] border w-full cursor-pointer"
                                  onClick={() => {
                                    if (Number(data?.l1) > 0) {
                                      setPlaceBet(true);
                                      const newBetData = {
                                        betName: data?.rname,
                                        boxColor: "bg-[#FAA9BA]",
                                        matchOddVariant: "l1",
                                        matchOdd: data?.l1,
                                        betRate: data?.ls1,
                                        stake: 0,
                                        sid: data?.sid,
                                        oddType: "fancy",
                                        oddSubType: "normal",
                                        oddCategory: "No",
                                      };
                                      setBetData(newBetData);
                                      setLatestBetData(newBetData);
                                    }
                                  }}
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
                          {data.remark != "" &&
                            data.remark != null &&
                            data.remark != undefined && (
                              <tr>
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
              )}
            </div>
            <div className="md:hidden flex gap-0 flex-col md:flex-row md:gap-4 bg-gray-200">
              {AllNormal?.length > 0 && (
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
                    {AllNormal?.map((data, index) => (
                      <>
                        <tr
                          className="border-b border-t border-gray-400 relative"
                          key={index}
                        >
                          <td className="font-normal pl-2 w-full text-sm normal-case">
                            <div className="flex justify-between mr-2">
                              <span
                                onClick={() => {
                                  return (
                                    setShowRunList(!showRunList),
                                    setBetName(data?.rname),
                                    filterAllRuns(
                                      myCurrentBets?.currentBets?.filter(
                                        (doc) =>
                                          doc.currentBet.oddType == "fancy" &&
                                          doc.currentBet.sid == data?.sid
                                      )
                                    )
                                  );
                                }}
                              >
                                {data?.rname ?? "-"}
                              </span>
                              {/* Profit/Loss ------------------>>>>>>>>>>> */}
                              <span className="text-red-600 font-bold">
                                {(() => {
                                  const filteredBet = myCurrentBets?.currentBets
                                    ?.filter(
                                      (doc) =>
                                        doc.currentBet.oddType === "fancy" &&
                                        doc.currentBet.sid === data?.sid &&
                                        doc.exposure.isPreviousExposure == false
                                    )
                                    .sort(
                                      (a, b) =>
                                        new Date(b.createdAt) -
                                        new Date(a.createdAt)
                                    )?.[0];
                                  return filteredBet?.exposure?.exposure?.toFixed(
                                    0
                                  );
                                })()}
                              </span>
                              {/* <<<<<<<-------------   Profit/Loss */}
                            </div>
                          </td>

                          <td colSpan="3" className="relative p-0">
                            {[
                              "CLOSED",
                              "SUSPENDED",
                              "Starting Soon.",
                              "Ball Running",
                            ].includes(data?.status) ? (
                              <div className="absolute uppercase inset-0 bg-gray-700 text-[#ff0000] font-bold text-center opacity-95 flex items-center justify-center z-10 h-full text-sm">
                                {data?.status}
                              </div>
                            ) : null}
                            <div className="flex">
                              <div
                                className="text-center bg-[#72BBEF] border w-full"
                                onClick={() => {
                                  setPlaceBet(true);
                                  const newBetData = {
                                    betName: data?.rname,
                                    boxColor: "bg-[#72BBEF]",
                                    matchOddVariant: "b1",
                                    matchOdd: data?.b1,
                                    betRate: data?.bs1,
                                    stake: 0,
                                    sid: data?.sid,
                                    oddType: "fancy",
                                    oddSubType: "normal",
                                    oddCategory: "Yes",
                                  };
                                  setBetData(newBetData);
                                  setLatestBetData(newBetData);
                                }}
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
                                className="text-center bg-[#FAA9BA] border w-full"
                                onClick={() => {
                                  setPlaceBet(true);
                                  const newBetData = {
                                    betName: data?.rname,
                                    boxColor: "bg-[#FAA9BA]",
                                    matchOddVariant: "l1",
                                    matchOdd: data?.l1,
                                    betRate: data?.ls1,
                                    stake: 0,
                                    sid: data?.sid,
                                    oddType: "fancy",
                                    oddSubType: "normal",
                                    oddCategory: "No",
                                  };
                                  setBetData(newBetData);
                                  setLatestBetData(newBetData);
                                }}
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
                        {data.remark != "" &&
                          data.remark != null &&
                          data.remark != undefined && (
                            <tr>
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
              )}
            </div>
          </div>
        </>
      )}
      {showRunList && (
        <div className="w-full bg-black bg-opacity-60 md:bg-opacity-80 fixed top-0 left-0 z-50 min-h-full">
          <div className="w-full m-auto md:mx-auto">
            <ShowRunListPopup
              showRunList={showRunList}
              setShowRunList={setShowRunList}
              betName={betName}
              allRuns={allRuns}
            />
          </div>
        </div>
      )}{" "}
    </div>
  );
};

export default MatchFancy;
