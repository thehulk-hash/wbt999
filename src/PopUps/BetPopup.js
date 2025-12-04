import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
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

const BetPopup = ({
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
  beventId,
  bmarketId
}) => {
  const { placeBet, setPlaceBet, betData, setBetData } =
    useContext(PlaceBetUseContext);

  const [isLoading, setIsLoading] = useState(false);
  const [timer, setTimer] = useState(90);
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

    return () => clearInterval(interval);
  }, [isLoading, setPlaceBet]);

  // Local Stake State
  const [localStake, setLocalStake] = useState(betData?.stake || "");

  // Sync local stake to context after render
  useEffect(() => {
    setBetData((prev) => ({ ...prev, stake: localStake }));
  }, [localStake]);

  // Update New Credits - Same as your original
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

  // Live Profit/Loss calculation - Same as your original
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

  // placeBet Mutation - Same as your original
  const placeBetMutation = useMutation(placeSportBet, {
    onSuccess: (data) => {
      setIsLoading(false);
      if (data.success) {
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
      return ErrorPopup(error.message || "Something went wrong", 2000);
    },
  });

  // Submit handler - Same as your original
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

      const otherInfo = await updateNewCredits(profit, loss);

      // placeBetMutation.mutate({
          if(betData.min && betData.oddType=="fancy" && betData.min>betData.stake){
        ErrorPopup(`Minimum allowed bet amount ${betData.min}`,3000 );
        setIsLoading(false);
        return;
      }else if(betData.max &&betData.oddType=="fancy" &&  betData.max<betData.stake){
        ErrorPopup(`Maximum allowed bet amount ${betData.max}`,3000 );
        setIsLoading(false);
        return;
      }else{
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
          beventId,
          bmarketId,
          seriesName,
          gameDate: moment(eventDateOrEventTime).format("lll"),
        },
        Balance: dataBalance?.Balance,
        Exposure: dataExposure?.Exposure,
      });
       }
    } catch (err) {
      ErrorPopup("Unexpected error! Try again.", 3000);
      setIsLoading(false);
    }
  };

  // Get market name based on odd type
  const getMarketName = () => {
    switch(betData?.oddType) {
      case "match_odds":
        return "MATCH ODDS";
      case "bookmaker":
        return "BOOKMAKER";
      case "fancy":
        return "SESSION";
      default:
        return "MARKET";
    }
  };

  // Get BAT value based on odd category
  const getBatValue = () => {
    if (betData?.oddCategory === "Back") return "BACK";
    if (betData?.oddCategory === "Lay") return "LAY";
    if (betData?.oddCategory === "Yes") return "YES";
    if (betData?.oddCategory === "No") return "NO";
    return betData?.oddCategory?.toUpperCase() || "";
  };

  return (
    <div id="betslip" className="col-lg-12 col-md-12 col-sm-12 col-xs-12 hidden-xs" style={{ padding: '10px',minHeight:'165px',marginBottom:'5px' }}>
      <div id="place-market-bet">
        <form onSubmit={handleSubmit} noValidate data-remote="true" id="place-amount-field-div" className="ng-untouched ng-pristine ng-valid">
          <div style={{ display: 'none' }}>
            <input name="utf8" type="hidden" value="✓" />
          </div>
          
          <div className="market-block" style={{ float: 'left' }}>
            <span className="align-to-right-on-mobile" style={{ fontWeight: 'bold' }}>Market :</span>
            <span name="runner_nm" id="even-odd-market-nm" className="align-to-right-on-mobile textEllipsis">
              {getMarketName()}
            </span>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
            <br className="break-on-mobile" />
            
            <span className="align-to-right-on-mobile" style={{ fontWeight: 'bold' }}>RATE :</span>
            <span id="macthoddsbetslipodds" className="align-to-right-on-mobile">
              {betData?.matchOdd}
            </span>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
            <br className="break-on-mobile" />
            
            <span className="align-to-right-on-mobile" style={{ fontWeight: 'bold' }}>TEAM :</span>
            <span id="macthoddsbetslipmatchname" className="align-to-right-on-mobile matchNameTextEllipsis" style={{ overflowX: 'hidden', textOverflow: 'ellipsis' }}>
              {betData?.betName}
            </span>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
            <br className="break-on-mobile" />
            
            <span className="align-to-right-on-mobile" style={{ fontWeight: 'bold' }}>BAT :</span>
            <span id="even_odd_odds" className="align-to-right-on-mobile">
              {getBatValue()}
            </span>
          </div>

          <div className="place-amount load-button-new-class place-amount-div" style={{ position: 'relative', paddingRight: '40px' }}>
            AMOUNT :
            <span>
              <input
                ref={stakeInputRef}
                autoComplete="off"
                id="stakeinputmarchodds"
                type="text"
                name="stack"
                title="Coin"
                value={localStake}
                pattern="[0-9]*"
                className="amt_field_even_odd ng-untouched ng-pristine ng-valid"
                style={{ textDecoration: 'none', lineHeight: 'normal' }}
                onChange={(e) => {
                  const value = e.target.value;
                  if (/^[0-9]*$/.test(value)) {
                    setLocalStake(value.replace(/^0+/, ""));
                  }
                }}
              />
            </span>
            <button
              type="submit"
              id="placeFancyBet"
              className="button alert round amount-btn-color place-bet-done-btn"
              disabled={isLoading}
            >
              {isLoading ? (
               <>
                {/* <img src={""} className="w-6 h-6 animate-spin" alt="Loading" /> */}
               </>
              ) : (
                "Done"
              )}
            </button>
            {/* <div id="countdown">
              <div id="countdown-number">{timer}s</div>
            </div> */}
          </div>
        </form>

        <div className="place-amount load-button-new-class enter-default-value place-bet-buttons-div" style={{ display: 'block' }}>
          <table className="bet-value-buttons-table w-full">
            <tbody>
              <tr>
                {buttonValues?.gameButtons?.map((doc, i) => (
                  <td key={i} className="ng-star-inserted">
                    <button
                      type="button"
                      amt-value={doc?.priceValue}
                      id="setStake1"
                      className="default-value-btn text-center"
                      onClick={() => setLocalStake(doc?.priceValue)}
                    >
                      {doc?.priceLabel}
                    </button>
                  </td>
                ))}
                
                <td className="" style={{marginTop:'2.3px'}}>
                  <button
                    type="button"
                    id="setting_button" 
                    className="default-value-btn clear-btn  w-full d-flex justify-content-center" style={{alignItems:'center'}}
                  >
                    <img width="20px" height="20px" className="d-flex justify-content-center" src="https://bsf666.co/assets/images/setting.webp" alt="Settings" 
                    style={{height:'20px',alignItems:'center'}} />
                  </button>
                </td>                  
                
                <td>
                  <button
                    type="button"
                    amt-value="clear"
                    id="clear"
                    className="default-value-btn bet-value-clear-button cancel-btn"
                    onClick={() => setPlaceBet(false)}
                  >
                    Cancel
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
          {/* team name aa rhe hai bet slip me  */}
        {(betData.oddType === "match_odds" || betData.oddType === "bookmaker") && (
          <div className="p-2 rounded-sm w-full bg-white bg-opacity-25">
            <div className="flex justify-between mb-2">
              /
              {/* <div className={calculatedProfit.profit ? "text-green-800 font-bold border border-danger" : "border border-danger"}>
                {calculatedProfit.profit || "0"}
              </div> */}
            </div>
            <div className="flex justify-between">
              {/* <div className="font-bold">
                {eventName?.split(/ v | - /)[0]?.includes(betData?.betName)
                  ? eventName?.split(/ v | - /)[1]
                  : eventName?.split(/ v | - /)[0]}
              </div> */}
              {/* <div className={calculatedProfit.loss ? "text-red-600 font-bold border border-danger" : "border border-danger"}>
                {calculatedProfit.loss ? `-${calculatedProfit.loss}` : "0"}
              </div> */}
            </div>
          </div>
        )}

        <div className="Toastify"></div>
      </div>
    </div>
  );
};

export default BetPopup;