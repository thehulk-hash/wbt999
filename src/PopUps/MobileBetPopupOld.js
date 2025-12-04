import React, { useContext, useState, useEffect, useMemo, useRef } from "react";
import { PlaceBetUseContext } from "../Context/placeBetContext";
import { placeSportBet } from "../helpers/placeBet";
import { useMutation, useQuery } from "react-query";
import SuccessPopup from "./SuccessPopup";
import ErrorPopup from "./ErrorPopup";
import { useCookies } from "react-cookie";
import cricketBall from "../assets/Cricket_ball.svg";
import moment from "moment";
import {
  getMyBalance,
  getMyButtonValues,
  getMyExposure,
} from "../helpers/user";
import { useNavigate } from "react-router-dom";
import { decodedTokenData, signout } from "../helpers/auth";

const MobileBetPopup = ({
  gameName,
  gameType,
  eventId,
  sportId,
  eventName,
  seriesName,
  eventDateOrEventTime,
  refetchCurrentBets,
  odds,
  isLoadingCurrentBets,
  myCurrentBets,
}) => {
  const { placeBet, setPlaceBet, betData, setBetData } =
    useContext(PlaceBetUseContext);

  const [isLoading, setIsLoading] = useState(false);

  const [timer, setTimer] = useState(90); // Initialize timer at 10 seconds

  const [cookies, setCookie, removeCookie] = useCookies(["user"]);

  const { userId } = decodedTokenData(cookies) || {};

  const navigate = useNavigate();

  // My Button Values
  const { isLoading: isloadingButtonValues, data: buttonValues } = useQuery(
    ["myButtonsValues", { cookies }],
    () => getMyButtonValues(cookies)
  );

  // MY BALANCE API
  const { data: dataBalance, refetch: refetchBalance } = useQuery(
    ["myBalance", { cookies }],
    async () => {
      const data = await getMyBalance(cookies);
      return data;
    }
  );

  // MY EXPOSURE API
  const { data: dataExposure, refetch: refetchExposure } = useQuery(
    ["myExposure", { cookies }],
    async () => {
      const data = await getMyExposure(cookies);
      return data;
    }
  );

  // Stake Ref
  const stakeInputRef = useRef(null);

  // Focus Input Whenever This Component Renders
  useEffect(() => {
    if (stakeInputRef.current) {
      stakeInputRef.current.focus();
    }
  }, []);

  // close bet popup ref
  const closeRef = useRef(null);

  // handle click outside (only for small screens)
  useEffect(() => {
    if (window.innerWidth >= 640) return; // Only for screens < 640px

    const handleClickOutside = (event) => {
      if (closeRef.current && !closeRef.current.contains(event.target)) {
        setPlaceBet(false); // Close the popup
      }
    };

    // Prevent body scroll when popup is open
    document.body.style.overflow = "hidden";

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.body.style.overflow = "auto"; // Restore scroll
    };
  }, [setPlaceBet]);

  // Set interval to close popup and update timer every second
  useEffect(() => {
    let interval;

    if (!isLoading) {
      interval = setInterval(() => {
        setTimer((prev) => {
          if (prev <= 1) {
            setPlaceBet(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    // clear interval when loading starts or component unmounts
    return () => clearInterval(interval);
  }, [isLoading, setPlaceBet]);

  // Local Stake State
  const [localStake, setLocalStake] = useState(betData?.stake || "");

  // Sync local stake to context after render
  useEffect(() => {
    setBetData((prev) => ({ ...prev, stake: localStake }));
  }, [localStake]);

  // Update New Credits
  const updateNewCredits = async (profit, loss) => {
    if (!betData) return {};

    // Match-Odds Bets
    if (betData.oddType === "match_odds") {
      const latestBet = myCurrentBets?.currentBets
        ?.filter((doc) => doc.currentBet.oddType === "match_odds")
        ?.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))?.[0];

      const profitLossValues = {};

      odds?.[0]?.oddDatas?.forEach((data) => {
        const currentProfitLoss = latestBet?.currentBet?.otherInfo[data.rname];
        let newProfitLoss;

        if (betData?.betName === data?.rname) {
          newProfitLoss =
            betData?.oddCategory === "Back"
              ? profit !== undefined
                ? currentProfitLoss
                  ? Number(currentProfitLoss) + Number(profit)
                  : Number(profit)
                : Number(profit)
              : loss !== undefined
              ? currentProfitLoss
                ? Number(currentProfitLoss) - Number(loss)
                : -Number(loss)
              : -Number(loss);
        } else {
          newProfitLoss =
            betData?.oddCategory === "Back"
              ? loss !== undefined
                ? currentProfitLoss
                  ? Number(currentProfitLoss) - Number(loss)
                  : -Number(loss)
                : -Number(loss)
              : profit !== undefined
              ? currentProfitLoss
                ? Number(currentProfitLoss) + Number(profit)
                : Number(profit)
              : currentProfitLoss;
        }

        profitLossValues[data.rname] = newProfitLoss;
      });

      const minProfitLoss =
        Object.values(profitLossValues)
          .filter((v) => v !== null && v !== undefined)
          .reduce((min, curr) => (curr < min ? curr : min), 0) || 0;

      return { newExposure: minProfitLoss, ...profitLossValues };
    }

    // BookMaker Bets
    if (betData.oddType === "bookmaker") {
      const latestBet = myCurrentBets?.currentBets
        ?.filter((doc) => doc.currentBet.oddType === "bookmaker")
        ?.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))?.[0];

      const profitLossValues = {};

      odds?.oddDatas?.forEach((data) => {
        const currentProfitLoss = latestBet?.currentBet?.otherInfo[data.rname];
        let newProfitLoss;

        if (betData?.betName === data?.rname) {
          newProfitLoss =
            betData?.oddCategory === "Back"
              ? profit !== undefined
                ? currentProfitLoss
                  ? Number(currentProfitLoss) + Number(profit)
                  : Number(profit)
                : Number(profit)
              : loss !== undefined
              ? currentProfitLoss
                ? Number(currentProfitLoss) - Number(loss)
                : -Number(loss)
              : -Number(loss);
        } else {
          newProfitLoss =
            betData?.oddCategory === "Back"
              ? loss !== undefined
                ? currentProfitLoss
                  ? Number(currentProfitLoss) - Number(loss)
                  : -Number(loss)
                : -Number(loss)
              : profit !== undefined
              ? currentProfitLoss
                ? Number(currentProfitLoss) + Number(profit)
                : Number(profit)
              : currentProfitLoss;
        }

        profitLossValues[data.rname] = newProfitLoss;
      });

      const minProfitLoss =
        Object.values(profitLossValues)
          .filter((v) => v !== null && v !== undefined)
          .reduce((min, curr) => (curr < min ? curr : min), 0) || 0;

      return { newExposure: minProfitLoss, ...profitLossValues };
    }

    // Fancy Bets
    if (betData.oddType === "fancy") {
      let latestBet =
        myCurrentBets?.currentBets?.filter(
          (doc) =>
            doc.currentBet.oddType === "fancy" &&
            doc.currentBet.sid === betData?.sid
        ) || [];

      const profitLossValues = {};
      latestBet.push({ currentBet: { ...betData, profit, loss } });

      let allRuns = [];

      latestBet.forEach((doc) => {
        const currentProfitLoss = (run) =>
          latestBet.reduce((acc, bet) => {
            const isYes = bet?.currentBet?.oddCategory.toLowerCase() === "yes";
            const matchOdd = Number(bet.currentBet.matchOdd);
            if (run < matchOdd) {
              return (
                acc +
                (isYes
                  ? -Number(bet.currentBet.loss)
                  : Number(bet.currentBet.profit))
              );
            } else {
              return (
                acc +
                (isYes
                  ? Number(bet.currentBet.profit)
                  : -Number(bet.currentBet.loss))
              );
            }
          }, 0);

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

        runs.forEach((run) => {
          const index = allRuns.findIndex((r) => r.run === run.run);
          if (index !== -1) allRuns.splice(index, 1, run);
          else allRuns.push(run);
        });
      });

      allRuns.sort((a, b) => a.run - b.run);

      let minProfitLoss = allRuns
        .filter((r) => r.profitLoss < 0)
        .reduce(
          (min, curr) => (curr.profitLoss < min ? curr.profitLoss : min),
          0
        );

      if (minProfitLoss === -Infinity) minProfitLoss = 0;

      profitLossValues[betData.betName] = minProfitLoss;

      return { newExposure: minProfitLoss, ...profitLossValues };
    }
  };

  // Live Profit/Loss calculation
  const calculatedProfit = useMemo(() => {
    const stake = Number(localStake) || 0;
    let profit = 0;
    let loss = 0;

    if (stake <= 0) return { profit: 0, loss: 0 };

    if (betData.oddType === "match_odds") {
      profit =
        betData.oddCategory === "Back" ? stake * (betData.matchOdd - 1) : stake;
      loss =
        betData.oddCategory === "Lay" ? stake * (betData.matchOdd - 1) : stake;
    } else if (betData.oddType === "bookmaker") {
      profit =
        betData.oddCategory === "Back"
          ? (betData.matchOdd / 100) * stake
          : stake;
      loss =
        betData.oddCategory === "Lay"
          ? (betData.matchOdd / 100) * stake
          : stake;
    } else if (betData.oddType === "fancy") {
      if (["Even", "Odd"].includes(betData.oddCategory)) {
        profit = stake * (betData.matchOdd - 1);
        loss = stake;
      } else if (betData.oddCategory === "No") {
        loss = (stake * betData.betRate) / 100;
        profit = stake;
      } else if (betData.oddCategory === "Yes") {
        loss = stake;
        profit = (stake * betData.betRate) / 100;
      }
    }

    return { profit: Number(profit.toFixed(2)), loss: Number(loss.toFixed(2)) };
  }, [localStake, betData]);

  // placeBet Mutation
  const placeBetMutation = useMutation(placeSportBet, {
    onSuccess: (data) => {
      setIsLoading(false);
      if (data.success === true) {
        SuccessPopup(data?.msg || "Bet Placed Successfully", 2000);
        refetchCurrentBets();
        return setPlaceBet(false);
      } else {
        if (
          data.error === "Token has expired" ||
          data.error === "Invalid token"
        ) {
          ErrorPopup("Session Expired!! Login Again", 4000);
          signout(userId, removeCookie, () => {
            navigate("/sign-in");
          });
          return null;
        }
        return ErrorPopup(
          data?.error || data?.errors || "Something went wrong",
          4000
        );
      }
    },
    onError: (error) => {
      setIsLoading(false);
      return ErrorPopup(error || "Something went wrong", 2000);
    },
  });

  // Submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      let profit = 0;
      let loss = 0;

      if (betData.oddType === "match_odds") {
        profit =
          betData.oddCategory === "Back"
            ? Number(betData.stake * (betData.matchOdd - 1)).toFixed(2)
            : Number(betData.stake).toFixed(2);
        loss =
          betData.oddCategory === "Lay"
            ? Number(betData.stake * (betData.matchOdd - 1)).toFixed(2)
            : Number(betData.stake).toFixed(2);
      } else if (betData.oddType === "bookmaker") {
        profit =
          betData.oddCategory === "Back"
            ? Number((betData.matchOdd / 100) * betData.stake).toFixed(2)
            : Number(betData.stake).toFixed(2);
        loss =
          betData.oddCategory === "Lay"
            ? Number((betData.matchOdd / 100) * betData.stake).toFixed(2)
            : Number(betData.stake).toFixed(2);
      } else if (betData.oddType === "fancy") {
        if (["Even", "Odd"].includes(betData.oddCategory)) {
          profit = Number(betData.stake * (betData.matchOdd - 1)).toFixed(2);
          loss = Number(betData.stake).toFixed(2);
        }
        if (betData.oddCategory === "No") {
          loss = (Number(betData.stake) * (betData.betRate / 100)).toFixed(2);
          profit = Number(betData.stake).toFixed(2);
        }
        if (betData.oddCategory === "Yes") {
          loss = Number(betData.stake).toFixed(2);
          profit = (Number(betData.stake) * (betData.betRate / 100)).toFixed(2);
        }
      }

      // 4️⃣ Await updateNewCredits
      const otherInfo = await updateNewCredits(profit, loss);

      // 5️⃣ Place bet
      placeBetMutation.mutate({
        cookies,
        betData: {
          ...betData,
          profit,
          loss,
          otherInfo,
          sportType: gameName,
          eventId,
          eventName,
          seriesName,
          gameDate: moment(eventDateOrEventTime).format("lll"),
        },
        Balance: dataBalance?.Balance,
        Exposure: dataExposure?.Exposure,
      });
    } catch (err) {
      ErrorPopup("Unexpected error! Try again.", 3000);
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full" ref={closeRef}>
      <form onSubmit={handleSubmit}>
        <div
          className={`bg-secondaryBackground py-2 px-4 font-semibold mt-3 flex justify-between text-white`}
        >
          <span className="my-auto">
            {" "}
            Place Bet{" "}
            <span className="text-sm bg-gray-700 rounded-full px-2 py-1">
              {timer}s
            </span>
          </span>
          <i
            onClick={() => setPlaceBet(false)}
            className="cursor-pointer fa-solid fa-xmark text-red-500 text-xl"
          ></i>
        </div>
        <div
          className={`${
            betData?.boxColor ? betData?.boxColor : "bg-blue-300"
          } p-2`}
        >
          <div className="flex justify-between mb-1">
            <p className="font-semibold tracking-tighter">{betData?.betName}</p>
            <p className="">
              Profit:
              {calculatedProfit.profit}
            </p>
          </div>
          <div className="flex gap-4 justify-between bg-white bg-opacity-25 py-2">
            <div className="text-center ml-2 w-full">
              <p className="mb-2">Odds</p>
              <input
                type="number"
                name="odd"
                className="w-full border text-center text-black font-normal m-auto disabled:opacity-100 disabled:bg-white disabled:border-gray-300 py-3"
                value={betData?.matchOdd}
                disabled
              />
            </div>
            <div className="text-center mr-2 w-full">
              <p className="mb-2">Amount</p>
              <div className="flex justify-between">
                <input
                  ref={stakeInputRef}
                  type="text"
                  name="stake"
                  className="w-full border text-center font-normal m-auto py-3"
                  value={localStake}
                  onChange={(e) => {
                    const value = e.target.value;
                    if (/^[0-9]*$/.test(value)) {
                      setLocalStake(value.replace(/^0+/, "")); // Remove leading zeroes
                    }
                  }}
                />
              </div>
            </div>
          </div>
          <div>
            {isloadingButtonValues || isLoadingCurrentBets ? (
              <div className="w-full h-full flex justify-center items-center my-4">
                <img src={cricketBall} className="w-16 h-16 animate-spin" />
              </div>
            ) : (
              <div className="grid grid-cols-5 gap-2 mb-3 m-auto">
                {buttonValues?.gameButtons?.map((doc, i) => (
                  <span
                    key={i}
                    onClick={() => {
                      setLocalStake(doc?.priceValue); // Remove leading zeroes
                    }}
                    className="bg-gray-300 py-1 px-2 cursor-pointer rounded-sm text-center font-semibold text-sm"
                  >
                    {doc?.priceLabel}
                  </span>
                ))}
              </div>
            )}
            <div className="flex justify-between gap-4 text-white font-bold my-2">
              <button
                type="button"
                onClick={() => setPlaceBet(false)}
                className="py-2 px-4 bg-red-600"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isLoading || isLoadingCurrentBets}
                className="py-2 px-4 bg-green-600 flex gap-2"
              >
                <span className={`${isLoading ? "block" : "hidden"} flex-auto`}>
                  <img
                    src={cricketBall}
                    className="w-7 h-10 animate-spin m-auto"
                  />
                </span>
                <span className={`${isLoading ? "hidden" : "block"} flex-auto`}>
                  Place Bet
                </span>
              </button>
            </div>
            {(betData.oddType === "match_odds" ||
              betData.oddType === "bookmaker") && (
              <div className="p-2 rounded-sm w-full bg-white bg-opacity-25">
                <div className="flex justify-between mb-1">
                  <div className="font-bold">
                    {eventName?.split(/ v | - /)[0]?.includes(betData?.betName)
                      ? eventName?.split(/ v | - /)[0]
                      : eventName?.split(/ v | - /)[1]}
                  </div>
                  <div
                    className={
                      calculatedProfit.loss ? "text-green-800 font-bold" : null
                    }
                  >
                    {calculatedProfit.profit ? calculatedProfit.profit : null}
                  </div>
                </div>
                <div className="flex justify-between">
                  <div className="font-bold">
                    {eventName?.split(/ v | - /)[0]?.includes(betData?.betName)
                      ? eventName?.split(/ v | - /)[1]
                      : eventName?.split(/ v | - /)[0]}
                  </div>
                  <div
                    className={
                      calculatedProfit.loss ? "text-red-600 font-bold" : null
                    }
                  >
                    {calculatedProfit.loss ? -calculatedProfit.loss : null}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </form>
    </div>
  );
};

export default MobileBetPopup;
