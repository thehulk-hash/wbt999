import React, { useContext, useEffect, useRef, useState } from "react";
import { PlaceBetUseContext } from "../../Context/placeBetContext";
import useWhiteListData from "../../hook/useWhiteListData";

const BookMakerOdds = ({ bookMakerOdds, myCurrentBets, gameName, mid ,marketName}) => {
  const {
    placeBet,
    setPlaceBet,
    betData,
    setBetData,
    latestBetData,
    setLatestBetData,
    setActiveMarketId
  } = useContext(PlaceBetUseContext);

  // website settings
  const { baseUrl, whiteListData, isLoading, error } = useWhiteListData();

  // Local state for odds
  const [odds, setOdds] = useState([]);

  useEffect(() => {
    if (!bookMakerOdds?.oddDatas) return;
    setOdds(bookMakerOdds.oddDatas);
  }, [bookMakerOdds]);

  return (
    <div className="w-full bg-white main_div p-0">
      {/* Header Section */}
      <div className="market_type_row rounded-0">
        <div className="d-flex align-items-center fs-12 text-white font-semibold">
         {marketName} &nbsp; 
          <span className="fs-11 text-white/90">
            Min : 100 | Max : 100000
          </span>
        </div>
      </div>

      {/* Column Headers */}
      <div className="d-flex w-100 run_mod_color ">
        <div className="w-40 text-center fw-bold div_runer ">
          RUNNER
        </div>
        <div className="d-flex w-30">
          <div className="w-50 text-center fw-bold div_runer">
            {whiteListData?.whiteListData?.sportsSettings?.oddsName?.bookMakerOdd?.[0] ?? "LAGAI"}
          </div>
          <div className="w-50 text-center fw-bold div_runer">
            {whiteListData?.whiteListData?.sportsSettings?.oddsName?.bookMakerOdd?.[1] ?? "KHAI"}
          </div>
        </div>
        <div className="w-27 text-center fw-bold div_runer">
          POSITION
        </div>
      </div>

      {/* Odds Rows */}
      {odds?.map((data, index) => (
        <div 
          key={index} 
          className={`d-flex w-100  relative ${
            data.oddChanged ? "bg-yellow-50 transition-colors duration-500" : ""
          } ${index % 2 === 0 ? "bg-white" : "bg-gray-50"}`}
        >
          {/* Runner Name */}
          <div className="w-40 run_name bg-white">
            <span className="font-semibold text-sm text-gray-800 uppercase">
              {data?.rname !== ""
                ? data?.rname
                : gameName?.split(/ v | - /)[index]}
            </span>
          </div>

          {/* Odds Boxes */}
          <div className="d-flex w-30 position-relative">
            {/* Back/Lagai Odds */}
            <div
              className={`w-50 lagai_box_color ${
                data.oddChanged ? "animate-pulse" : ""
              } ${Number(data?.b1) > 0 ? "hover:bg-[#5ca8e0]" : "bg-gray-300 cursor-not-allowed"}`}
              style={{ backgroundColor: Number(data?.b1) > 0 ? "#72BBEF" : "#CBD5E0" }}
              onClick={(e) => {
                e.preventDefault();
                if (Number(data?.b1) > 0) {
                  setPlaceBet(true);
                  setBetData({
                    betName: data?.rname,
                    boxColor: "bg-[#72BBEF]",
                    matchOddVariant: "b1",
                    matchOdd: data?.b1,
                    stake: 0,
                    sid: data?.sid,
                    mid: mid,
                    oddType: "bookmaker_markets",
                    oddCategory: "Back",
                    status: data?.status,
                  });
                  setActiveMarketId(mid);
                }
              }}
            >
              <div className="text-white ">
                {data?.b1 || "0"}
              </div>
              {/* <div className="text-xs text-white/80">
                {data?.bs1 || "0"}
              </div> */}
            </div>

            {/* Lay/Khai Odds */}
            <div
              className={`w-50 khai_box_color ${
                data.oddChanged ? "animate-pulse" : ""
              } ${Number(data?.l1) > 0 ? "hover:bg-[#e897a8]" : "bg-gray-300 cursor-not-allowed"}`}
              style={{ backgroundColor: Number(data?.l1) > 0 ? "#FAA9BA" : "#CBD5E0" }}
              onClick={(e) => {
                e.preventDefault();
                if (Number(data?.l1) > 0) {
                  setPlaceBet(true);
                  setBetData({
                    betName: data?.rname,
                    boxColor: "bg-[#FAA9BA]",
                    matchOddVariant: "l1",
                    matchOdd: data?.l1,
                    stake: 0,
                    sid: data?.sid,
                    oddType: "bookmaker_markets",
                    mid: mid,
                    oddCategory: "Lay",
                    status: data?.status,
                  });
                 setActiveMarketId(mid); 
                }
              }}
            >
              <div className=" text-white  ">
                {data?.l1 || "0"}
              </div>
              {/* <div className="text-xs text-white/80">
                {data?.ls1 || "0"}
              </div> */}
            </div>

            {/* Suspended/Closed Overlay */}
            {[
              "CLOSED",
              "SUSPENDED",
              "Starting Soon.",
              "Ball Running",
              "LOSER",
              "WINNER",
              "THE DRAW",
            ].includes(data?.status || bookMakerOdds?.status) && (
              <div className="absolute inset-0 bg-gray-700 text-red-500 font-bold text-center opacity-95 flex items-center justify-center z-10 text-xs uppercase">
                {data?.status}
              </div>
            )}
          </div>

          {/* Position P/L */}
          <div className="w-27 run_name text-center bg-white">
            <div
              className={`font-semibold text-sm ${
                placeBet && betData.stake > 0
                  ? betData?.oddType === "bookmaker_markets"
                    ? betData?.betName === data?.rname
                      ? betData?.oddCategory === "Back"
                        ? "text-green-600"
                        : "text-red-600"
                      : betData?.oddCategory === "Back"
                      ? "text-red-600"
                      : "text-green-600"
                    : "text-gray-600"
                  : (() => {
                      const totalValue = myCurrentBets?.currentBets
                        ?.filter(
                          (doc) =>
                            doc.currentBet.oddType === "bookmaker_markets" &&
                            doc.exposure.isPreviousExposure === false
                        )
                        ?.sort(
                          (a, b) =>
                            new Date(b.createdAt) - new Date(a.createdAt)
                        )?.[0];
                      return Number(
                        totalValue?.currentBet?.otherInfo?.[data.rname]
                      ) >= 0
                        ? "text-green-600"
                        : "text-red-600";
                    })()
              }`}
            >
              {placeBet && betData.stake > 0
                ? betData?.oddType === "bookmaker_markets"
                  ? betData?.betName === data?.rname
                    ? betData?.oddCategory === "Back"
                      ? betData?.profit !== undefined &&
                        !isNaN(betData?.profit)
                        ? `+${Number(betData.profit).toFixed(0)}`
                        : "0.00"
                      : betData?.loss !== undefined &&
                        !isNaN(betData?.loss)
                      ? `-${Number(betData.loss).toFixed(0)}`
                      : "0.00"
                    : betData?.oddCategory === "Back"
                    ? betData?.loss !== undefined &&
                      !isNaN(betData?.loss)
                      ? `-${Number(betData.loss).toFixed(0)}`
                      : "0.00"
                    : betData?.profit !== undefined &&
                      !isNaN(betData?.profit)
                    ? `+${Number(betData.profit).toFixed(0)}`
                    : "0.00"
                  : "0.00"
                : (() => {
                    const totalValue = myCurrentBets?.currentBets
                      ?.filter(
                        (doc) =>
                          doc.currentBet.oddType === "        " &&
                          doc.exposure.isPreviousExposure === false
                      )
                      ?.sort(
                        (a, b) =>
                          new Date(b.createdAt) - new Date(a.createdAt)
                      )?.[0];
                    return totalValue?.currentBet?.otherInfo?.[
                      data.rname
                    ]?.toFixed(2) || "0.00";
                  })()}
            </div>    
          </div>
        </div>
      ))}
      {/* Remark Marquee */}
      {odds?.some(data => data.remark) && (
        <div className="w-full bg-blue-50 border-t border-blue-200">
          <marquee className="text-sky-600 text-xs font-semibold py-1 px-3">
            {odds.find(data => data.remark)?.remark}
          </marquee>
        </div>
      )}
    </div>
  );
};

export default BookMakerOdds;


// import React, { useContext, useEffect, useRef, useState } from "react";
// import { PlaceBetUseContext } from "../../Context/placeBetContext";
// import useWhiteListData from "../../hook/useWhiteListData";

// const BookMakerOdds = ({ bookMakerOdds, myCurrentBets, gameName, mid }) => {
//   const {
//     placeBet,
//     setPlaceBet,
//     betData,
//     setBetData,
//     latestBetData,
//     setLatestBetData,
//   } = useContext(PlaceBetUseContext);

//   // website settings
//   const { baseUrl, whiteListData, isLoading, error } = useWhiteListData();

//   // Local state for odds
//   const [odds, setOdds] = useState([]);

//   useEffect(() => {
//     if (!bookMakerOdds?.oddDatas) return;
//     setOdds(bookMakerOdds.oddDatas);
//   }, [bookMakerOdds]);

//   return (
//     <div className="w-full">
//       <div className="bg-gradient-to-r select-none from-primaryBackground from-10% to-primaryBackground90 py-1 px-2 font-semibold mt-1 flex justify-between text-white">
//         Bookmaker
//       </div>
//       <div className="flex gap-0 flex-col md:flex-row md:gap-4 border">
//         <table className="w-full">
//           <thead>
//             <tr>
//               <td className="text-xs font-bold text-primaryBackground90 pl-2 md:w-16">
//                 Min:100.0 Max: 1L
//               </td>
//               <td>
//                 <div className="text-center text-sm md:text-base py-2 bg-[#72BBEF] font-semibold w-16">
//                   {whiteListData?.whiteListData?.sportsSettings?.oddsName
//                     ?.bookMakerOdd?.[0] ?? "Back"}
//                 </div>
//               </td>
//               <td>
//                 <div className="text-center text-sm md:text-base py-2 bg-[#FAA9BA] font-semibold w-16">
//                   {whiteListData?.whiteListData?.sportsSettings?.oddsName
//                     ?.bookMakerOdd?.[1] ?? "Lay"}
//                 </div>
//               </td>
//             </tr>
//           </thead>
//           <tbody>
//             {odds?.map((data, index) => (
//               <React.Fragment key={index}>
//                 <tr
//                   className={`border-b border-t border-gray-400 relative ${
//                     data.oddChanged
//                       ? "bg-yellow-100 transition-colors duration-500"
//                       : ""
//                   }`}
//                 >
//                   <td className="font-bold pl-2 w-full text-sm md:text-sm uppercase">
//                     {data?.rname !== ""
//                       ? data?.rname
//                       : gameName?.split(/ v | - /)[index]}
//                     {/* Profit/Loss */}
//                     <div
//                       className={
//                         placeBet && betData.stake > 0
//                           ? betData?.oddType === "bookmaker"
//                             ? betData?.betName === data?.rname
//                               ? betData?.oddCategory === "Back"
//                                 ? "text-green-600"
//                                 : "text-red-600"
//                               : betData?.oddCategory === "Back"
//                               ? "text-red-600"
//                               : "text-green-600"
//                             : "text-black"
//                           : (() => {
//                               const totalValue = myCurrentBets?.currentBets
//                                 ?.filter(
//                                   (doc) =>
//                                     doc.currentBet.oddType === "bookmaker" &&
//                                     doc.exposure.isPreviousExposure === false
//                                 )
//                                 ?.sort(
//                                   (a, b) =>
//                                     new Date(b.createdAt) -
//                                     new Date(a.createdAt)
//                                 )?.[0];
//                               return Number(
//                                 totalValue?.currentBet?.otherInfo?.[data.rname]
//                               ) >= 0
//                                 ? "text-green-600"
//                                 : "text-red-600";
//                             })()
//                       }
//                     >
//                       {placeBet && betData.stake > 0
//                         ? betData?.oddType === "bookmaker"
//                           ? betData?.betName === data?.rname
//                             ? betData?.oddCategory === "Back"
//                               ? betData?.profit !== undefined &&
//                                 !isNaN(betData?.profit)
//                                 ? `+ ${Number(betData.profit).toFixed(0)}`
//                                 : null
//                               : betData?.loss !== undefined &&
//                                 !isNaN(betData?.loss)
//                               ? `- ${Number(betData.loss).toFixed(0)}`
//                               : null
//                             : betData?.oddCategory === "Back"
//                             ? betData?.loss !== undefined &&
//                               !isNaN(betData?.loss)
//                               ? `- ${Number(betData.loss).toFixed(0)}`
//                               : null
//                             : betData?.profit !== undefined &&
//                               !isNaN(betData?.profit)
//                             ? `+ ${Number(betData.profit).toFixed(0)}`
//                             : null
//                           : null
//                         : (() => {
//                             const totalValue = myCurrentBets?.currentBets
//                               ?.filter(
//                                 (doc) =>
//                                   doc.currentBet.oddType === "bookmaker" &&
//                                   doc.exposure.isPreviousExposure === false
//                               )
//                               ?.sort(
//                                 (a, b) =>
//                                   new Date(b.createdAt) - new Date(a.createdAt)
//                               )?.[0];
//                             return totalValue?.currentBet?.otherInfo?.[
//                               data.rname
//                             ]?.toFixed(0);
//                           })()}
//                     </div>
//                   </td>
//                   <td colSpan="3" className="relative p-0">
//                     {[
//                       "CLOSED",
//                       "SUSPENDED",
//                       "Starting Soon.",
//                       "Ball Running",
//                       "LOSER",
//                       "WINNER",
//                       "THE DRAW",
//                     ].includes(data?.status || bookMakerOdds?.status) && (
//                       <div className="absolute uppercase inset-0 bg-gray-700 text-[#ff0000] font-bold text-center opacity-95 flex items-center justify-center z-10 h-full text-sm">
//                         {data?.status}
//                       </div>
//                     )}
//                     <div className="flex">
//                       <div
//                         className={`text-center bg-[#72BBEF] border w-full cursor-pointer ${
//                           data.oddChanged ? "animate-pulse" : ""
//                         }`}
//                         onClick={(e) => {
//                           e.preventDefault();
//                           if (Number(data?.b1) > 0) {
//                             setPlaceBet(true);
//                             setBetData({
//                               betName: data?.rname,
//                               boxColor: "bg-[#72BBEF]",
//                               matchOddVariant: "b1",
//                               matchOdd: data?.b1,
//                               stake: 0,
//                               sid: data?.sid,
//                               mid: mid,
//                               oddType: "bookmaker",
//                               oddCategory: "Back",
//                               status: data?.status,
//                             });
//                           }
//                         }}
//                       >
//                         <span className="font-bold text-sm md:text-base">
//                           {data?.b1}
//                         </span>
//                         <br />
//                         <span className="text-xs md:text-xs text-gray-600">
//                           {data?.bs1}
//                         </span>
//                       </div>
//                       <div
//                         className={`text-center bg-[#FAA9BA] border w-full cursor-pointer ${
//                           data.oddChanged ? "animate-pulse" : ""
//                         }`}
//                         onClick={(e) => {
//                           e.preventDefault();
//                           if (Number(data?.l1) > 0) {
//                             setPlaceBet(true);
//                             setBetData({
//                               betName: data?.rname,
//                               boxColor: "bg-[#FAA9BA]",
//                               matchOddVariant: "l1",
//                               matchOdd: data?.l1,
//                               stake: 0,
//                               sid: data?.sid,
//                               oddType: "bookmaker",
//                               mid: mid,
//                               oddCategory: "Lay",
//                               status: data?.status,
//                             });
//                           }
//                         }}
//                       >
//                         <span className="font-bold text-sm md:text-base">
//                           {data?.l1}
//                         </span>
//                         <br />
//                         <span className="text-xs md:text-xs text-gray-600">
//                           {data?.ls1}
//                         </span>
//                       </div>
//                     </div>
//                   </td>
//                 </tr>
//                 {data.remark && (
//                   <tr>
//                     <td
//                       colSpan="8"
//                       className="p-0 text-sky-600 text-sm font-bold"
//                     >
//                       <marquee>{data?.remark}</marquee>
//                     </td>
//                   </tr>
//                 )}
//               </React.Fragment>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default BookMakerOdds;
