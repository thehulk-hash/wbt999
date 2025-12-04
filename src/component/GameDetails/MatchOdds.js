import React, { useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { PlaceBetUseContext } from "../../Context/placeBetContext";
import useWhiteListData from "../../hook/useWhiteListData";

const MatchOdds = ({ matchOdds, myCurrentBets, gameName, mid, marketName }) => {
  const {
    placeBet,
    setPlaceBet,
    betData,
    setBetData,
    latestBetData,
    setLatestBetData,
    setActiveMarketId,
  } = useContext(PlaceBetUseContext);
  const [highlightedCells, setHighlightedCells] = useState([]);
  const previousDataRef = useRef(null);

  const previousOddData = useMemo(() => {
    return previousDataRef.current;
  }, [matchOdds]);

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

  const calculateHighlightedCells = useMemo(() => {
    return matchOdds && matchOdds?.oddDatas
      ? matchOdds.oddDatas.map((data, index) => compareOdds(data, index))
      : [];
  }, [matchOdds, compareOdds]);

  useEffect(() => {
    if (matchOdds?.oddDatas) {
      const newHighlightedCells = calculateHighlightedCells;
      setHighlightedCells(newHighlightedCells);
      previousDataRef.current = matchOdds.oddDatas.slice();
    } else {
      setHighlightedCells([]);
      previousDataRef.current = [];
    }
  }, [matchOdds, calculateHighlightedCells]);

  const { whiteListData } = useWhiteListData();

  // Calculate position for each runner
  const getPositionValue = (runnerName) => {
    
    const totalValue = myCurrentBets?.currentBets
      ?.filter(
        (doc) =>
          doc.currentBet.oddType == "match_odds" &&
          doc.exposure.isPreviousExposure == false
      )
      ?.sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
      )?.[0];
    
    return totalValue?.currentBet?.otherInfo?.[runnerName]?.toFixed(1) || "0.0";
  };

  // Calculate profit/loss for display
  const getProfitLoss = (data) => {
    if (placeBet && betData.stake > 0 && betData?.oddType === "match_odds") {
      if (betData?.betName === data?.rname) {
        if (betData?.oddCategory === "Back") {
          return betData?.profit !== undefined && !isNaN(betData?.profit)
            ? `+ ${Number(betData?.profit).toFixed(0)}`
            : null;
        } else {
          return betData?.loss !== undefined && !isNaN(betData?.loss)
            ? `- ${Number(betData?.loss).toFixed(0)}`
            : null;
        }
      } else {
        if (betData?.oddCategory === "Back") {
          return betData?.loss !== undefined && !isNaN(betData?.loss)
            ? `- ${Number(betData?.loss).toFixed(0)}`
            : null;
        } else {
          return betData?.profit !== undefined && !isNaN(betData?.profit)
            ? `+ ${Number(betData?.profit).toFixed(0)}`
            : null;
        }
      }
    } else {
      const totalValue = myCurrentBets?.currentBets
        ?.filter(
          (doc) =>
            doc.currentBet.oddType == "match_odds" &&
            doc.exposure.isPreviousExposure == false
        )
        ?.sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        )?.[0];
      
      const value = totalValue?.currentBet?.otherInfo?.[data.rname];
      return value !== undefined ? value.toFixed(0) : null;
    }
  };

  const getProfitLossClass = (data) => {
    if (placeBet && betData.stake > 0 && betData?.oddType === "match_odds") {
      if (betData?.betName === data?.rname) {
        return betData?.oddCategory === "Back" ? "text-green-600" : "text-red-600";
      } else {
        return betData?.oddCategory === "Back" ? "text-red-600" : "text-green-600";
      }
    } else {
      const totalValue = myCurrentBets?.currentBets
        ?.filter(
          (doc) =>
            doc.currentBet.oddType == "match_odds" &&
            doc.exposure.isPreviousExposure == false
        )
        ?.sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        )?.[0];
      
      const value = totalValue?.currentBet?.otherInfo?.[data.rname];
      return Number(value) >= 0 ? "text-green-600" : "text-red-600";
    }
  };
const handleBetClick = (data, oddCategory, key) => {
  const isSuspended = [
    "CLOSED", "SUSPENDED", "Starting Soon.", "Ball Running", 
    "LOSER", "WINNER", "THE DRAW",
  ].includes(data?.status || matchOdds?.status);

  if (isSuspended) return;

  if (Number(data[key]) > 0) {
    console.log("🎯 Bet Clicked - Setting placeBet to TRUE");
    console.log("🎯 Market ID:", mid);
    
    // ✅ पहले market ID set करें, फिर placeBet true करें
    if (setActiveMarketId) {
      setActiveMarketId(mid);
      console.log("✅ Active Market ID set to:", mid);
    }
    
    // ✅ थोड़ा delay देकर placeBet set करें
    setTimeout(() => {
      setPlaceBet(true);
      console.log("✅ placeBet set to true");
    }, 100);
    
    const newBetData = {
      betName: data?.rname,
      boxColor: oddCategory === "Back" ? "bg-[#72BBEF]" : "bg-[#FAA9BA]",
      matchOddVariant: key,
      matchOdd: data[key],
      stake: 0, 
      sid: data?.sid,
      mid: mid,
      oddType: "match_odds",
      oddCategory: oddCategory,
    };
    setBetData(newBetData);
    setLatestBetData(newBetData);
  }
};
  // const handleBetClick = (data, oddCategory, key) => {
  //   // Check if market is suspended - if suspended, don't allow betting
  //   const isSuspended = [
  //     "CLOSED",
  //     "SUSPENDED", 
  //     "Starting Soon.",
  //     "Ball Running",
  //     "LOSER",
  //     "WINNER",
  //     "THE DRAW",
  //   ].includes(data?.status || matchOdds?.status);

  //   if (isSuspended) {
  //     return; 
  //   }

  //   if (Number(data[key]) > 0) {
  //     setPlaceBet(true);
  //     const newBetData = {
  //       betName: data?.rname,
  //       boxColor: oddCategory === "Back" ? "bg-[#72BBEF]" : "bg-[#FAA9BA]",
  //       matchOddVariant: key,
  //       matchOdd: data[key],
  //       stake: 0, 
  //       sid: data?.sid,
  //       mid: mid,
  //       oddType: "match_odds",
  //       oddCategory: oddCategory,
  //     };
  //     setBetData(newBetData);
  //     setLatestBetData(newBetData);
  //   }
  // };

  return (
    <div id="bookmakerDiv" className="md:container scroll-form" style={{ paddingTop: "0px", marginTop: "3px" }}>
      <table className="table table-bordered" style={{borderRadius:'5px !important'}}>
        <thead>
          <tr className="border-hidden" style={{borderStyle:'hidden',}}>
            <th colSpan="12" className=" bet-place-tbl-th market_type_row market-name-row-color font-sans-serif ls-2"
            style={{borderRadius:'5px !important',padding:'5px !important'}}>
              <div className="anvHead_mark">
                <div className="pointer" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div className="" style={{ fontSize: "12px", display: "flex", alignItems: "center",textTransform: "capitalize" }}>
                    Market : {marketName.toLowerCase().replace(/_/g, ' ')}
                  </div>
                  <div className="d-flex bmoddshideshow">
                    <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 1024 1024" height="1em" width="1em" style={{ marginLeft: "10px" }}>
                      <path d="M884 256h-75c-5.1 0-9.9 2.5-12.9 6.6L512 654.2 227.9 262.6c-3-4.1-7.8-6.6-12.9-6.6h-75c-6.5 0-10.3 7.4-6.5 12.7l352.6 486.1c12.8 17.6 39 17.6 51.7 0l352.6-486.1c3.9-5.3.1-12.7-6.4-12.7z"></path>
                    </svg>
                  </div>
                </div>
              </div>
            </th>
          </tr>
          <tr className="hsbm" style={{ display: "table-row" }}>
            <th colSpan="5" className="bet-place-tbl-th run-pos-rate-amt-run-mod-color font-sans-serif">
              <div className="limitcolor" style={{ display: "flex", paddingTop: "3px" }}>
                <span>Min: <span>100</span> | Max: <span>200K</span></span>
              </div>
            </th>
            <th colSpan="2" className="ttt bet-odds-type bet-place-tbl-th lagai-box-color font-sans-serif">
              {whiteListData?.whiteListData?.sportsSettings?.oddsName?.matchOdd?.[0] ?? "LAGAI"}
            </th>
            <th colSpan="2" className="ttt bet-odds-type bet-place-tbl-th khai-box-color font-sans-serif">
              {whiteListData?.whiteListData?.sportsSettings?.oddsName?.matchOdd?.[1] ?? "KHAI"}
            </th>
            <th colSpan="3" className="mm bet-place-tbl-th run-pos-rate-amt-run-mod-color font-sans-serif">
              POSITION
            </th>
          </tr>
        </thead>
        <tbody className="hsbm" style={{ display: "table-row-group" }}>
          {matchOdds?.oddDatas?.map((data, index) => {
            const isSuspended = [
              "CLOSED",
              "SUSPENDED", 
              "Starting Soon.",
              "Ball Running",
              "LOSER",
              "WINNER",
              "THE DRAW",
            ].includes(data?.status || matchOdds?.status);

            return (
              <React.Fragment key={index}>
                <tr className="border" style={{ position: "relative" }}>
                  {/* Team Name Column */}
                  <td colSpan="5" data-runner-sid=" " data-column="runner_name" id={`teamname${data.sid}`}
                   className="bet-place-tbl-td "
                   style={{ textAlign: "left", whiteSpace: "inherit"}}>
                    <span className="matchnamespanmobodds">
                      {data?.rname !== ""
                        ? data?.rname
                        : gameName?.split(/ v | - /)[index]}
                    </span>
                    <div className={getProfitLossClass(data)} style={{ fontSize: "12px", marginTop: "2px" }}>
                      {getProfitLoss(data)}
                    </div>
                  </td>

                  {/* Back/Lagai Column */}
                  <td 
                    colSpan="2" 
                    data-runner-sid=" " 
                    data-column="back" 
                    id={`bookMakerteam${index+1}back1${data.sid}`}
                    className={`cursor-pointer fw-80 open-keyboard MarketTable first-runner-bet-odds-yes-value active-lagai-bet-box-color close-status font-sans-serif live-score-extraB lagai-box-color ${
                      highlightedCells[index]?.b1 ? "bg-yellow-300" : ""
                    }`}
                    style={{ 
                      fontSize: "16px", 
                      background: highlightedCells[index]?.b1 ? "#fbbf24" : "rgb(97, 172, 222)", 
                      color: "rgb(255, 255, 255)" 
                    }}
                    onClick={() => handleBetClick(data, "Back", "b1")}
                  >
                    {data.b1}
                  </td>

                  {/* Lay/Khai Column */}
                  <td 
                    colSpan="2" 
                    data-runner-sid=" " 
                    data-column="lay" 
                    id={`bookMakerteam${index+1}lay1${data.sid}`}
                    className={`cursor-pointer fw-80 open-keyboard MarketTable first-runner-bet-odds-no-value active-khai-bet-box-color close-status font-sans-serif khai-box-color ${
                      highlightedCells[index]?.l1 ? "bg-yellow-300" : ""
                    }`}
                    style={{ 
                      fontSize: "16px", 
                      background: highlightedCells[index]?.l1 ? "#fbbf24" : "rgb(246, 183, 113)", 
                      color: "rgb(255, 255, 255)" 
                    }}
                    onClick={() => handleBetClick(data, "Lay", "l1")}
                  >
                    {data.l1}
                  </td>

                  {/* Position Column */}
                  <td 
                    colSpan="3" 
                    data-runner-sid=" " 
                    data-column="position" 
                    data-position={getPositionValue(data.rname)} 
                    id={`bookMakerwithBet${data.sid}`} 
                    className="bet-place-tbl-td bet-val-cent"
                  >
                    {getPositionValue(data.rname)}
                  </td>
                </tr>

                {/* Remark Marquee */}
                {data.remark && data.remark !== "" && (
                  <tr>
                    <td colSpan="12" className="p-0">
                      <marquee className="text-sky-600 text-sm font-bold">{data.remark}</marquee>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default MatchOdds;





// import React, { useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
// import { PlaceBetUseContext } from "../../Context/placeBetContext";
// import useWhiteListData from "../../hook/useWhiteListData";

// const MatchOdds = ({ matchOdds, myCurrentBets, gameName, mid, marketName }) => {
//   const {
//     placeBet,
//     setPlaceBet,
//     betData,
//     setBetData,
//     latestBetData,
//     setLatestBetData,
//   } = useContext(PlaceBetUseContext);
//   const [highlightedCells, setHighlightedCells] = useState([]);
//   const previousDataRef = useRef(null);

//   const previousOddData = useMemo(() => {
//     return previousDataRef.current;
//   }, [matchOdds]);

//   const compareOdds = useMemo(() => {
//     return (data, index) => {
//       const previousData = previousOddData?.[index];
//       if (!previousData) return {};

//       return {
//         b1: previousData.b1 !== data.b1,
//         b2: previousData.b2 !== data.b2,
//         b3: previousData.b3 !== data.b3,
//         l1: previousData.l1 !== data.l1,
//         l2: previousData.l2 !== data.l2,
//         l3: previousData.l3 !== data.l3,
//       };
//     };
//   }, [previousOddData]);

//   const calculateHighlightedCells = useMemo(() => {
//     return matchOdds && matchOdds?.oddDatas
//       ? matchOdds.oddDatas.map((data, index) => compareOdds(data, index))
//       : [];
//   }, [matchOdds, compareOdds]);

//   useEffect(() => {
//     if (matchOdds?.oddDatas) {
//       const newHighlightedCells = calculateHighlightedCells;
//       setHighlightedCells(newHighlightedCells);
//       previousDataRef.current = matchOdds.oddDatas.slice();
//     } else {
//       setHighlightedCells([]);
//       previousDataRef.current = [];
//     }
//   }, [matchOdds, calculateHighlightedCells]);

//   const { whiteListData } = useWhiteListData();

//   // Calculate position for each runner
//   const getPositionValue = (runnerName) => {
//     const totalValue = myCurrentBets?.currentBets
//       ?.filter(
//         (doc) =>
//           doc.currentBet.oddType == "match_odds" &&
//           doc.exposure.isPreviousExposure == false
//       )
//       ?.sort(
//         (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
//       )?.[0];
    
//     return totalValue?.currentBet?.otherInfo?.[runnerName]?.toFixed(1) || "0.0";
//   };

//   // Calculate profit/loss for display
//   const getProfitLoss = (data) => {
//     if (placeBet && betData.stake > 0 && betData?.oddType === "match_odds") {
//       if (betData?.betName === data?.rname) {
//         if (betData?.oddCategory === "Back") {
//           return betData?.profit !== undefined && !isNaN(betData?.profit)
//             ? `+ ${Number(betData?.profit).toFixed(0)}`
//             : null;
//         } else {
//           return betData?.loss !== undefined && !isNaN(betData?.loss)
//             ? `- ${Number(betData?.loss).toFixed(0)}`
//             : null;
//         }
//       } else {
//         if (betData?.oddCategory === "Back") {
//           return betData?.loss !== undefined && !isNaN(betData?.loss)
//             ? `- ${Number(betData?.loss).toFixed(0)}`
//             : null;
//         } else {
//           return betData?.profit !== undefined && !isNaN(betData?.profit)
//             ? `+ ${Number(betData?.profit).toFixed(0)}`
//             : null;
//         }
//       }
//     } else {
//       const totalValue = myCurrentBets?.currentBets
//         ?.filter(
//           (doc) =>
//             doc.currentBet.oddType == "match_odds" &&
//             doc.exposure.isPreviousExposure == false
//         )
//         ?.sort(
//           (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
//         )?.[0];
      
//       const value = totalValue?.currentBet?.otherInfo?.[data.rname];
//       return value !== undefined ? value.toFixed(0) : null;
//     }
//   };

//   const getProfitLossClass = (data) => {
//     if (placeBet && betData.stake > 0 && betData?.oddType === "match_odds") {
//       if (betData?.betName === data?.rname) {
//         return betData?.oddCategory === "Back" ? "text-green-600" : "text-red-600";
//       } else {
//         return betData?.oddCategory === "Back" ? "text-red-600" : "text-green-600";
//       }
//     } else {
//       const totalValue = myCurrentBets?.currentBets
//         ?.filter(
//           (doc) =>
//             doc.currentBet.oddType == "match_odds" &&
//             doc.exposure.isPreviousExposure == false
//         )
//         ?.sort(
//           (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
//         )?.[0];
      
//       const value = totalValue?.currentBet?.otherInfo?.[data.rname];
//       return Number(value) >= 0 ? "text-green-600" : "text-red-600";
//     }
//   };

//   const handleBetClick = (data, oddType, oddCategory, key) => {
//     if (Number(data[key]) > 0) {
//       setPlaceBet(true);
//       const newBetData = {
//         betName: data?.rnamesssssss,
//         boxColor: oddCategory === "Back" ? "bg-[#72BBEF]" : "bg-[#FAA9BA]",
//         matchOddVariant: key,
//         matchOdd: data[key],
//         stake: 0,
//         sid: data?.sid,
//         mid: mid,
//         oddType: "match_odds",
//         oddCategory: oddCategory,
//       };
//       setBetData(newBetData);
//       setLatestBetData(newBetData);
//     }
//   };

//   return (
//     <div id="bookmakerDiv" className="container scroll-form" style={{ paddingTop: "0px", marginTop: "3px" }}>
//       <table className="table table-bordered">
//         <thead>
//           <tr>
//             <th colSpan="12" className="bet-place-tbl-th market_type_row market-name-row-color font-sans-serif ls-2">
//               <div className="anvHead_mark">
//                 <div className="pointer" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//                   <div style={{ fontSize: "12px", display: "flex", alignItems: "center" }}>
//                     Market : {marketName}
//                   </div>
//                   <div className="d-flex bmoddshideshow">
//                     <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 1024 1024" height="1em" width="1em" style={{ marginLeft: "10px" }}>
//                       <path d="M884 256h-75c-5.1 0-9.9 2.5-12.9 6.6L512 654.2 227.9 262.6c-3-4.1-7.8-6.6-12.9-6.6h-75c-6.5 0-10.3 7.4-6.5 12.7l352.6 486.1c12.8 17.6 39 17.6 51.7 0l352.6-486.1c3.9-5.3.1-12.7-6.4-12.7z"></path>
//                     </svg>
//                   </div>
//                 </div>
//               </div>
//             </th>
//           </tr>
//           <tr className="hsbm" style={{ display: "table-row" }}>
//             <th colSpan="5" className="bet-place-tbl-th run-pos-rate-amt-run-mod-color font-sans-serif">
//               <div className="limitcolor" style={{ display: "flex", paddingTop: "3px" }}>
//                 <span>Min: <span>100</span> | Max: <span>200K</span></span>
//               </div>
//             </th>
//             <th colSpan="2" className="ttt bet-odds-type bet-place-tbl-th lagai-box-color font-sans-serif">
//               {whiteListData?.whiteListData?.sportsSettings?.oddsName?.matchOdd?.[0] ?? "LAGAI"}
//             </th>
//             <th colSpan="2" className="ttt bet-odds-type bet-place-tbl-th khai-box-color font-sans-serif">
//               {whiteListData?.whiteListData?.sportsSettings?.oddsName?.matchOdd?.[1] ?? "KHAI"}
//             </th>
//             <th colSpan="3" className="mm bet-place-tbl-th run-pos-rate-amt-run-mod-color font-sans-serif">
//               POSITION
//             </th>
//           </tr>
//         </thead>
//         <tbody className="hsbm" style={{ display: "table-row-group" }}>
//           {matchOdds?.oddDatas?.map((data, index) => {
//             const isSuspended = [
//               "CLOSED",
//               "SUSPENDED", 
//               "Starting Soon.",
//               "Ball Running",
//               "LOSER",
//               "WINNER",
//               "THE DRAW",
//             ].includes(data?.status || matchOdds?.status);

//             return (
//               <React.Fragment key={index}>
//                 <tr style={{ position: "relative" }}>
//                   {/* Team Name Column */}
//                   <td colSpan="5" data-runner-sid=" " data-column="runner_name" id={`teamname${data.sid}`} className="bet-place-tbl-td" style={{ textAlign: "left", whiteSpace: "inherit" }}>
//                     <span className="matchnamespanmobodds">
//                       {data?.rname !== ""
//                         ? data?.rname
//                         : gameName?.split(/ v | - /)[index]}
//                     </span>
//                     <div className={getProfitLossClass(data)} style={{ fontSize: "12px", marginTop: "2px" }}>
//                       {getProfitLoss(data)}
//                     </div>
//                   </td>

//                   {/* Back/Lagai Column */}
//                   <td 
//                     colSpan="2" 
//                     data-runner-sid=" " 
//                     data-column="back" 
//                     id={`bookMakerteam${index+1}back1${data.sid}`}
//                     className={`cursor-pointer fw-80 open-keyboard MarketTable first-runner-bet-odds-yes-value active-lagai-bet-box-color close-status font-sans-serif live-score-extraB lagai-box-color ${
//                       highlightedCells[index]?.b1 ? "bg-yellow-300" : ""
//                     }`}
//                     style={{ 
//                       fontSize: "16px", 
//                       background: highlightedCells[index]?.b1 ? "#fbbf24" : "rgb(97, 172, 222)", 
//                       color: "rgb(255, 255, 255)" 
//                     }}
//                     onClick={() => !isSuspended && handleBetClick(data, "match_odds", "Back", "b1")}
//                   >
//                     {data.b1}
//                   </td>

//                   {/* Lay/Khai Column */}
//                   <td 
//                     colSpan="2" 
//                     data-runner-sid=" " 
//                     data-column="lay" 
//                     id={`bookMakerteam${index+1}lay1${data.sid}`}
//                     className={`cursor-pointer fw-80 open-keyboard MarketTable first-runner-bet-odds-no-value active-khai-bet-box-color close-status font-sans-serif khai-box-color ${
//                       highlightedCells[index]?.l1 ? "bg-yellow-300" : ""
//                     }`}
//                     style={{ 
//                       fontSize: "16px", 
//                       background: highlightedCells[index]?.l1 ? "#fbbf24" : "rgb(246, 183, 113)", 
//                       color: "rgb(255, 255, 255)" 
//                     }}
//                     onClick={() => !isSuspended && handleBetClick(data, "match_odds", "Lay", "l1")}
//                   >
//                     {data.l1}
//                   </td>

//                   {/* Position Column */}
//                   <td 
//                     colSpan="3" 
//                     data-runner-sid=" " 
//                     data-column="position" 
//                     data-position={getPositionValue(data.rname)} 
//                     id={`bookMakerwithBet${data.sid}`} 
//                     className="bet-place-tbl-td bet-val-cent"
//                   >
//                     {getPositionValue(data.rname)}
//                   </td>

//                   {/* Suspended Overlay */}
//                   {isSuspended && (
//                     <div 
//                       className="absolute inset-0 bg-gray-700 bg-opacity-90 text-red-500 font-bold text-center flex items-center justify-center z-10 pointer-events-none"
//                       style={{ fontSize: "14px" }}
//                     >
//                       {data?.status || matchOdds?.status}
//                     </div>
//                   )}
//                 </tr>

//                 {/* Remark Marquee */}
//                 {data.remark && data.remark !== "" && (
//                   <tr>
//                     <td colSpan="12" className="p-0">
//                       <marquee className="text-sky-600 text-sm font-bold">{data.remark}</marquee>
//                     </td>
//                   </tr>
//                 )}
//               </React.Fragment>
//             );
//           })}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default MatchOdds;




// old full working code 
// import React, { useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
// import { PlaceBetUseContext } from "../../Context/placeBetContext";
// import useWhiteListData from "../../hook/useWhiteListData";

// const MatchOdds = ({ matchOdds, myCurrentBets, gameName, mid,marketName }) => {
//   console.log({mid})
//   const {
//     placeBet,
//     setPlaceBet,
//     betData,
//     setBetData,
//     latestBetData,
//     setLatestBetData,
//   } = useContext(PlaceBetUseContext);
//   const [highlightedCells, setHighlightedCells] = useState([]);
//   const previousDataRef = useRef(null);
//   const latestBetDataRef = useRef(betData); // Track the latest bet data with a ref

//   // Memoize previous odds for comparison to avoid recalculating each time
//   const previousOddData = useMemo(() => {
//     return previousDataRef.current;
//   }, [matchOdds]);

//   // Memoize the function to compare the current and previous odds data
//   const compareOdds = useMemo(() => {
//     return (data, index) => {
//       const previousData = previousOddData?.[index];
//       if (!previousData) return {};

//       return {
//         b1: previousData.b1 !== data.b1,
//         b2: previousData.b2 !== data.b2,
//         b3: previousData.b3 !== data.b3,
//         l1: previousData.l1 !== data.l1,
//         l2: previousData.l2 !== data.l2,
//         l3: previousData.l3 !== data.l3,
//       };
//     };
//   }, [previousOddData]);

//   // Memoized calculation of the highlighted cells
//   const calculateHighlightedCells = useMemo(() => {
//     return matchOdds && matchOdds?.oddDatas
//       ? matchOdds.oddDatas.map((data, index) => compareOdds(data, index))
//       : [];
//   }, [matchOdds, compareOdds]);


//   const updateLatestBetData = useCallback(() => {
//     if (latestBetData && matchOdds?.oddDatas) {
//       const currentOdds = matchOdds.oddDatas.find(
//         (data) => data.sid === latestBetData.sid
//       );

//       if (
//         (!currentOdds || currentOdds.matchOdd !== latestBetDataRef.current.matchOdd) &&
//         betData.oddType === "match_odds"
//       ) {
//         // Only update if matchOdd has changed
//         setLatestBetData((prev) => ({
//           ...prev,
//           matchOdd: currentOdds?.[latestBetData?.matchOddVariant],
//         }));
//       }
//     }
//   }, [matchOdds, latestBetData, betData, setLatestBetData]);

//   // UseEffect for updating bet data when matchOdds change
//   useEffect(() => {
//     updateLatestBetData();
//   }, [matchOdds, updateLatestBetData])

//   useEffect(() => {
//     if (matchOdds?.oddDatas) {
//       const newHighlightedCells = calculateHighlightedCells;
//       setHighlightedCells(newHighlightedCells);

//       // Update the ref with the new complete dataset
//       previousDataRef.current = matchOdds.oddDatas.slice(); // Clone to avoid mutation
//     } else {
//       setHighlightedCells([]);
//       previousDataRef.current = [];
//     }
//   }, [matchOdds, calculateHighlightedCells]);



//   // website settings
//   const { baseUrl, whiteListData, isLoading, error } = useWhiteListData();

//   return (
//     <div className="w-full relative">
//       <div className="bg-primaryBackground py-1 md:py-2 px-2 text-sm font-semibold md:mt-1 text-white flex justify-between">
//         {marketName}
//       </div>
//       <div>
//         <div className="bg-gray-200 w-full">
//           <table className="w-full">
//             <thead>
//               <tr>
//                 <td className="text-xs font-bold text-primaryBackground90 pl-2 md:w-72 whitespace-nowrap">
//                   Min:100.0 Max: 1L
//                 </td>
//                 <td>
//                   <div className="w-10 md:w-16"></div>
//                 </td>
//                 <td>
//                   <div className="w-10 md:w-16"></div>
//                 </td>
//                 <td className="flex justify-end">
//                   <div className="text-center text-sm md:text-base py-1 bg-[#72BBEF] font-semibold w-12 md:w-16">
//                     {whiteListData?.whiteListData?.sportsSettings?.oddsName
//                       ?.matchOdd?.[0] ?? "Back"}
//                   </div>
//                 </td>
//                 <td>
//                   <div className="text-center text-sm md:text-base py-1 bg-[#FAA9BA] font-semibold w-12 md:w-16">
//                     {whiteListData?.whiteListData?.sportsSettings?.oddsName
//                       ?.matchOdd?.[1] ?? "Lay"}
//                   </div>
//                 </td>
//                 <td>
//                   <div className="w-10 md:w-16"></div>
//                 </td>
//                 <td>
//                   <div className="w-10 md:w-16"></div>
//                 </td>
//               </tr>
//             </thead>
//             <tbody>
//               {matchOdds?.oddDatas?.map((data, index) => (
//                 <>
//                   <tr
//                     className="border-b border-t border-gray-400 relative"
//                     key={index}
//                   >
//                     <td className="font-bold pl-2 max-w-[80px] md:max-w-full text-sm md:text-sm">
//                       <div className="flex flex-col">
//                         <span className="truncate whitespace-nowrap">
//                           {data?.rname !== ""
//                             ? data?.rname
//                             : gameName?.split(/ v | - /)[index]}
//                         </span>
//                         {/* Profit/Loss ------------------>>>>>>>>>>> */}
//                         {
//                           <div
//                             className={
//                               placeBet && betData.stake > 0
//                                 ? betData?.oddType === "match_odds"
//                                   ? betData?.betName === data?.rname
//                                     ? betData?.oddCategory === "Back"
//                                       ? "text-green-600 me-2"
//                                       : "text-red-600 me-2"
//                                     : betData?.oddCategory === "Back"
//                                       ? "text-red-600 me-2"
//                                       : "text-green-600 me-2"
//                                   : "text-black me-2"
//                                 : (() => {
//                                   const totalValue =
//                                     myCurrentBets?.currentBets
//                                       ?.filter(
//                                         (doc) =>
//                                           doc.currentBet.oddType ==
//                                           "match_odds" &&
//                                           doc.exposure.isPreviousExposure ==
//                                           false
//                                       )
//                                       ?.sort(
//                                         (a, b) =>
//                                           new Date(b.createdAt) -
//                                           new Date(a.createdAt)
//                                       )?.[0];
//                                   return Number(
//                                     totalValue?.currentBet?.otherInfo?.[
//                                     data.rname
//                                     ]
//                                   ) >= 0
//                                     ? "text-green-600"
//                                     : "text-red-600";
//                                 })()
//                             }
//                           >
//                             {placeBet && betData.stake > 0
//                               ? betData?.oddType === "match_odds"
//                                 ? betData?.betName === data?.rname
//                                   ? betData?.oddCategory === "Back"
//                                     ? betData?.profit !== undefined &&
//                                       !isNaN(betData?.profit)
//                                       ? `+ ${Number(betData?.profit).toFixed(
//                                         0
//                                       )}`
//                                       : null
//                                     : betData?.loss !== undefined &&
//                                       !isNaN(betData?.loss)
//                                       ? `- ${Number(betData?.loss).toFixed(0)}`
//                                       : null
//                                   : betData?.oddCategory === "Back"
//                                     ? betData?.loss !== undefined &&
//                                       !isNaN(betData?.loss)
//                                       ? `- ${Number(betData?.loss).toFixed(0)}`
//                                       : null
//                                     : betData?.profit !== undefined &&
//                                       !isNaN(betData?.profit)
//                                       ? `+ ${Number(betData?.profit).toFixed(0)}`
//                                       : null
//                                 : null
//                               : (() => {
//                                 const totalValue = myCurrentBets?.currentBets
//                                   ?.filter(
//                                     (doc) =>
//                                       doc.currentBet.oddType ==
//                                       "match_odds" &&
//                                       doc.exposure.isPreviousExposure == false
//                                   )
//                                   ?.sort(
//                                     (a, b) =>
//                                       new Date(b.createdAt) -
//                                       new Date(a.createdAt)
//                                   )?.[0];
//                                 return totalValue?.currentBet?.otherInfo?.[
//                                   data.rname
//                                 ]?.toFixed(0);
//                               })()}
//                           </div>
//                         }
//                         {/* <<<<<<<-------------   Profit/Loss */}
//                       </div>
//                     </td>

//                     <td colSpan="6" className="relative p-0">
//                       {[
//                         "CLOSED",
//                         "SUSPENDED",
//                         "Starting Soon.",
//                         "Ball Running",
//                         "LOSER",
//                         "WINNER",
//                         "THE DRAW",
//                       ].includes(data?.status || matchOdds?.status) && (
//                           <div className="absolute uppercase inset-0 bg-gray-700 text-[#ff0000] font-bold text-center opacity-95 flex items-center justify-center z-10 h-full text-sm">
//                             {data?.status}
//                           </div>
//                         )}
//                       <div className="flex">
//                         {whiteListData?.whiteListData?.sportsSettings?.oddsName?.matchOddOptions?.[0]?.map(
//                           (key, cellIndex) => (
//                             <div
//                               key={key}
//                               className={`text-center bg-[#72BBEF] border w-full cursor-pointer ${highlightedCells[index]?.[key]
//                                   ? "bg-yellow-300"
//                                   : ""
//                                 }`}
//                               onClick={() => {
//                                 if (Number(data[key]) > 0) {
//                                   setPlaceBet(true);
//                                   const newBetData = {
//                                     betName: data?.rname,
//                                     boxColor: "bg-[#72BBEF]",
//                                     matchOddVariant: key,
//                                     matchOdd: data[key],
//                                     stake: 0,
//                                     sid: data?.sid,
//                                     mid: mid,
//                                     oddType: "match_odds",
//                                     oddCategory: "Back",
//                                   };
//                                   setBetData(newBetData);
//                                   setLatestBetData(newBetData);
//                                 }
//                               }}
//                             >
//                               <span className="font-bold text-sm md:text-base">
//                                 {data[key]}
//                               </span>
//                               <br />
//                               <span className="text-xs md:text-xs text-gray-600 hidden md:block">
//                                 {data[`bs${cellIndex}`]}
//                               </span>
//                               <span className="text-xs md:text-xs text-gray-600 block md:hidden">
//                                 {(data[`bs${cellIndex + 1}`] / 1000)
//                                   .toFixed(1)
//                                   .replace(/\.0$/, "") + "k"}
//                               </span>
//                             </div>
//                           )
//                         )}
//                         {whiteListData?.whiteListData?.sportsSettings?.oddsName?.matchOddOptions?.[1]?.map(
//                           (key, cellIndex) => (
//                             <div
//                               key={key}
//                               className={`text-center bg-[#FAA9BA] border w-full cursor-pointer ${highlightedCells[index]?.[key]
//                                   ? "bg-yellow-300"
//                                   : ""
//                                 }`}
//                               onClick={() => {
//                                 if (Number(data[key]) > 0) {
//                                   setPlaceBet(true);
//                                   const newBetData = {
//                                     betName: data?.rname,
//                                     boxColor: "bg-[#FAA9BA]",
//                                     matchOddVariant: key,
//                                     matchOdd: data[key],
//                                     stake: 0,
//                                     sid: data?.sid,
//                                     mid: mid,
//                                     oddType: "match_odds",
//                                     oddCategory: "Lay",
//                                   };
//                                   setBetData(newBetData);
//                                   setLatestBetData(newBetData);
//                                 }
//                               }}
//                             >
//                               <span className="font-bold text-sm md:text-base">
//                                 {data[key]}
//                               </span>
//                               <br />
//                               <span className="text-xs md:text-xs text-gray-600 hidden md:block">
//                                 {data[`ls${cellIndex + 1}`]}
//                               </span>
//                               <span className="text-xs md:text-xs text-gray-600 block md:hidden">
//                                 {(data[`ls${cellIndex + 1}`] / 1000)
//                                   .toFixed(1)
//                                   .replace(/\.0$/, "") + "k"}
//                               </span>
//                             </div>
//                           )
//                         )}
//                       </div>
//                     </td>
//                   </tr>
//                   {data.remark != "" &&
//                     data.remark != null &&
//                     data.remark != undefined && (
//                       <tr key={index}>
//                         <td
//                           colSpan="8"
//                           className="p-0 text-sky-600 text-sm font-bold"
//                         >
//                           <marquee>{data?.remark}</marquee>
//                         </td>
//                       </tr>
//                     )}
//                 </>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default MatchOdds;
