import React, { useContext, useEffect, useRef, useState } from "react";
import { PlaceBetUseContext } from "../../Context/placeBetContext";
import ShowRunListPopup from "../ShowRunListPopup";

const MatchKhado = ({ khadoData, myCurrentBets }) => {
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
    // Compare lastBetData with the current fancyodds
    if (latestBetData && khadoData) {
      const currentOdds = khadoData?.find(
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
  }, [khadoData]);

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
      <div className="bg-primaryBackground py-1 px-2 font-semibold mt-1 text-white flex justify-between">
        khado
      </div>
      {khadoData?.map((doc) => (
        <table className="w-full bg-gray-200">
          <thead>
            <tr>
              <td></td>
              <td className="w-14">
                <div className="text-center text-sm  md:text-base py-2 bg-[#72BBEF] font-semibold md:w-14 w-16">
                  Back
                </div>
              </td>
              <td className="md:w-14"></td>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-t border-gray-400">
              <td className="pl-2 text-sm md:text-sm font-normal md:flex">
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
                  {doc?.rname}
                </span>
                <span className="w-[10%] text-red-600 font-bold">
                  {(() => {
                    const filteredBet = myCurrentBets?.currentBets
                      ?.filter(
                        (doc) =>
                          doc.currentBet.oddType === "fancy" &&
                          doc.currentBet.sid === data?.sid &&
                          doc.exposure.isPreviousExposure == false
                      )
                      .sort(
                        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
                      )?.[0];
                    return filteredBet?.exposure?.exposure?.toFixed(0);
                  })()}
                </span>
              </td>
              <td className="text-center bg-[#72BBEF]">
                <span
                  className="font-bold text-sm  md:text-base"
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
                      oddSubType: "khado",
                      oddCategory: "Yes",
                    };
                    setBetData(newBetData);
                    setLatestBetData(newBetData);
                  }}
                >
                  {doc?.b1}
                </span>
                <br />
                <span
                  className="text-xs md:text-xs text-gray-600"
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
                      oddSubType: "khado",
                      oddCategory: "Yes",
                    };
                    setBetData(newBetData);
                    setLatestBetData(newBetData);
                  }}
                >
                  {doc?.bs1}
                </span>
              </td>
              <td className="hidden md:block">
                <div className="ml-4 text-[#0D7A8E] text-xs font-bold">
                  <span className="whitespace-nowrap">Min: 100.0</span>
                  <br />
                  <span>Max: 1L</span>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      ))}
    </div>
  );
};

export default MatchKhado;
