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
  beventId,
  bmarketId
}) => {
  const { placeBet, setPlaceBet, betData, setBetData } = useContext(PlaceBetUseContext);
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

  // close bet popup ref
  const closeRef = useRef(null);
  // handle click outside (only for small screens)
  useEffect(() => {
    if (window.innerWidth >= 640) return;

    const handleClickOutside = (event) => {
      if (closeRef.current && !closeRef.current.contains(event.target)) {
        setPlaceBet(false);
      }
    };
    document.body.style.overflow = "hidden";
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.body.style.overflow = "auto";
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
  const handleSubmit = async () => {
    if (!localStake || Number(localStake) <= 0) {
      ErrorPopup("Please enter a valid stake amount", 2000);
      return;
    }

    setIsLoading(true);

    try {
      let profit = 0;
      let loss = 0;

      if (betData.oddType === "match_odds") {
        profit =
          betData.oddCategory === "Back"
            ? Number(localStake * (betData.matchOdd - 1)).toFixed(2)
            : Number(localStake).toFixed(2);
        loss =
          betData.oddCategory === "Lay"
            ? Number(localStake * (betData.matchOdd - 1)).toFixed(2)
            : Number(localStake).toFixed(2);
      } else if (betData.oddType === "bookmaker") {
        profit =
          betData.oddCategory === "Back"
            ? Number((betData.matchOdd / 100) * localStake).toFixed(2)
            : Number(localStake).toFixed(2);
        loss =
          betData.oddCategory === "Lay"
            ? Number((betData.matchOdd / 100) * localStake).toFixed(2)
            : Number(localStake).toFixed(2);
      } else if (betData.oddType === "fancy") {
        if (["Even", "Odd"].includes(betData.oddCategory)) {
          profit = Number(localStake * (betData.matchOdd - 1)).toFixed(2);
          loss = Number(localStake).toFixed(2);
        }
        if (betData.oddCategory === "No") {
          loss = (Number(localStake) * (betData.betRate / 100)).toFixed(2);
          profit = Number(localStake).toFixed(2);
        }
        if (betData.oddCategory === "Yes") {
          loss = Number(localStake).toFixed(2);
          profit = (Number(localStake) * (betData.betRate / 100)).toFixed(2);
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
          stake: localStake,
          profit,
          loss,
          otherInfo,
          sportType: gameName,
          eventId,
          beventId,
          bmarketId,
          eventName,
          seriesName,
          gameDate: moment(eventDateOrEventTime).format("lll"),
        },
        Balance: dataBalance?.Balance,
        Exposure: dataExposure?.Exposure,
      })};
    } catch (err) {
      ErrorPopup("Unexpected error! Try again.", 3000);
      setIsLoading(false);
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

  // Handle number pad input
  const handleNumberClick = (number) => {
    if (number === 'c') {
      setLocalStake("");
    } else if (number === '0') {
      setLocalStake(prev => prev === "" ? "0" : prev + "0");
    } else {
      setLocalStake(prev => prev === "0" ? number : prev + number);
    }
  };

  // Handle bet value button click
  const handleBetValueClick = (value) => {
    setLocalStake(value.toString());
  };

  return (
    <div 
      ref={closeRef}
      className="modalBody fixed bottom-0 left-0 right-0 bg-white rounded-t-2xl z-[99999] animate-slide-up"
      style={{
        maxHeight: '80vh',
        overflowY: 'auto',
        zIndex:'99999'
      }}>
      <div className="innerloader" style={{ display: 'none' }}></div>      
      {/* Top Section with Bet Details */}
      <div className="table table-responsive" style={{ margin: 0, background: '#1fabb5' }}>
        <div id="countdown"></div>
        <table className="market-rate-table" style={{ width: '100%' }}>
          <tbody>
            <tr>
              <td id="macthoddsbetslipmatchname" className="cls-td" style={{ color: '#000', textAlign: 'center' }}>
                {betData?.betName}
              </td>
              <td id="modal_type" className="cls-td" style={{ color: '#000', textAlign: 'center' }}>
                {getBatValue()}
              </td>
              <td id="macthoddsbetslipodds" className="cls-td" style={{ color: '#000', textAlign: 'center' }}>
                {betData?.matchOdd}
              </td>
            </tr>
            <tr>
              <td colSpan="2" style={{ padding: 0 }}>
                <input
                  ref={stakeInputRef}
                  type="text"
                  pattern="[0-9]*"
                  step="1"
                  min="0"
                  id="stakeinputmarchodds"
                  autoComplete="off"
                  placeholder="Enter Coins"
                  className="form-control ng-untouched ng-pristine ng-valid"
                  style={{ color: '#223f6f', backgroundColor: '#e9e9e9', fontSize: '16px', border: 'none', textAlign: 'center' }}
                  value={localStake}
                  onChange={(e) => {
                    const value = e.target.value;
                    if (/^[0-9]*$/.test(value)) {
                      setLocalStake(value.replace(/^0+/, ""));
                    }
                  }}
                />
              </td>
{/* <td _ngcontent-vqc-c57="" id="close-numeric-keyboard" class="close-num-keyboard"></td> */}
              <td  className="close-num-keyboard">
                {/* <img src="https://bsf666.co/setting.df11759632740054c4c5.webp" /> */}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Bet Value Buttons */}
      <div className="table table-responsive" style={{ margin: 0 }}>
        <table className="num-pad min-max-stack-table">
          <tbody>
            <tr className="bet-values-row mobileStackTr m-0 p-0">
              {buttonValues?.gameButtons?.map((doc, i) => (
                <td 
                  key={i}
                  id="setStake1" 
                  className="text-center cls-td ng-star-inserted" 
                  style={{ textAlign: 'center', lineHeight: '40px', fontWeight: 'bold', cursor: 'pointer' }}
                  onClick={() => handleBetValueClick(doc?.priceValue)}
                >
                  {doc?.priceLabel}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      {/* Number Pad */}
      <div className="table table-responsive" style={{ margin: 0 }}>
        <table className="num-pad numpad-table" style={{ width: '100%', fontSize: '80px' }}>
          <tbody>
            {/* Row 1 */}
            <tr>
              {[1, 2, 3].map(num => (
                <td 
                  key={num}
                  className="cls-td text-center fancy-modal-number" 
                  style={{ textAlign: 'center', lineHeight: '35px', fontSize: '15px', color: '#fff', cursor: 'pointer' }}
                  onClick={() => handleNumberClick(num.toString())}
                >
                  {num}
                </td>
              ))}
            </tr>
            {/* Row 2 */}
            <tr>
              {[4, 5, 6].map(num => (
                <td 
                  key={num}
                  className="cls-td text-center fancy-modal-number" 
                  style={{ textAlign: 'center', lineHeight: '35px', fontSize: '15px', color: '#fff', cursor: 'pointer' }}
                  onClick={() => handleNumberClick(num.toString())}
                >
                  {num}
                </td>
              ))}
            </tr>
            {/* Row 3 */}
            <tr>
              {[7, 8, 9].map(num => (
                <td 
                  key={num}
                  className="cls-td text-center fancy-modal-number" 
                  style={{ textAlign: 'center', lineHeight: '35px', fontSize: '15px', color: '#fff', cursor: 'pointer' }}
                  onClick={() => handleNumberClick(num.toString())}
                >
                  {num}
                </td>
              ))}
            </tr>
            {/* Row 4 */}
            <tr>
              <td                
                className="cls-td text-center fancy-modal-number " 
                style={{ textAlign: 'center', lineHeight: '35px', fontSize: '15px', color: '#fff', cursor: 'pointer' }}
                onClick={() => handleNumberClick('c')}
              >
                c
              </td>
              <td 
                className="cls-td text-center fancy-modal-number" 
                style={{ textAlign: 'center', lineHeight: '35px', fontSize: '15px', color: '#fff', cursor: 'pointer' }}
                onClick={() => handleNumberClick('0')}
              >
                0
              </td>
              <td 
                id="clear" 
                className="cls-td text-center" 
                style={{ textAlign: 'center', lineHeight: '35px', fontSize: '15px', color: '#fff', cursor: 'pointer' }}
                onClick={() => setLocalStake("")}
              >
                <i aria-hidden="true" className="fa fa-times"></i>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Action Buttons */}
      <div className="table table-responsive" style={{ margin: 0 }}>
        <table className="table table-responsive mb-0 m-0 p-0" style={{ width: '100%' }}>
          <tbody>
            <tr>
              <th className="p-0" style={{ background: '#631515 !important', textAlign: 'center' }}>
                <button                    
                  type="button" 
                  className="cancel-numeric-keyboard w-full bg-[#631515]" 
                  style={{ border: '0px', color: '#fff', cursor: 'pointer',lineHeight:'45px' }}
                  onClick={() => setPlaceBet(false)}
                >
                  CANCEL
                </button>
              </th>
              <th className="bg-[#267531] p-0" style={{ background: '#267531 !important',  textAlign: 'center' }}>
                <button                    
                  type="button" 
                  id="placeFancyBet" 
                  className="cancel-numeric-keyboard bg-[#267531] w-full" 
                  style={{ border: '0px', color: '#fff', cursor: 'pointer',lineHeight:'45px',}}
                  onClick={handleSubmit}
                  disabled={isLoading}
                >
                  {isLoading ? (
               <>     
                {/* <img src={cricketBall} className="w-6 h-6 animate-spin mx-auto" alt="Loading" /> */}
               </>
                  ) : (
                    "DONE"
                  )}
                </button>
              </th>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MobileBetPopup;





// without bet success proper designing

// import React, { useContext, useState, useEffect, useMemo, useRef } from "react";
// import { PlaceBetUseContext } from "../Context/placeBetContext";
// import { placeSportBet } from "../helpers/placeBet";
// import { useMutation, useQuery } from "react-query";
// import SuccessPopup from "./SuccessPopup";
// import ErrorPopup from "./ErrorPopup";
// import { useCookies } from "react-cookie";
// import cricketBall from "../assets/Cricket_ball.svg";
// import moment from "moment";
// import {
//   getMyBalance,
//   getMyButtonValues,
//   getMyExposure,
// } from "../helpers/user";
// import { useNavigate } from "react-router-dom";
// import { decodedTokenData, signout } from "../helpers/auth";

// const MobileBetPopup = ({
//   gameName,
//   gameType,
//   eventId,
//   sportId,
//   eventName,
//   seriesName,
//   eventDateOrEventTime,
//   refetchCurrentBets,
//   odds,
//   isLoadingCurrentBets,
//   myCurrentBets,
// }) => {
//   const { placeBet, setPlaceBet, betData, setBetData } =
//     useContext(PlaceBetUseContext);

//   const [isLoading, setIsLoading] = useState(false);
//   const [timer, setTimer] = useState(90);
//   const [cookies, setCookie, removeCookie] = useCookies(["user"]);
//   const { userId } = decodedTokenData(cookies) || {};
//   const navigate = useNavigate();

//   // My Button Values
//   const { isLoading: isloadingButtonValues, data: buttonValues } = useQuery(
//     ["myButtonsValues", { cookies }],
//     () => getMyButtonValues(cookies)
//   );

//   // MY BALANCE API
//   const { data: dataBalance, refetch: refetchBalance } = useQuery(
//     ["myBalance", { cookies }],
//     async () => {
//       const data = await getMyBalance(cookies);
//       return data;
//     }
//   );

//   // MY EXPOSURE API
//   const { data: dataExposure, refetch: refetchExposure } = useQuery(
//     ["myExposure", { cookies }],
//     async () => {
//       const data = await getMyExposure(cookies);
//       return data;
//     }
//   );

//   // Stake Ref
//   const stakeInputRef = useRef(null);

//   // Focus Input Whenever This Component Renders
//   useEffect(() => {
//     if (stakeInputRef.current) {
//       stakeInputRef.current.focus();
//     }
//   }, []);

//   // close bet popup ref
//   const closeRef = useRef(null);

//   // handle click outside (only for small screens)
//   useEffect(() => {
//     if (window.innerWidth >= 640) return;

//     const handleClickOutside = (event) => {
//       if (closeRef.current && !closeRef.current.contains(event.target)) {
//         setPlaceBet(false);
//       }
//     };

//     document.body.style.overflow = "hidden";
//     document.addEventListener("mousedown", handleClickOutside);

//     return () => {
//       document.removeEventListener("mousedown", handleClickOutside);
//       document.body.style.overflow = "auto";
//     };
//   }, [setPlaceBet]);

//   // Set interval to close popup and update timer every second
//   useEffect(() => {
//     let interval;

//     if (!isLoading) {
//       interval = setInterval(() => {
//         setTimer((prev) => {
//           if (prev <= 1) {
//             setPlaceBet(false);
//             return 0;
//           }
//           return prev - 1;
//         });
//       }, 1000);
//     }

//     return () => clearInterval(interval);
//   }, [isLoading, setPlaceBet]);

//   // Local Stake State
//   const [localStake, setLocalStake] = useState(betData?.stake || "");

//   // Sync local stake to context after render
//   useEffect(() => {
//     setBetData((prev) => ({ ...prev, stake: localStake }));
//   }, [localStake]);

//   // Update New Credits - Same as before
//   const updateNewCredits = async (profit, loss) => {
//     // ... (same as your original code)
//   };

//   // Live Profit/Loss calculation - Same as before
//   const calculatedProfit = useMemo(() => {
//     // ... (same as your original code)
//   }, [localStake, betData]);

//   // placeBet Mutation - Same as before
//   const placeBetMutation = useMutation(placeSportBet, {
//     // ... (same as your original code)
//   });

//   // Submit handler - Same as before
//   const handleSubmit = async (e) => {
//     // ... (same as your original code)
//   };

//   // Get BAT value based on odd category
//   const getBatValue = () => {
//     if (betData?.oddCategory === "Back") return "BACK";
//     if (betData?.oddCategory === "Lay") return "LAY";
//     if (betData?.oddCategory === "Yes") return "YES";
//     if (betData?.oddCategory === "No") return "NO";
//     return betData?.oddCategory?.toUpperCase() || "";
//   };

//   // Handle number pad input
//   const handleNumberClick = (number) => {
//     if (number === 'c') {
//       setLocalStake("");
//     } else if (number === '0') {
//       setLocalStake(prev => prev === "" ? "0" : prev + "0");
//     } else {
//       setLocalStake(prev => prev === "0" ? number : prev + number);
//     }
//   };

//   // Handle bet value button click
//   const handleBetValueClick = (value) => {
//     setLocalStake(value.toString());
//   };

//   return (
//     // <div  className="modalBody">
//     <div 
//   ref={closeRef}
//   className="modalBody fixed bottom-0 left-0 right-0 bg-white rounded-t-2xl z-50 animate-slide-up"
//   style={{
//     maxHeight: '80vh',
//     overflowY: 'auto'
//   }}
// >
//       <div  className="innerloader" style={{ display: 'none' }}></div>
//             {/* Top Section with Bet Details */}
//       <div  className="table table-responsive" style={{ margin: 0, background: '#1fabb5' }}>
//         <div  id="countdown"></div>
//         <table  className="market-rate-table" style={{ width: '100%' }}>
//           <tbody >
//             <tr >
//               <td  id="macthoddsbetslipmatchname" className="cls-td" style={{ color: '#000', textAlign: 'center' }}>
//                 {betData?.betName}
//               </td>
//               <td  id="modal_type" className="cls-td" style={{ color: '#000', textAlign: 'center' }}>
//                 {getBatValue()}
//               </td>
//               <td  id="macthoddsbetslipodds" className="cls-td" style={{ color: '#000', textAlign: 'center' }}>
//                 {betData?.matchOdd}
//               </td>
//             </tr>
//             <tr >
//               <td  colSpan="2" style={{ padding: 0 }}>
//                 <input
                  
//                   ref={stakeInputRef}
//                   type="text"
//                   pattern="[0-9]*"
//                   step="1"
//                   min="0"
//                   id="stakeinputmarchodds"
//                   autoComplete="off"
//                   placeholder=" Enter Coins"
//                   className="form-control ng-untouched ng-pristine ng-valid"
//                   style={{ color: '#223f6f', backgroundColor: '#e9e9e9', fontSize: '16px', border: 'none', textAlign: 'center' }}
//                   value={localStake}
//                   onChange={(e) => {
//                     const value = e.target.value;
//                     if (/^[0-9]*$/.test(value)) {
//                       setLocalStake(value.replace(/^0+/, ""));
//                     }
//                   }}
//                 />
//               </td>
//               <td  id="close-numeric-keyboard" className="close-num-keyboard"></td>
//             </tr>
//           </tbody>
//         </table>
//       </div>

//       {/* Bet Value Buttons */}
//       <div  className="table table-responsive" style={{ margin: 0 }}>
//         <table  className="num-pad min-max-stack-table">
//           <tbody >
//             <tr  className="bet-values-row mobileStackTr m-0 p-0">
//               {buttonValues?.gameButtons?.map((doc, i) => (
//                 <td 
//                   key={i}
                   
//                   id="setStake1" 
//                   className="text-center cls-td ng-star-inserted" 
//                   style={{ textAlign: 'center', lineHeight: '40px', fontWeight: 'bold', cursor: 'pointer' }}
//                   onClick={() => handleBetValueClick(doc?.priceValue)}
//                 >
//                   {doc?.priceLabel}
//                 </td>
//               ))}
//             </tr>
//           </tbody>
//         </table>
//       </div>

//       {/* Number Pad */}
//       <div  className="table table-responsive" style={{ margin: 0 }}>
//         <table  className="num-pad numpad-table" style={{ width: '100%', fontSize: '80px' }}>
//           <tbody >
//             {/* Row 1 */}
//             <tr >
//               {[1, 2, 3].map(num => (
//                 <td 
//                   key={num}
                   
//                   className="cls-td text-center fancy-modal-number" 
//                   style={{ textAlign: 'center', lineHeight: '35px', fontSize: '15px', color: '#fff', cursor: 'pointer' }}
//                   onClick={() => handleNumberClick(num.toString())}
//                 >
//                   {num}
//                 </td>
//               ))}
//             </tr>
//             {/* Row 2 */}
//             <tr >
//               {[4, 5, 6].map(num => (
//                 <td 
//                   key={num}
                   
//                   className="cls-td text-center fancy-modal-number" 
//                   style={{ textAlign: 'center', lineHeight: '35px', fontSize: '15px', color: '#fff', cursor: 'pointer' }}
//                   onClick={() => handleNumberClick(num.toString())}
//                 >
//                   {num}
//                 </td>
//               ))}
//             </tr>
//             {/* Row 3 */}
//             <tr >
//               {[7, 8, 9].map(num => (
//                 <td 
//                   key={num}
                   
//                   className="cls-td text-center fancy-modal-number" 
//                   style={{ textAlign: 'center', lineHeight: '35px', fontSize: '15px', color: '#fff', cursor: 'pointer' }}
//                   onClick={() => handleNumberClick(num.toString())}
//                 >
//                   {num}
//                 </td>
//               ))}
//             </tr>
//             {/* Row 4 */}
//             <tr >
//               <td                 
//                 className="cls-td text-center fancy-modal-number " 
//                 style={{ textAlign: 'center', lineHeight: '35px', fontSize: '15px', color: '#fff', cursor: 'pointer' }}
//                 onClick={() => handleNumberClick('c')}
//               >
//                 c
//               </td>
//               <td 
                 
//                 className="cls-td text-center fancy-modal-number" 
//                 style={{ textAlign: 'center', lineHeight: '35px', fontSize: '15px', color: '#fff', cursor: 'pointer' }}
//                 onClick={() => handleNumberClick('0')}
//               >
//                 0
//               </td>
//               <td 
                 
//                 id="clear" 
//                 className="cls-td text-center" 
//                 style={{ textAlign: 'center', lineHeight: '35px', fontSize: '15px', color: '#fff', cursor: 'pointer' }}
//                 onClick={() => setLocalStake("")}
//               >
//                 <i  aria-hidden="true" className="fa fa-times"></i>
//               </td>
//             </tr>
//           </tbody>
//         </table>
//       </div>

//       {/* Action Buttons */}
//       <div  className="table table-responsive" style={{ margin: 0 }}>
//         <table  className="table table-responsive mb-0" style={{ width: '100%' }}>
//           <tbody >
//             <tr >
//               <th  style={{ background: '#631515 !important', lineHeight: '30px', textAlign: 'center' }}>
//                 <button                    
//                   type="button" 
//                   className="cancel-numeric-keyboard w-full bg-[#631515]" 
//                   style={{ border: '0px', color: '#fff', cursor: 'pointer' }}
//                   onClick={() => setPlaceBet(false)}
//                 >
//                   CANCEL
//                 </button>
//               </th>
//               <th className="bg-[#267531]" style={{ background: '#267531 !important', lineHeight: '35px', textAlign: 'center' }}>
//                 <button                    
//                   type="button" 
//                   id="placeFancyBet" 
//                   className="cancel-numeric-keyboard bg-[#267531] w-full" 
//                   style={{ border: '0px', color: '#fff', cursor: 'pointer' }}
//                   onClick={handleSubmit}
//                   disabled={isLoading}
//                 >
//                   {isLoading ? (
//                     <img src={cricketBall} className="w-6 h-6 animate-spin mx-auto" alt="Loading" />
//                   ) : (
//                     "DONE"
//                   )}
//                 </button>
//               </th>
//             </tr>
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default MobileBetPopup;