import React, { useContext, useEffect, useMemo, useState } from "react";
import { PlaceBetUseContext } from "../Context/placeBetContext";
import { placeCasinoBet, placeSportBet } from "../helpers/placeBet";
import { useMutation, useQuery } from "react-query";
import SuccessPopup from "./SuccessPopup";
import ErrorPopup from "./ErrorPopup";
import { useCookies } from "react-cookie";
import moment from "moment";
import cricketBall from "../assets/Cricket_ball.svg";
import {
  getMyBalance,
  getMyButtonValues,
  getMyExposure,
} from "../helpers/user";
import { useNavigate } from "react-router-dom";
import { decodedTokenData, signout } from "../helpers/auth";

const CasinoMobileBetPopup = ({
  time,
  gameName,
  eventId,
  item,
  odds,
  myCurrentBets,
  refetchCurrentBets,
}) => {
  const { placeBet, setPlaceBet, betData, setBetData, latestBetData } =
    useContext(PlaceBetUseContext);

  const [isLoading, setIsLoading] = useState(false);

  const [cookies, setCookie, removeCookie] = useCookies(["user"]);

  const { userId } = decodedTokenData(cookies) || {};

  const memoizedCookies = useMemo(() => cookies, [cookies]);

  const navigate = useNavigate();

  // My Button Values
  const { isLoading: isloadingButtonValues, data: buttonValues } = useQuery(
    ["myButtonsValues", { cookies }],
    () => getMyButtonValues(cookies)
  );

  // MY BALANCE API
  const { data: dataBalance, refetch: refetchBalance } = useQuery(
    ["myBalance", { memoizedCookies }],
    async () => {
      const data = await getMyBalance(cookies);
      return data;
    }
  );

  // MY EXPOSURE API
  const { data: dataExposure, refetch: refetchExposure } = useQuery(
    ["myExposure", { memoizedCookies }],
    async () => {
      const data = await getMyExposure(cookies);
      return data;
    }
  );

  // Check New Credits
  const updateNewCredits = (profit, loss) => {
    // Update Exposure For Match-Odds Bets
    if (betData.oddCategory === "Back" || betData.oddCategory === "Lay") {
      const latestBet = myCurrentBets?.currentCasinoBets
        ?.filter(
          (doc) =>
            doc.currentBet.oddType === "casino_odds" &&
            (betData.oddCategory === "Back" || betData.oddCategory === "Lay")
        )
        ?.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))?.[0]; // Get the most recent item

      const profitLossValues = {};

      // Calculate profit/loss for each data entry
      if (odds?.length < 2) {
        // Calculate Profit/loss for Single Back/Lay option --------------------------------

        profitLossValues[odds[0].sid || odds[0].sectionId] =
          betData?.oddCategory === "Back"
            ? profit !== undefined
              ? latestBet && latestBet?.currentBet?.oddCategory == "Lay"
                ? -Number(latestBet?.currentBet?.loss) + Number(profit)
                : -Number(loss)
              : -Number(loss)
            : loss !== undefined
            ? latestBet && latestBet?.currentBet?.oddCategory == "Back"
              ? +Number(latestBet?.currentBet?.profit) - Number(loss)
              : -Number(loss)
            : -Number(loss);
      } else {
        // Calculate Profit/loss for Multiple Back/Lay option --------------------------------
        odds?.forEach((data) => {
          let newProfitLoss;

          const currentProfitLoss =
            latestBet?.currentBet?.otherInfo[data.sid || data.sectionId];

          if (betData?.sid === (data.sid || data.sectionId)) {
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

          // Accumulate the results in profitLossValues
          profitLossValues[data.sid || data.sectionId] = newProfitLoss;
        });
      }

      // Calculate the minimum profit/loss value
      const minProfitLoss =
        Object.values(profitLossValues)
          .filter((value) => value !== null && value !== undefined) // Ensure valid numbers
          .reduce((min, curr) => (curr < min ? curr : min), 0) || 0;

      // console.log("Max negative or zero value:", minProfitLoss);

      // Return the structured object
      return {
        newExposure: minProfitLoss,
        ...profitLossValues,
      };
    } else {
      const latestBet = myCurrentBets?.currentCasinoBets
        ?.filter(
          (doc) =>
            doc.currentBet.oddType === "casino_odds" &&
            doc.currentBet.mid === betData.mid &&
            doc.currentBet.sid === betData.sid
        )
        ?.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))?.[0]; // Get the most recent item

      const profitLossValues = {};

      let newProfitLoss;

      const currentProfitLoss =
        latestBet?.currentBet?.otherInfo[betData.sid || data.sectionId];

      newProfitLoss =
        profit !== undefined
          ? currentProfitLoss
            ? Number(currentProfitLoss) - Number(loss)
            : -Number(loss)
          : -Number(loss);

      // Accumulate the results in profitLossValues
      profitLossValues[betData.sid || data.sectionId] = newProfitLoss;

      // Calculate the minimum profit/loss value
      const minProfitLoss =
        Object.values(profitLossValues)
          .filter((value) => value !== null && value !== undefined) // Ensure valid numbers
          .reduce((min, curr) => (curr < min ? curr : min), 0) || 0;

      // console.log("Max negative or zero value:", minProfitLoss);

      // Return the structured object
      return {
        newExposure: minProfitLoss,
        ...profitLossValues,
      };
    }
  };

  useEffect(() => {
    if (betData.oddType === "casino_odds" && betData.stake > 0) {
      let profit = 0,
        loss = 0,
        otherInfo = {};
      if (betData.oddCategory === "Back" || betData.oddCategory === "") {
        profit = Number(betData.stake * (betData.matchOdd - 1)).toFixed(2);
        loss = Number(betData.stake).toFixed(2);
        otherInfo = updateNewCredits(profit, loss);
      }
      if (betData.oddCategory === "Lay") {
        if (betData.name == "AAA") {
          profit = Number(betData.stake * (betData.matchOdd - 1)).toFixed(2);
          loss = Number(betData.stake).toFixed(2);
          otherInfo = updateNewCredits(profit, loss);
        } else {
          loss = Number(betData.stake * (betData.matchOdd - 1)).toFixed(2);
          profit = Number(betData.stake).toFixed(2);
          otherInfo = updateNewCredits(profit, loss);
        }
      }
      if (betData.oddCategory === "Yes" || betData.oddCategory === "No") {
        profit = Number(betData.stake);
        loss = Number(betData.stake);
        otherInfo = updateNewCredits(profit, loss);
      }

      setBetData((prevData) => ({
        ...prevData,
        profit,
        loss,
        otherInfo,
      }));
    }
  }, [
    betData.stake,
    betData.oddType,
    betData.oddCategory,
    betData.matchOdd,
    setBetData,
  ]);

  const placeBetMutation = useMutation(placeCasinoBet, {
    onSuccess: (data) => {
      setIsLoading(false);
      if (data.success) {
        SuccessPopup(data?.msg || "Casino Bet Placed", 2000);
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
      return ErrorPopup(error.message || "Something went wrong", 2000);
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    if (betData.matchOdd !== latestBetData.matchOdd) {
      ErrorPopup("Bet Not Confirm!! Reason Game Odds Changed", 3000);
      return setIsLoading(false);
    }

    placeBetMutation.mutate({
      cookies,
      betData: {
        ...betData,
        sportType: "casino",
        casinoGameName: gameName,
        eventId: eventId,
        eventName: item?.gameName,
        gameDate: moment(item?.eventDate || item?.eventTime).format("lll"),
      },
      Balance: dataBalance?.Balance,
      Exposure: dataExposure?.Exposure,
    });
  };

  return (
    <div className="w-full">
      <form onSubmit={handleSubmit}>
        <div
          className={`bg-secondaryBackground py-2 px-4 font-semibold mt-3  flex justify-between text-white`}
        >
          Place Bet
          <i
            onClick={() => setPlaceBet(false)}
            className="cursor-pointer fa-solid fa-xmark text-red-500"
          ></i>
        </div>
        <div className="bg-gray-100 text-black font-semibold text-sm flex justify-between px-4 py-1">
          <p>(Bet for) </p>
          <p>Odds</p>
          <p>Stake</p>
          <p>Profit</p>
        </div>
        <div
          className={`${betData?.boxColor ? betData?.boxColor : "bg-blue-300"}`}
        >
          <div className="grid grid-cols-4 justify-between py-2 px-4 text-sm">
            <p className="font-semibold w-20">{betData?.betName}</p>
            <input
              type="number"
              name="odd"
              className="w-16 border text-center text-black font-normal m-auto disabled:opacity-100 disabled:bg-white disabled:border-gray-300"
              value={betData?.matchOdd}
              disabled
            />

            <input
              type="text" // Switch to text to manage input as a string
              name="stake"
              className="w-16 ml-8 border text-center font-normal m-auto"
              value={betData?.stake}
              onChange={(e) => {
                const value = e.target.value;
                // Update only if the input is empty or contains only numbers
                if (/^[0-9]*$/.test(value)) {
                  setBetData({
                    ...betData,
                    stake:
                      betData.stake === "0" ? value : value.replace(/^0+/, ""), // Remove leading zeroes
                  });
                }
              }}
            />

            <p className="m-auto mr-0 text-green-800 font-bold">
              {betData?.stake > 0 ? `(+${betData?.profit})` : 0}
            </p>
          </div>
          <hr />
          <div className="py-2 px-4">
            <div>
              {isloadingButtonValues ? (
                <div className="w-full h-full flex justify-center items-center my-4">
                  <img src={cricketBall} className="w-16 h-16 animate-spin" />
                </div>
              ) : (
                <div className="grid grid-cols-5 gap-2 mb-3 m-auto">
                  {buttonValues?.casinoButtons?.map((doc) => (
                    <span
                      onClick={() => {
                        setBetData({ ...betData, stake: doc?.priceValue });
                      }}
                      className="bg-secondaryBackground py-1 px-2 cursor-pointer rounded-sm text-center font-semibold text-sm text-white"
                    >
                      {doc?.priceLabel}
                    </span>
                  ))}
                </div>
              )}

              <div className="flex justify-between text-white">
                <button
                  type="button"
                  onClick={() => setPlaceBet(false)}
                  className="py-1 px-4 bg-red-600 rounded-sm"
                >
                  Reset
                </button>
                <button
                  type="submit"
                  disabled={isLoading || isloadingButtonValues}
                  className="py-1 px-4 bg-green-600 rounded-sm flex gap-2"
                >
                  <span
                    className={`${isLoading ? "block" : "hidden"} flex-auto`}
                  >
                    <img
                      src={cricketBall}
                      className="w-7 h-10 animate-spin m-auto"
                    />
                  </span>
                  <span
                    className={`${isLoading ? "hidden" : "block"} flex-auto`}
                  >
                    Submit{" "}
                  </span>
                  <span
                    className={`flex-auto w-8 ${
                      isLoading ? "hidden" : "block"
                    }`}
                  >
                    <i className="fa-solid fa-right-to-bracket"></i>
                  </span>
                </button>
              </div>
              <div className="flex justify-between text-white">
                <div className="py-1 px-4 rounded-sm">
                  <div>{item?.eventName?.split("v")[0]}</div>
                  <div>{item?.eventName?.split("v")[1]}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default CasinoMobileBetPopup;
