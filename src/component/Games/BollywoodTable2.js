// import React, { useContext, useEffect, useRef, useState } from "react";
// import { useCookies } from "react-cookie";
// import { useQuery, useQueryClient } from "react-query";
// import { Link, useLocation } from "react-router-dom";
// import { PlaceBetUseContext } from "../../Context/placeBetContext";
// import { casinoIndividualResult } from "../../helpers/casino";
// import useCountdown from "../../hook/useCountdown";
// import HeaderTab from "../common/HeaderTab";
// import Header from "../common/Header";
// import CardsUi from "../common/CardsUi";
// import cardsData, {
//   cardShapeForAndarBahar,
//   cardVariant,
// } from "../../assets/cards/data";
// import Timer from "../common/Timer";
// import PlaceBet from "../common/PlaceBet";
// import { getMyCurrentCasinoBets } from "../../helpers/currentBet";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { faLock } from "@fortawesome/free-solid-svg-icons";
// import CasinoMobileBetPopup from "../../PopUps/CasinoMobileBetPopup";
// import CasinoBetPopup from "../../PopUps/CasinoBetPopup";
// import Frame from "../common/Frame";
// import useScrollFixed from "../../hook/useFixed";
// import cricketBall from "../../assets/Cricket_ball.svg";
// import { getMyCasinoBetHistory } from "../../helpers/betHistory";
// import useFilterIndividualBetHistory from "../../hook/useFilterIndividualBetHistory";
// import IndividualBetHistoryTable from "../common/IndividualBetHistoryTable";
// import { getBollywoodTableGameData } from "../../helpers/IndividualGameDataHelper";
// import { decodedTokenData, signout } from "../../helpers/auth";
// import { calculateCasinoRate } from "../../utils/casinoRate";

// const BollywoodTable2 = ({
//   myCurrentCasinoBets,
//   refetchCurrentBets,
//   refetchCasinoBetHistory,
//   CasinoBetHistory,
//   casinoSpecialPermission,
//   casinoData,
// }) => {
//   const [cookies, setCookie, removeCookie] = useCookies(["user"]);

//   // Decode token safely
//   const { userId } = cookies.user ? decodedTokenData(cookies) || {} : {};

//   const location = useLocation();
//   const item = location.state?.item;

//   const queryClient = useQueryClient();

//   const [Countdown, setCountdown] = useState(0);

//   const {
//     placeBet,
//     setPlaceBet,
//     betData,
//     setBetData,
//     latestBetData,
//     setLatestBetData,
//   } = useContext(PlaceBetUseContext);
//   const latestBetDataRef = useRef(betData); // Track the latest bet data with a ref

//   const isFixed = useScrollFixed();

//   const [cardData, setCardData] = useState([]);
//   const [individualResultData, setIndividualResultData] = useState(null);
//   const [isBetModalOpen, setIsBetModalOpen] = useState(false);
//   const [bet, setBet] = useState(false);

//   //individual bet history
//   const filteredBetHistory = useFilterIndividualBetHistory(
//     CasinoBetHistory,
//     individualResultData
//   );

//   const [resultId, setResultId] = useState(false);

//   const {
//     isLoading: isLoadingIndividualResult,
//     data: IndividualResult,
//     isSuccess: isSuccessIndividualResult,
//     refetch: refetchIndividualResult,
//   } = useQuery(
//     ["casinoIndividualResult", { cookies, resultId }],
//     () => casinoIndividualResult(cookies, resultId),
//     {
//       enabled: false,
//     }
//   );

//   if (
//     casinoData?.error === "Token has expired" ||
//     casinoData?.error === "Invalid token" ||
//     IndividualResult?.error === "Token has expired" ||
//     IndividualResult?.error === "Invalid token"
//   ) {
//     signout(userId, removeCookie, () => {
//       navigate("/sign-in");
//       return null;
//     });
//   }

//   useEffect(() => {
//     if (
//       casinoData &&
//       casinoData?.data?.data?.data &&
//       casinoData?.data?.data?.data?.status !== "error" &&
//       casinoData?.data?.data?.data?.t1?.[0]?.autotime != ""
//     ) {
//       setCountdown(
//         parseInt(casinoData?.data?.data?.data?.t1?.[0]?.autotime || 0)
//       );
//       setCardData(casinoData?.data?.data?.data?.t1?.[0]);
//     }
//   }, [casinoData]);

//   const handleCountdownEnd = () => {
//     queryClient.invalidateQueries([
//       "casinoGameOdds",
//       { cookies, slug: item?.slug },
//     ]);

//     refetchCurrentBets();

//     refetchCasinoBetHistory();

//     queryClient.invalidateQueries([
//       "casinoGameTopTenResult",
//       { cookies, slug: item?.slug },
//     ]);
//   };

//   const { remainingTime, endTime } = useCountdown(
//     Countdown,
//     handleCountdownEnd
//   );

//   if (
//     remainingTime == 35 ||
//     remainingTime == 30 ||
//     remainingTime == 20 ||
//     remainingTime == 25 ||
//     remainingTime == 15 ||
//     remainingTime == 10
//   ) {
//     queryClient.invalidateQueries([
//       "casinoGameOdds",
//       { cookies, slug: item?.slug },
//     ]);
//     queryClient.invalidateQueries([
//       "casinoGameTopTenResult",
//       { cookies, slug: item?.slug },
//     ]);
//     refetchCurrentBets();
//     refetchCasinoBetHistory();
//   }

//   const getResultText = (result) => {
//     switch (result) {
//       case "1":
//         return "A";
//       case "2":
//         return "B";
//       case "3":
//         return "C";
//       case "4":
//         return "D";
//       case "5":
//         return "E";
//       case "6":
//         return "F";
//     }
//   };

//   // result modal
//   const [isModalOpen, setIsModalOpen] = useState(false);

//   const calculateProfitLoss = (currentBets, item, sids) => {
//     let totalProfitLoss = 0;

//     currentBets?.currentCasinoBets?.forEach((bet, index) => {
//       const { oddCategory, profit, loss, sid } = bet?.currentBet;

//       const adjustment =
//         oddCategory === "Back" ? Number(profit) : -Number(loss);

//       if (sids.includes(sid)) {
//         if (sid === item?.sid || sid === item?.sectionId) {
//           totalProfitLoss += adjustment;
//         } else {
//           totalProfitLoss -=
//             oddCategory === "Back" ? Number(loss) : -Number(profit);
//         }
//       }
//     });

//     return (
//       <span
//         className={`${
//           totalProfitLoss > 0 ? "text-green-800" : "text-red-500"
//         } mr-6`}
//       >
//         {totalProfitLoss === 0 ? null : totalProfitLoss.toFixed(0)}
//       </span>
//     );
//   };

//   //individual game data
//   const individualResultDesc = getBollywoodTableGameData(
//     individualResultData?.desc
//   );

//   useEffect(() => {
//     if (latestBetData && casinoData?.data?.data?.data?.t2) {
//       const currentOdds = casinoData?.data?.data?.data?.t2.find(
//         (data) => data.sid || data.sectionId === latestBetData.sid
//       );

//       // Check if matchOdd has changed and prevent unnecessary updates
//       if (
//         currentOdds &&
//         currentOdds.matchOdd !== latestBetDataRef.current.matchOdd &&
//         betData.oddType === "casino_odds"
//       ) {
//         // Avoid updating if already suspended or matchOdd has not changed
//         if (remainingTime <= 4) {
//           setLatestBetData((prev) => ({
//             ...prev,
//             matchOdd: "SUSPENDED",
//           }));
//         }
//         if (latestBetData.mid != currentOdds.mid) {
//           setPlaceBet(false);
//         }
//       }
//     }
//   }, [remainingTime]); // Add the necessary dependencies

//   return (
//     <>
//       <div className="block md:hidden">
//         <Header
//           gameName={item?.gameName}
//           min={casinoData?.data?.data?.data?.t2?.[0]?.min}
//           max={casinoData?.data?.data?.data?.t2?.[0]?.max}
//           mid={cardData?.mid}
//         />
//       </div>
//       <HeaderTab
//         bet={bet}
//         setBet={setBet}
//         mid={cardData?.mid}
//         myCurrentCasinoBets={myCurrentCasinoBets}
//       />
//       {!bet && (
//         <div className="flex relative w-full h-full">
//           <div className="center-container">
//             <div className="">
//               <Header
//                 gameName={item?.gameName}
//                 min={casinoData?.data?.data?.data?.t2?.[0]?.min}
//                 max={casinoData?.data?.data?.data?.t2?.[0]?.max}
//                 mid={cardData?.mid}
//               />
//             </div>
//             <div className="casino-video">
//               <Frame item={item} />

//               {/* card */}

//               <div className="absolute top-0 left-1">
//                 <h4 className="text-white text-xs md:text-sm my-0 font-semibold uppercase">
//                   card
//                 </h4>
//                 {cardsData && cardsData.find((i) => i.code == cardData?.C1) && (
//                   <img
//                     src={cardsData.find((i) => i.code == cardData?.C1).image}
//                     className="h-[24px] md:h-[34px] rounded-sm img-fluid"
//                     alt={cardsData.find((i) => i.code == cardData?.C1).name}
//                   />
//                 )}
//               </div>
//               {/* timer */}
//               <div className="absolute bottom-2 right-2">
//                 <Timer time={endTime} />
//               </div>
//             </div>

//             {/*odds */}
//             {Array.isArray(casinoData?.data?.data?.data?.t2) && (
//               <div className="bollywood casino-detail">
//                 <div className="casino-table">
//                   {/* Top Section - A to F Movies */}
//                   <div className="casino-table-box">
//                     {casinoData?.data?.data?.data?.t2
//                       ?.slice(0, 6)
//                       ?.map((item, index) => (
//                         <div className="casino-odd-box-container" key={index}>
//                           <div className="casino-nation-name">
//                             {String.fromCharCode(65 + index)}.{item?.nat}
//                             {calculateProfitLoss(myCurrentCasinoBets, item, [
//                               "1",
//                               "2",
//                               "3",
//                               "4",
//                               "5",
//                               "6",
//                             ])}
//                             <div className="casino-nation-book md:hidden" />
//                           </div>
//                           {remainingTime <= 3 ||
//                           item.gstatus === "SUSPENDED" ? (
//                             <>
//                               <div className="casino-odds-box back suspended-box">
//                                 <span className="casino-odds">0</span>
//                               </div>
//                               <div className="casino-odds-box lay suspended-box">
//                                 <span className="casino-odds">0</span>
//                               </div>
//                             </>
//                           ) : (
//                             <>
//                               <div
//                                 className="casino-odds-box back cursor-pointer hover:bg-blue-400"
//                                 onClick={(e) => {
//                                   setPlaceBet(true);
//                                   const newBetData = {
//                                     betName: item?.nat,
//                                     boxColor: "bg-[#72bbef]",
//                                     matchOdd: item?.b1,
//                                     stake: 0,
//                                     mid: cardData?.mid,
//                                     sid: item?.sid,
//                                     oddType: "casino_odds",
//                                     oddCategory: "Back",
//                                   };
//                                   setBetData(newBetData);
//                                   setLatestBetData(newBetData);
//                                 }}
//                               >
//                                 <span className="casino-odds">{item.b1}</span>
//                               </div>
//                               <div
//                                 className="casino-odds-box lay cursor-pointer hover:bg-red-400"
//                                 onClick={(e) => {
//                                   setPlaceBet(true);
//                                   const newBetData = {
//                                     betName: item?.nat,
//                                     boxColor: "bg-[#FAA9BA]",
//                                     matchOdd: item?.l1,
//                                     stake: 0,
//                                     mid: cardData?.mid,
//                                     sid: item?.sid,
//                                     oddType: "casino_odds",
//                                     oddCategory: "Lay",
//                                   };
//                                   setBetData(newBetData);
//                                   setLatestBetData(newBetData);
//                                 }}
//                               >
//                                 <span className="casino-odds">{item.l1}</span>
//                               </div>
//                             </>
//                           )}
//                           <div className="casino-nation-book text-center hidden md:block w-full">
//                             <span className="text-red-600 text-xs font-bold">
//                               {(() => {
//                                 return (
//                                   myCurrentCasinoBets?.currentCasinoBets
//                                     ?.filter(
//                                       (doc) =>
//                                         doc.currentBet.mid == cardData?.mid
//                                     )
//                                     ?.filter(
//                                       (doc) =>
//                                         doc.currentBet.oddType ===
//                                           "casino_odds" &&
//                                         doc.currentBet.sid === item?.sid
//                                     )
//                                     .sort(
//                                       (a, b) =>
//                                         new Date(b.createdAt) -
//                                         new Date(a.createdAt)
//                                     )?.[0]?.currentBet?.otherInfo
//                                     ?.newExposure || null
//                                 );
//                               })()}
//                             </span>
//                           </div>
//                         </div>
//                       ))}
//                   </div>

//                   {/* Middle Section - Odd & Movie Types */}
//                   <div className="casino-table-box mt-3">
//                     <div className="casino-table-left-box left-odd-box">
//                       {casinoData?.data?.data?.data?.t2
//                         ?.filter((v) => v.nat.includes("Odd"))
//                         ?.map((item, index) => (
//                           <div className="casino-odd-box-container" key={index}>
//                             <div className="casino-nation-name">
//                               {item.nat}
//                               <div className="casino-nation-book text-red-500 md:hidden" />
//                             </div>
//                             {remainingTime <= 3 ||
//                             item.gstatus === "SUSPENDED" ? (
//                               <>
//                                 <div className="casino-odds-box back suspended-box">
//                                   <span className="casino-odds">0</span>
//                                 </div>
//                                 <div className="casino-odds-box lay suspended-box">
//                                   <span className="casino-odds">0</span>
//                                 </div>
//                               </>
//                             ) : (
//                               <>
//                                 <div
//                                   className="casino-odds-box back cursor-pointer hover:bg-blue-400"
//                                   onClick={(e) => {
//                                     setPlaceBet(true);
//                                     const newBetData = {
//                                       betName: item?.nat,
//                                       boxColor: "bg-[#72bbef]",
//                                       matchOdd: item?.b1,
//                                       stake: 0,
//                                       mid: cardData?.mid,
//                                       sid: item?.sid,
//                                       oddType: "casino_odds",
//                                       oddCategory: "Back",
//                                     };
//                                     setBetData(newBetData);
//                                     setLatestBetData(newBetData);
//                                   }}
//                                 >
//                                   <span className="casino-odds">{item.b1}</span>
//                                 </div>
//                                 <div
//                                   className="casino-odds-box lay cursor-pointer hover:bg-red-400"
//                                   onClick={(e) => {
//                                     setPlaceBet(true);
//                                     const newBetData = {
//                                       betName: item?.nat,
//                                       boxColor: "bg-[#FAA9BA]",
//                                       matchOdd: item?.l1,
//                                       stake: 0,
//                                       mid: cardData?.mid,
//                                       sid: item?.sid,
//                                       oddType: "casino_odds",
//                                       oddCategory: "Lay",
//                                     };
//                                     setBetData(newBetData);
//                                     setLatestBetData(newBetData);
//                                   }}
//                                 >
//                                   <span className="casino-odds">{item.l1}</span>
//                                 </div>
//                               </>
//                             )}
//                             <div className="casino-nation-book text-center hidden md:block w-full">
//                               <span className="text-red-600 text-xs font-bold">
//                                 {(() => {
//                                   return (
//                                     myCurrentCasinoBets?.currentCasinoBets
//                                       ?.filter(
//                                         (doc) =>
//                                           doc.currentBet.mid == cardData?.mid
//                                       )
//                                       ?.filter(
//                                         (doc) =>
//                                           doc.currentBet.oddType ===
//                                             "casino_odds" &&
//                                           doc.currentBet.sid === item?.sid
//                                       )
//                                       .sort(
//                                         (a, b) =>
//                                           new Date(b.createdAt) -
//                                           new Date(a.createdAt)
//                                       )?.[0]?.currentBet?.otherInfo
//                                       ?.newExposure || null
//                                   );
//                                 })()}
//                               </span>
//                             </div>
//                           </div>
//                         ))}
//                     </div>
//                     <div className="casino-table-right-box right-odd-box">
//                       {casinoData?.data?.data?.data?.t2
//                         ?.filter(
//                           (v) =>
//                             v.nat.includes("Dulhan") || v.nat.includes("Barati")
//                         )
//                         ?.map((item, index) => (
//                           <div className="aaa-odd-box" key={index}>
//                             <div className="casino-odds text-center">
//                               {remainingTime <= 3 ||
//                               item.gstatus === "SUSPENDED"
//                                 ? "0"
//                                 : item.b1}
//                             </div>
//                             {remainingTime <= 3 ||
//                             item.gstatus === "SUSPENDED" ? (
//                               <div className="casino-odds-box back casino-odds-box-theme suspended-box">
//                                 <span className="casino-odds">{item.nat}</span>
//                               </div>
//                             ) : (
//                               <div
//                                 className="casino-odds-box back casino-odds-box-theme cursor-pointer"
//                                 onClick={(e) => {
//                                   setPlaceBet(true);
//                                   const newBetData = {
//                                     betName: item?.nat,
//                                     boxColor: "bg-[#72bbef]",
//                                     matchOdd: item?.b1,
//                                     stake: 0,
//                                     mid: cardData?.mid,
//                                     sid: item?.sid,
//                                     oddType: "casino_odds",
//                                     oddCategory: "Back",
//                                   };
//                                   setBetData(newBetData);
//                                   setLatestBetData(newBetData);
//                                 }}
//                               >
//                                 <span className="casino-odds">{item.nat}</span>
//                               </div>
//                             )}
//                             <div className="casino-nation-book text-center">
//                               <span className="text-red-600 text-xs font-bold">
//                                 {(() => {
//                                   const filteredBets =
//                                     myCurrentCasinoBets?.currentCasinoBets
//                                       ?.filter(
//                                         (doc) =>
//                                           doc.currentBet.mid == cardData?.mid
//                                       )
//                                       ?.filter(
//                                         (doc) =>
//                                           doc.currentBet.oddType ===
//                                             "casino_odds" &&
//                                           doc.currentBet.sid === item?.sid
//                                       );
//                                   return filteredBets?.length
//                                     ? filteredBets.reduce(
//                                         (acc, doc) =>
//                                           acc + Number(doc.currentBet.stake),
//                                         0
//                                       ) * -1
//                                     : null;
//                                 })()}
//                               </span>
//                             </div>
//                           </div>
//                         ))}
//                     </div>
//                   </div>

//                   {/* Bottom Section - Colors & Cards */}
//                   <div className="casino-table-box mt-3">
//                     <div className="casino-table-left-box">
//                       {casinoData?.data?.data?.data?.t2
//                         ?.filter(
//                           (v) =>
//                             v.nat.includes("Black") || v.nat.includes("Red")
//                         )
//                         ?.map((item, index) => (
//                           <div className="aaa-odd-box" key={index}>
//                             <div className="casino-odds text-center">
//                               {remainingTime <= 3 ||
//                               item.gstatus === "SUSPENDED"
//                                 ? "0"
//                                 : item.b1}
//                             </div>
//                             {remainingTime <= 3 ||
//                             item.gstatus === "SUSPENDED" ? (
//                               <div className="casino-odds-box back casino-odds-box-theme suspended-box">
//                                 <div className="casino-odds">
//                                   <span className="card-icon ms-1">
//                                     <span
//                                       className={
//                                         item.nat.includes("Red")
//                                           ? "card-red"
//                                           : "card-black"
//                                       }
//                                     >
//                                       {item.nat.includes("Red") ? "{" : "}"}
//                                     </span>
//                                   </span>
//                                   <span className="card-icon ms-1">
//                                     <span
//                                       className={
//                                         item.nat.includes("Red")
//                                           ? "card-red"
//                                           : "card-black"
//                                       }
//                                     >
//                                       {item.nat.includes("Red") ? "[" : "]"}
//                                     </span>
//                                   </span>
//                                 </div>
//                               </div>
//                             ) : (
//                               <div
//                                 className="casino-odds-box back casino-odds-box-theme cursor-pointer"
//                                 onClick={(e) => {
//                                   setPlaceBet(true);
//                                   const newBetData = {
//                                     betName: item?.nat,
//                                     boxColor: "bg-[#72bbef]",
//                                     matchOdd: item?.b1,
//                                     stake: 0,
//                                     mid: cardData?.mid,
//                                     sid: item?.sid,
//                                     oddType: "casino_odds",
//                                     oddCategory: "Back",
//                                   };
//                                   setBetData(newBetData);
//                                   setLatestBetData(newBetData);
//                                 }}
//                               >
//                                 <div className="">
//                                   <img
//                                     className="h-4 my-1 inline"
//                                     src={
//                                       cardShapeForAndarBahar.filter((v) =>
//                                         v.lucky.includes(item.nat)
//                                       )[1]?.image
//                                     }
//                                     alt="card"
//                                   />
//                                   <img
//                                     className="h-4 my-1 inline"
//                                     src={
//                                       cardShapeForAndarBahar.filter((v) =>
//                                         v.lucky.includes(item.nat)
//                                       )[0]?.image
//                                     }
//                                     alt="card"
//                                   />
//                                 </div>
//                               </div>
//                             )}
//                             <div className="casino-nation-book text-center">
//                               <span className="text-red-600 text-xs font-bold">
//                                 {(() => {
//                                   const filteredBets =
//                                     myCurrentCasinoBets?.currentCasinoBets
//                                       ?.filter(
//                                         (doc) =>
//                                           doc.currentBet.mid == cardData?.mid
//                                       )
//                                       ?.filter(
//                                         (doc) =>
//                                           doc.currentBet.oddType ===
//                                             "casino_odds" &&
//                                           doc.currentBet.sid === item?.sid
//                                       );
//                                   return filteredBets?.length
//                                     ? filteredBets.reduce(
//                                         (acc, doc) =>
//                                           acc + Number(doc.currentBet.stake),
//                                         0
//                                       ) * -1
//                                     : null;
//                                 })()}
//                               </span>
//                             </div>
//                           </div>
//                         ))}
//                     </div>
//                     <div className="casino-table-right-box right-cards">
//                       <h4 className="w-full text-center mb-2">
//                         <b>
//                           {casinoData?.data?.data?.data?.t2
//                             ?.filter(
//                               (v) =>
//                                 v.nat.includes("card") || v.nat.includes("Card")
//                             )
//                             ?.map(
//                               (item, index) =>
//                                 index === 0 &&
//                                 (remainingTime <= 3 ||
//                                 item.gstatus === "SUSPENDED"
//                                   ? "0"
//                                   : item.b1)
//                             )}
//                         </b>
//                       </h4>
//                       <div className="flex justify-center gap-2">
//                         {casinoData?.data?.data?.data?.t2
//                           ?.filter(
//                             (v) =>
//                               v.nat.includes("card") || v.nat.includes("Card")
//                           )
//                           ?.map((item, index) => {
//                             const Nat = item.nat.slice(-1);
//                             const card = cardVariant.find(
//                               (v) => v.code === Nat
//                             );

//                             return (
//                               <div className="card-odd-box" key={index}>
//                                 {remainingTime <= 3 ||
//                                 item.gstatus === "SUSPENDED" ? (
//                                   <div className="suspended-box">
//                                     <img src={card?.image} alt={card?.name} />
//                                   </div>
//                                 ) : (
//                                   <div
//                                     className="cursor-pointer"
//                                     onClick={(e) => {
//                                       setPlaceBet(true);
//                                       const newBetData = {
//                                         betName: item?.nat,
//                                         boxColor: "bg-[#72bbef]",
//                                         matchOdd: item?.b1,
//                                         stake: 0,
//                                         mid: cardData?.mid,
//                                         sid: item?.sid,
//                                         oddType: "casino_odds",
//                                         oddCategory: "Back",
//                                       };
//                                       setBetData(newBetData);
//                                       setLatestBetData(newBetData);
//                                     }}
//                                   >
//                                     <img src={card?.image} alt={card?.name} />
//                                   </div>
//                                 )}
//                                 <div className="casino-nation-book">
//                                   <span className="text-red-600 text-xs font-bold">
//                                     {(() => {
//                                       const filteredBets =
//                                         myCurrentCasinoBets?.currentCasinoBets
//                                           ?.filter(
//                                             (doc) =>
//                                               doc.currentBet.mid ==
//                                               cardData?.mid
//                                           )
//                                           ?.filter(
//                                             (doc) =>
//                                               doc.currentBet.oddType ===
//                                                 "casino_odds" &&
//                                               doc.currentBet.sid === item?.sid
//                                           );
//                                       return filteredBets?.length
//                                         ? filteredBets.reduce(
//                                             (acc, doc) =>
//                                               acc +
//                                               Number(doc.currentBet.stake),
//                                             0
//                                           ) * -1
//                                         : null;
//                                     })()}
//                                   </span>
//                                 </div>
//                               </div>
//                             );
//                           })}
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             )}

//             {/* result start */}
//             <div className="casino-last-result-title">
//               <span>Last Result</span>
//               <span>
//                 <Link
//                   to="/reports/casino-results"
//                   className="cursor-pointer"
//                   state={{
//                     casinoGameSlug: item?.slug,
//                   }}
//                 >
//                   View All
//                 </Link>
//               </span>
//             </div>
//             {isModalOpen && (
//               <div className="fixed inset-0 flex items-center justify-center z-50">
//                 <div
//                   className="absolute inset-0 bg-gray-900 opacity-50"
//                   onClick={() => {
//                     setIsModalOpen(!isModalOpen);
//                     setIndividualResultData(undefined);
//                   }}
//                 ></div>

//                 <div
//                   className={`bg-white md:relative  absolute top-0 w-full z-50  max-w-3xl mx-auto`}
//                 >
//                   <div className="flex bg-secondaryBackground text-white py-3 px-4 justify-between items-center border-b mb-4">
//                     <h2 className="text-xl font-bold">{item.gameName}</h2>
//                     <button
//                       className=" focus:outline-none"
//                       onClick={() => {
//                         setIsModalOpen(!isModalOpen);
//                         setIndividualResultData(undefined);
//                       }}
//                     >
//                       <i className="cursor-pointer fa-solid fa-xmark text-red-500 hover:text-red-400"></i>
//                     </button>
//                   </div>
//                   {individualResultData ? (
//                     <div className="my-3 w-full ">
//                       <div>
//                         <h4 className=" flex justify-end items-center text-sm font-semibold px-2">
//                           Round Id:{individualResultData?.mid}
//                         </h4>
//                       </div>
//                       <div className="grid grid-cols-1 place-items-center my-4">
//                         <div className="col-span-1  w-full place-items-start relative">
//                           <div className="flex gap-2 items-center justify-center">
//                             {individualResultData?.cards
//                               ?.split(",")
//                               ?.slice(0, 3)
//                               ?.map((item) => (
//                                 <img
//                                   className="md:h-[54px] h-[34px] "
//                                   src={
//                                     cardsData.find((v) => v.code == item).image
//                                   }
//                                 />
//                               ))}
//                           </div>

//                           <div className="flex flex-col justify-center items-center mt-4">
//                             <div className="flex flex-col justify-center items-center mt-4">
//                               {individualResultDesc && (
//                                 <div className="shadow-2xl border border-1 p-4 ">
//                                   <div className="flex flex-col">
//                                     <div className="text-black/60 text-md font-normal">
//                                       Winner :
//                                       <span className="mx-1 text-black">
//                                         {individualResultDesc.winner}
//                                       </span>
//                                     </div>
//                                   </div>

//                                   <div className="text-black/60 text-md font-normal">
//                                     Odd/Even:
//                                     <span className="mx-1 text-black">
//                                       {individualResultDesc.type}
//                                     </span>
//                                   </div>
//                                   <div className="text-black/60 text-md font-normal">
//                                     Color:
//                                     <span className="mx-1 text-black">
//                                       {individualResultDesc.color}
//                                     </span>
//                                   </div>
//                                   <div className="text-black/60 text-md font-normal">
//                                     Dulha Dulhan/Barati:
//                                     <span className="mx-1 text-black">
//                                       {individualResultDesc.movieType}
//                                     </span>
//                                   </div>
//                                   <div className="text-black/60 text-md font-normal">
//                                     Card:
//                                     <span className="mx-1 text-black">
//                                       {individualResultDesc.card}
//                                     </span>
//                                   </div>
//                                 </div>
//                               )}
//                             </div>
//                           </div>
//                         </div>
//                       </div>
//                       {/* table */}
//                       <div>
//                         {!filteredBetHistory.length <= 0 && (
//                           <IndividualBetHistoryTable
//                             data={filteredBetHistory}
//                           />
//                         )}
//                       </div>
//                     </div>
//                   ) : (
//                     <div className="w-full h-full flex justify-center items-center my-4">
//                       <img
//                         <i className="fa fa-spinner fa-spin"/>
//                         className="w-16 h-16 animate-spin"
//                       />
//                     </div>
//                   )}
//                 </div>
//               </div>
//             )}
//             <div className="casino-last-results">
//               {casinoData?.data?.data?.result ? (
//                 casinoData?.data?.data?.result?.map((item, index) => (
//                   <span
//                     key={index}
//                     onClick={(e) => {
//                       e.preventDefault();
//                       setIsModalOpen(true);
//                       casinoIndividualResult(cookies, item.mid).then((res) => {
//                         setIndividualResultData(res?.data?.data?.[0]);
//                       });
//                     }}
//                     className={`result cursor-pointer ${
//                       item.result == 1 ? "result-a" : "result-b"
//                     }`}
//                   >
//                     {getResultText(item.result)}
//                   </span>
//                 ))
//               ) : (
//                 <>
//                   <span className="result result-b">T</span>
//                   <span className="result result-a">D</span>
//                 </>
//               )}
//             </div>
//             {/* result end */}
//           </div>
//           <div className="sidebar right-sidebar casino-right-sidebar sticky overflow-hidden">
//             <div className="sidebar-box my-bet-container">
//               <div className={`${!placeBet ? "block" : "hidden"}`}>
//                 <h1 className="px-2 py-1 bg-secondaryBackground text-white">
//                   Place Bet
//                 </h1>
//               </div>
//               <div className={`${placeBet ? "block" : "hidden"}`}>
//                 <CasinoBetPopup
//                   time={remainingTime}
//                   gameType="casino"
//                   gameName={item?.slug}
//                   item={item}
//                   odds={casinoData?.data?.data?.data?.t2?.filter(
//                     (doc) =>
//                       betData?.betName == "Odd"
//                         ? doc.nat == "Odd" // for odd fancy match odds
//                         : doc.gtype == "btable" // for main match odds
//                   )}
//                   refetchCurrentBets={refetchCurrentBets}
//                   myCurrentBets={myCurrentCasinoBets}
//                 />
//               </div>
//             </div>
//             <div className="h-full">
//               <PlaceBet
//                 data={myCurrentCasinoBets}
//                 game={item?.gameName}
//                 bet={bet}
//               />
//             </div>
//           </div>
//         </div>
//       )}
//       <div className={`${placeBet ? "block" : "hidden"}`}>
//         <div className="fixed inset-0 flex  items-start justify-center z-50 md:hidden">
//           <div className="absolute top-0 inset-0  bg-gray-900 opacity-50"></div>

//           <div className="relative top-[-10px] w-full max-w-md mx-auto z-50">
//             <CasinoMobileBetPopup
//               time={remainingTime}
//               gameType="casino"
//               gameName={item?.slug}
//               item={item}
//               odds={casinoData?.data?.data?.data?.t2?.filter(
//                 (doc) =>
//                   betData?.betName == "Odd"
//                     ? doc.nat == "Odd" // for odd fancy match odds
//                     : doc.gtype == "btable" // for main match odds
//               )}
//               refetchCurrentBets={refetchCurrentBets}
//               myCurrentBets={myCurrentCasinoBets}
//             />
//           </div>
//         </div>
//       </div>
//       {bet && (
//         <div className="md:w-[100%] md:hidden   md:ms-1 h-fit  flex-col">
//           {/*  */}
//           <div className="h-screen">
//             <PlaceBet
//               data={myCurrentCasinoBets}
//               game={item?.gameName}
//               bet={bet}
//             />
//           </div>
//         </div>
//       )}
//     </>
//   );
// };

// export default BollywoodTable2;










import React, { useContext, useEffect, useRef, useState } from "react";
import { useCookies } from "react-cookie";
import { useQuery, useQueryClient } from "react-query";
import { Link, useLocation } from "react-router-dom";
import { PlaceBetUseContext } from "../../Context/placeBetContext";
import { casinoIndividualResult } from "../../helpers/casino";
import useCountdown from "../../hook/useCountdown";
import HeaderTab from "../common/HeaderTab";
import Header from "../common/Header";
import CardsUi from "../common/CardsUi";
import cardsData, {
  cardShapeForAndarBahar,
  cardVariant,
} from "../../assets/cards/data";
import Timer from "../common/Timer";
import PlaceBet from "../common/PlaceBet";
import { getMyCurrentCasinoBets } from "../../helpers/currentBet";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLock } from "@fortawesome/free-solid-svg-icons";
import CasinoMobileBetPopup from "../../PopUps/CasinoMobileBetPopup";
import CasinoBetPopup from "../../PopUps/CasinoBetPopup";
import Frame from "../common/Frame";
import useScrollFixed from "../../hook/useFixed";
import cricketBall from "../../assets/Cricket_ball.svg";
import { getMyCasinoBetHistory } from "../../helpers/betHistory";
import useFilterIndividualBetHistory from "../../hook/useFilterIndividualBetHistory";
import IndividualBetHistoryTable from "../common/IndividualBetHistoryTable";
import { getBollywoodTableGameData } from "../../helpers/IndividualGameDataHelper";
import { decodedTokenData, signout } from "../../helpers/auth";
import { calculateCasinoRate } from "../../utils/casinoRate";

const BollywoodTable2 = ({
  myCurrentCasinoBets,
  refetchCurrentBets,
  refetchCasinoBetHistory,
  CasinoBetHistory,
  casinoSpecialPermission,
  casinoData,
}) => {
  const [cookies, setCookie, removeCookie] = useCookies(["user"]);

  // Decode token safely
  const { userId } = cookies.user ? decodedTokenData(cookies) || {} : {};

  const location = useLocation();
  const item = location.state?.item;

  const queryClient = useQueryClient();

  const [Countdown, setCountdown] = useState(0);

  const {
    placeBet,
    setPlaceBet,
    betData,
    setBetData,
    latestBetData,
    setLatestBetData,
  } = useContext(PlaceBetUseContext);
  const latestBetDataRef = useRef(betData); // Track the latest bet data with a ref

  const isFixed = useScrollFixed();

  const [cardData, setCardData] = useState([]);
  const [individualResultData, setIndividualResultData] = useState(null);
  const [isBetModalOpen, setIsBetModalOpen] = useState(false);
  const [bet, setBet] = useState(false);

  // Custom/default data when API data is not available
  const defaultCardData = {
    C1: "H1", // Default card
    mid: "120251117153851",
    autotime: "30"
  };

  const defaultT2Data = [
    // Movies A-F
    { mid: '120251117153851', nation: 'Don', nat: 'Don', srno: 1, sid: '1', b1: '15.00', l1: '17.00', min: 100, max: 100000, gstatus: 'ACTIVE' },
    { mid: '120251117153851', nation: 'Amar Akbar Anthony', nat: 'Amar Akbar Anthony', srno: 2, sid: '2', b1: '15.00', l1: '17.00', min: 100, max: 100000, gstatus: 'ACTIVE' },
    { mid: '120251117153851', nation: 'Sahib Bibi Aur Ghulam', nat: 'Sahib Bibi Aur Ghulam', srno: 3, sid: '3', b1: '15.00', l1: '17.00', min: 100, max: 100000, gstatus: 'ACTIVE' },
    { mid: '120251117153851', nation: 'Dharam Veer', nat: 'Dharam Veer', srno: 4, sid: '4', b1: '15.00', l1: '17.00', min: 100, max: 100000, gstatus: 'ACTIVE' },
    { mid: '120251117153851', nation: 'Kis Kis Ko Pyaar Karoon', nat: 'Kis Kis Ko Pyaar Karoon', srno: 5, sid: '5', b1: '15.00', l1: '17.00', min: 100, max: 100000, gstatus: 'ACTIVE' },
    { mid: '120251117153851', nation: 'Ghulam', nat: 'Ghulam', srno: 6, sid: '6', b1: '15.00', l1: '17.00', min: 100, max: 100000, gstatus: 'ACTIVE' },
    // Odd
    { mid: '120251117153851', nation: 'Odd', nat: 'Odd', srno: 7, sid: '7', b1: '1.90', l1: '1.90', min: 100, max: 100000, gstatus: 'ACTIVE' },
    // Colors
    { mid: '120251117153851', nation: 'Red', nat: 'Red', srno: 8, sid: '8', b1: '1.90', l1: '1.90', min: 100, max: 100000, gstatus: 'ACTIVE' },
    { mid: '120251117153851', nation: 'Black', nat: 'Black', srno: 9, sid: '9', b1: '1.90', l1: '1.90', min: 100, max: 100000, gstatus: 'ACTIVE' },
    // Cards
    { mid: '120251117153851', nation: 'Card J', nat: 'Card J', srno: 10, sid: '10', b1: '3.50', l1: '3.50', min: 100, max: 100000, gstatus: 'ACTIVE' },
    { mid: '120251117153851', nation: 'Card Q', nat: 'Card Q', srno: 11, sid: '11', b1: '3.50', l1: '3.50', min: 100, max: 100000, gstatus: 'ACTIVE' },
    { mid: '120251117153851', nation: 'card K', nat: 'card K', srno: 12, sid: '12', b1: '3.50', l1: '3.50', min: 100, max: 100000, gstatus: 'ACTIVE' },
    { mid: '120251117153851', nation: 'card A', nat: 'card A', srno: 13, sid: '13', b1: '3.50', l1: '3.50', min: 100, max: 100000, gstatus: 'ACTIVE' },
    // Movie Types
    { mid: '120251117153851', nation: 'Dulha Dulhan K-Q', nat: 'Dulha Dulhan K-Q', srno: 14, sid: '14', b1: '1.90', l1: '1.90', min: 100, max: 100000, gstatus: 'ACTIVE' },
    { mid: '120251117153851', nation: 'Barati J-A', nat: 'Barati J-A', srno: 15, sid: '15', b1: '1.90', l1: '1.90', min: 100, max: 100000, gstatus: 'ACTIVE' }
  ];

  const defaultResults = [
    { mid: '120251117153850', result: '1' },
    { mid: '120251117153849', result: '2' },
    { mid: '120251117153848', result: '3' },
    { mid: '120251117153847', result: '4' },
    { mid: '120251117153846', result: '5' }
  ];

  // Use API data if available, otherwise use default data
  const t1Data = casinoData?.data?.data?.data?.t1?.[0] || defaultCardData;
  const t2Data = casinoData?.data?.data?.data?.t2 || defaultT2Data;
  const resultData = casinoData?.data?.data?.result || defaultResults;

  //individual bet history
  const filteredBetHistory = useFilterIndividualBetHistory(
    CasinoBetHistory,
    individualResultData
  );

  const [resultId, setResultId] = useState(false);

  const {
    isLoading: isLoadingIndividualResult,
    data: IndividualResult,
    isSuccess: isSuccessIndividualResult,
    refetch: refetchIndividualResult,
  } = useQuery(
    ["casinoIndividualResult", { cookies, resultId }],
    () => casinoIndividualResult(cookies, resultId),
    {
      enabled: false,
    }
  );

  if (
    casinoData?.error === "Token has expired" ||
    casinoData?.error === "Invalid token" ||
    IndividualResult?.error === "Token has expired" ||
    IndividualResult?.error === "Invalid token"
  ) {
    signout(userId, removeCookie, () => {
      navigate("/sign-in");
      return null;
    });
  }

  useEffect(() => {
    if (
      casinoData &&
      casinoData?.data?.data?.data &&
      casinoData?.data?.data?.data?.status !== "error" &&
      casinoData?.data?.data?.data?.t1?.[0]?.autotime != ""
    ) {
      setCountdown(
        parseInt(casinoData?.data?.data?.data?.t1?.[0]?.autotime || 0)
      );
      setCardData(casinoData?.data?.data?.data?.t1?.[0]);
    } else {
      // Use default data when API data is not available
      setCountdown(parseInt(defaultCardData.autotime || 30));
      setCardData(defaultCardData);
    }
  }, [casinoData]);

  const handleCountdownEnd = () => {
    queryClient.invalidateQueries([
      "casinoGameOdds",
      { cookies, slug: item?.slug },
    ]);

    refetchCurrentBets();

    refetchCasinoBetHistory();

    queryClient.invalidateQueries([
      "casinoGameTopTenResult",
      { cookies, slug: item?.slug },
    ]);
  };

  const { remainingTime, endTime } = useCountdown(
    Countdown,
    handleCountdownEnd
  );

  if (
    remainingTime == 35 ||
    remainingTime == 30 ||
    remainingTime == 20 ||
    remainingTime == 25 ||
    remainingTime == 15 ||
    remainingTime == 10
  ) {
    queryClient.invalidateQueries([
      "casinoGameOdds",
      { cookies, slug: item?.slug },
    ]);
    queryClient.invalidateQueries([
      "casinoGameTopTenResult",
      { cookies, slug: item?.slug },
    ]);
    refetchCurrentBets();
    refetchCasinoBetHistory();
  }

  const getResultText = (result) => {
    switch (result) {
      case "1":
        return "A";
      case "2":
        return "B";
      case "3":
        return "C";
      case "4":
        return "D";
      case "5":
        return "E";
      case "6":
        return "F";
      default:
        return "A";
    }
  };

  // result modal
  const [isModalOpen, setIsModalOpen] = useState(false);

  const calculateProfitLoss = (currentBets, item, sids) => {
    let totalProfitLoss = 0;

    currentBets?.currentCasinoBets?.forEach((bet, index) => {
      const { oddCategory, profit, loss, sid } = bet?.currentBet;

      const adjustment =
        oddCategory === "Back" ? Number(profit) : -Number(loss);

      if (sids.includes(sid)) {
        if (sid === item?.sid || sid === item?.sectionId) {
          totalProfitLoss += adjustment;
        } else {
          totalProfitLoss -=
            oddCategory === "Back" ? Number(loss) : -Number(profit);
        }
      }
    });

    return (
      <span
        className={`${
          totalProfitLoss > 0 ? "text-green-800" : "text-red-500"
        } mr-6`}
      >
        {totalProfitLoss === 0 ? null : totalProfitLoss.toFixed(0)}
      </span>
    );
  };

  //individual game data
  const individualResultDesc = getBollywoodTableGameData(
    individualResultData?.desc
  );

  useEffect(() => {
    if (latestBetData && t2Data) {
      const currentOdds = t2Data.find(
        (data) => data.sid || data.sectionId === latestBetData.sid
      );

      // Check if matchOdd has changed and prevent unnecessary updates
      if (
        currentOdds &&
        currentOdds.matchOdd !== latestBetDataRef.current.matchOdd &&
        betData.oddType === "casino_odds"
      ) {
        // Avoid updating if already suspended or matchOdd has not changed
        if (remainingTime <= 4) {
          setLatestBetData((prev) => ({
            ...prev,
            matchOdd: "SUSPENDED",
          }));
        }
        if (latestBetData.mid != currentOdds.mid) {
          setPlaceBet(false);
        }
      }
    }
  }, [remainingTime, t2Data]);

  return (
    <>
      <div className="block md:hidden w-full">
        <Header
          gameName={item?.gameName}
          min={t2Data?.[0]?.min || 100}
          max={t2Data?.[0]?.max || 100000}
          mid={t1Data?.mid}
        />
      </div>
      <HeaderTab
        bet={bet}
        setBet={setBet}
        mid={t1Data?.mid}
        myCurrentCasinoBets={myCurrentCasinoBets}
      />
      {!bet && (
         <div className="flex relative w-full h-full">
          <div className="center-container">
            <div className="md:block hidden">
              <Header
                gameName={item?.gameName}
                min={t2Data?.[0]?.min || 100}
                max={t2Data?.[0]?.max || 100000}
                mid={t1Data?.mid}
              />
            </div>
            <div className="casino-video">
              <Frame item={item} />

              {/* card */}
              <div className="absolute top-0 left-1">
                <h4 className="text-white text-xs md:text-sm my-0 font-semibold uppercase">
                  card
                </h4>
                {cardsData && cardsData.find((i) => i.code == t1Data?.C1) && (
                  <img
                    src={cardsData.find((i) => i.code == t1Data?.C1).image}
                    className="h-[24px] md:h-[34px] rounded-sm img-fluid"
                    alt={cardsData.find((i) => i.code == t1Data?.C1).name}
                  />
                )}
              </div>
              {/* timer */}
              <div className="absolute bottom-2 right-2">
                <Timer time={endTime} />
              </div>
            </div>

            {/*odds */}
            {Array.isArray(t2Data) && (
              <div className="bollywood casino-detail">
                <div className="casino-table">
                  {/* Top Section - A to F Movies */}
                  <div className="casino-table-box">
                    {t2Data
                      ?.slice(0, 6)
                      ?.map((item, index) => (
                        <div className="casino-odd-box-container" key={index}>
                          <div className="casino-nation-name">
                            {String.fromCharCode(65 + index)}.{item?.nat}
                            {calculateProfitLoss(myCurrentCasinoBets, item, [
                              "1",
                              "2",
                              "3",
                              "4",
                              "5",
                              "6",
                            ])}
                            <div className="casino-nation-book md:hidden" />
                          </div>
                          {remainingTime <= 3 ||
                          item.gstatus === "SUSPENDED" ? (
                            <>
                              <div className="casino-odds-box back suspended-box">
                                <span className="casino-odds">0</span>
                              </div>
                              <div className="casino-odds-box lay suspended-box">
                                <span className="casino-odds">0</span>
                              </div>
                            </>
                          ) : (
                            <>
                              <div
                                className="casino-odds-box back cursor-pointer hover:bg-blue-400"
                                onClick={(e) => {
                                  setPlaceBet(true);
                                  const newBetData = {
                                    betName: item?.nat,
                                    boxColor: "bg-[#72bbef]",
                                    matchOdd: item?.b1,
                                    stake: 0,
                                    mid: t1Data?.mid,
                                    sid: item?.sid,
                                    oddType: "casino_odds",
                                    oddCategory: "Back",
                                  };
                                  setBetData(newBetData);
                                  setLatestBetData(newBetData);
                                }}
                              >
                                <span className="casino-odds">{item.b1}</span>
                              </div>
                              <div
                                className="casino-odds-box lay cursor-pointer hover:bg-red-400"
                                onClick={(e) => {
                                  setPlaceBet(true);
                                  const newBetData = {
                                    betName: item?.nat,
                                    boxColor: "bg-[#FAA9BA]",
                                    matchOdd: item?.l1,
                                    stake: 0,
                                    mid: t1Data?.mid,
                                    sid: item?.sid,
                                    oddType: "casino_odds",
                                    oddCategory: "Lay",
                                  };
                                  setBetData(newBetData);
                                  setLatestBetData(newBetData);
                                }}
                              >
                                <span className="casino-odds">{item.l1}</span>
                              </div>
                            </>
                          )}
                          <div className="casino-nation-book text-center hidden md:block w-full">
                            <span className="text-red-600 text-xs font-bold">
                              {(() => {
                                return (
                                  myCurrentCasinoBets?.currentCasinoBets
                                    ?.filter(
                                      (doc) =>
                                        doc.currentBet.mid == t1Data?.mid
                                    )
                                    ?.filter(
                                      (doc) =>
                                        doc.currentBet.oddType ===
                                          "casino_odds" &&
                                        doc.currentBet.sid === item?.sid
                                    )
                                    .sort(
                                      (a, b) =>
                                        new Date(b.createdAt) -
                                        new Date(a.createdAt)
                                    )?.[0]?.currentBet?.otherInfo
                                    ?.newExposure || null
                                );
                              })()}
                            </span>
                          </div>
                        </div>
                      ))}
                  </div>

                  {/* Middle Section - Odd & Movie Types */}
                  <div className="casino-table-box mt-3">
                    <div className="casino-table-left-box left-odd-box">
                      {t2Data
                        ?.filter((v) => v.nat.includes("Odd"))
                        ?.map((item, index) => (
                          <div className="casino-odd-box-container" key={index}>
                            <div className="casino-nation-name">
                              {item.nat}
                              <div className="casino-nation-book text-red-500 md:hidden" />
                            </div>
                            {remainingTime <= 3 ||
                            item.gstatus === "SUSPENDED" ? (
                              <>
                                <div className="casino-odds-box back suspended-box">
                                  <span className="casino-odds">0</span>
                                </div>
                                <div className="casino-odds-box lay suspended-box">
                                  <span className="casino-odds">0</span>
                                </div>
                              </>
                            ) : (
                              <>
                                <div
                                  className="casino-odds-box back cursor-pointer hover:bg-blue-400"
                                  onClick={(e) => {
                                    setPlaceBet(true);
                                    const newBetData = {
                                      betName: item?.nat,
                                      boxColor: "bg-[#72bbef]",
                                      matchOdd: item?.b1,
                                      stake: 0,
                                      mid: t1Data?.mid,
                                      sid: item?.sid,
                                      oddType: "casino_odds",
                                      oddCategory: "Back",
                                    };
                                    setBetData(newBetData);
                                    setLatestBetData(newBetData);
                                  }}
                                >
                                  <span className="casino-odds">{item.b1}</span>
                                </div>
                                <div
                                  className="casino-odds-box lay cursor-pointer hover:bg-red-400"
                                  onClick={(e) => {
                                    setPlaceBet(true);
                                    const newBetData = {
                                      betName: item?.nat,
                                      boxColor: "bg-[#FAA9BA]",
                                      matchOdd: item?.l1,
                                      stake: 0,
                                      mid: t1Data?.mid,
                                      sid: item?.sid,
                                      oddType: "casino_odds",
                                      oddCategory: "Lay",
                                    };
                                    setBetData(newBetData);
                                    setLatestBetData(newBetData);
                                  }}
                                >
                                  <span className="casino-odds">{item.l1}</span>
                                </div>
                              </>
                            )}
                            <div className="casino-nation-book text-center hidden md:block w-full">
                              <span className="text-red-600 text-xs font-bold">
                                {(() => {
                                  return (
                                    myCurrentCasinoBets?.currentCasinoBets
                                      ?.filter(
                                        (doc) =>
                                          doc.currentBet.mid == t1Data?.mid
                                      )
                                      ?.filter(
                                        (doc) =>
                                          doc.currentBet.oddType ===
                                            "casino_odds" &&
                                          doc.currentBet.sid === item?.sid
                                      )
                                      .sort(
                                        (a, b) =>
                                          new Date(b.createdAt) -
                                          new Date(a.createdAt)
                                      )?.[0]?.currentBet?.otherInfo
                                      ?.newExposure || null
                                  );
                                })()}
                              </span>
                            </div>
                          </div>
                        ))}
                    </div>
                    <div className="casino-table-right-box right-odd-box">
                      {t2Data
                        ?.filter(
                          (v) =>
                            v.nat.includes("Dulha") || v.nat.includes("Barati")
                        )
                        ?.map((item, index) => (
                          <div className="aaa-odd-box" key={index}>
                            <div className="casino-odds text-center">
                              {remainingTime <= 3 ||
                              item.gstatus === "SUSPENDED"
                                ? "0"
                                : item.b1}
                            </div>
                            {remainingTime <= 3 ||
                            item.gstatus === "SUSPENDED" ? (
                              <div className="casino-odds-box back casino-odds-box-theme suspended-box">
                                <span className="casino-odds">{item.nat}</span>
                              </div>
                            ) : (
                              <div
                                className="casino-odds-box back casino-odds-box-theme cursor-pointer"
                                onClick={(e) => {
                                  setPlaceBet(true);
                                  const newBetData = {
                                    betName: item?.nat,
                                    boxColor: "bg-[#72bbef]",
                                    matchOdd: item?.b1,
                                    stake: 0,
                                    mid: t1Data?.mid,
                                    sid: item?.sid,
                                    oddType: "casino_odds",
                                    oddCategory: "Back",
                                  };
                                  setBetData(newBetData);
                                  setLatestBetData(newBetData);
                                }}
                              >
                                <span className="casino-odds">{item.nat}</span>
                              </div>
                            )}
                            <div className="casino-nation-book text-center">
                              <span className="text-red-600 text-xs font-bold">
                                {(() => {
                                  const filteredBets =
                                    myCurrentCasinoBets?.currentCasinoBets
                                      ?.filter(
                                        (doc) =>
                                          doc.currentBet.mid == t1Data?.mid
                                      )
                                      ?.filter(
                                        (doc) =>
                                          doc.currentBet.oddType ===
                                            "casino_odds" &&
                                          doc.currentBet.sid === item?.sid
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
                        ))}
                    </div>
                  </div>

                  {/* Bottom Section - Colors & Cards */}
                  <div className="casino-table-box mt-3">
                    <div className="casino-table-left-box">
                      {t2Data
                        ?.filter(
                          (v) =>
                            v.nat.includes("Black") || v.nat.includes("Red")
                        )
                        ?.map((item, index) => (
                          <div className="aaa-odd-box" key={index}>
                            <div className="casino-odds text-center">
                              {remainingTime <= 3 ||
                              item.gstatus === "SUSPENDED"
                                ? "0"
                                : item.b1}
                            </div>
                            {remainingTime <= 3 ||
                            item.gstatus === "SUSPENDED" ? (
                              <div className="casino-odds-box back casino-odds-box-theme suspended-box">
                                <div className="casino-odds">
                                  <span className="card-icon ms-1">
                                    <span
                                      className={
                                        item.nat.includes("Red")
                                          ? "card-red"
                                          : "card-black"
                                      }
                                    >
                                      {item.nat.includes("Red") ? "{" : "}"}
                                    </span>
                                  </span>
                                  <span className="card-icon ms-1">
                                    <span
                                      className={
                                        item.nat.includes("Red")
                                          ? "card-red"
                                          : "card-black"
                                      }
                                    >
                                      {item.nat.includes("Red") ? "[" : "]"}
                                    </span>
                                  </span>
                                </div>
                              </div>
                            ) : (
                              <div
                                className="casino-odds-box back casino-odds-box-theme cursor-pointer"
                                onClick={(e) => {
                                  setPlaceBet(true);
                                  const newBetData = {
                                    betName: item?.nat,
                                    boxColor: "bg-[#72bbef]",
                                    matchOdd: item?.b1,
                                    stake: 0,
                                    mid: t1Data?.mid,
                                    sid: item?.sid,
                                    oddType: "casino_odds",
                                    oddCategory: "Back",
                                  };
                                  setBetData(newBetData);
                                  setLatestBetData(newBetData);
                                }}
                              >
                                <div className="">
                                  <img
                                    className="h-4 my-1 inline"
                                    src={
                                      cardShapeForAndarBahar.filter((v) =>
                                        v.lucky.includes(item.nat)
                                      )[1]?.image
                                    }
                                    alt="card"
                                  />
                                  <img
                                    className="h-4 my-1 inline"
                                    src={
                                      cardShapeForAndarBahar.filter((v) =>
                                        v.lucky.includes(item.nat)
                                      )[0]?.image
                                    }
                                    alt="card"
                                  />
                                </div>
                              </div>
                            )}
                            <div className="casino-nation-book text-center">
                              <span className="text-red-600 text-xs font-bold">
                                {(() => {
                                  const filteredBets =
                                    myCurrentCasinoBets?.currentCasinoBets
                                      ?.filter(
                                        (doc) =>
                                          doc.currentBet.mid == t1Data?.mid
                                      )
                                      ?.filter(
                                        (doc) =>
                                          doc.currentBet.oddType ===
                                            "casino_odds" &&
                                          doc.currentBet.sid === item?.sid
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
                        ))}
                    </div>
                    <div className="casino-table-right-box right-cards">
                      <h4 className="w-full text-center mb-2">
                        <b>
                          {t2Data
                            ?.filter(
                              (v) =>
                                v.nat.includes("card") || v.nat.includes("Card")
                            )
                            ?.map(
                              (item, index) =>
                                index === 0 &&
                                (remainingTime <= 3 ||
                                item.gstatus === "SUSPENDED"
                                  ? "0"
                                  : item.b1)
                            )}
                        </b>
                      </h4>
                      <div className="flex justify-center gap-2">
                        {t2Data
                          ?.filter(
                            (v) =>
                              v.nat.includes("card") || v.nat.includes("Card")
                          )
                          ?.map((item, index) => {
                            const Nat = item.nat.slice(-1);
                            const card = cardVariant.find(
                              (v) => v.code === Nat
                            );

                            return (
                              <div className="card-odd-box" key={index}>
                                {remainingTime <= 3 ||
                                item.gstatus === "SUSPENDED" ? (
                                  <div className="suspended-box">
                                    <img src={card?.image} alt={card?.name} />
                                  </div>
                                ) : (
                                  <div
                                    className="cursor-pointer"
                                    onClick={(e) => {
                                      setPlaceBet(true);
                                      const newBetData = {
                                        betName: item?.nat,
                                        boxColor: "bg-[#72bbef]",
                                        matchOdd: item?.b1,
                                        stake: 0,
                                        mid: t1Data?.mid,
                                        sid: item?.sid,
                                        oddType: "casino_odds",
                                        oddCategory: "Back",
                                      };
                                      setBetData(newBetData);
                                      setLatestBetData(newBetData);
                                    }}
                                  >
                                    <img src={card?.image} alt={card?.name} />
                                  </div>
                                )}
                                <div className="casino-nation-book">
                                  <span className="text-red-600 text-xs font-bold">
                                    {(() => {
                                      const filteredBets =
                                        myCurrentCasinoBets?.currentCasinoBets
                                          ?.filter(
                                            (doc) =>
                                              doc.currentBet.mid == t1Data?.mid
                                          )
                                          ?.filter(
                                            (doc) =>
                                              doc.currentBet.oddType ===
                                                "casino_odds" &&
                                              doc.currentBet.sid === item?.sid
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
                            );
                          })}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* result start */}
            <div className="casino-last-result-title">
              <span>Last Result</span>
              <span>
                <Link
                  to="/reports/casino-results"
                  className="cursor-pointer"
                  state={{
                    casinoGameSlug: item?.slug,
                  }}
                >
                  View All
                </Link>
              </span>
            </div>
            {isModalOpen && (
              <div className="fixed inset-0 flex items-center justify-center z-50">
                <div
                  className="absolute inset-0 bg-gray-900 opacity-50"
                  onClick={() => {
                    setIsModalOpen(!isModalOpen);
                    setIndividualResultData(undefined);
                  }}
                ></div>

                <div
                  className={`bg-white md:relative  absolute top-0 w-full z-50  max-w-3xl mx-auto`}
                >
                  <div className="flex bg-secondaryBackground text-white py-3 px-4 justify-between items-center border-b mb-4">
                    <h2 className="text-xl font-bold">{item.gameName}</h2>
                    <button
                      className=" focus:outline-none"
                      onClick={() => {
                        setIsModalOpen(!isModalOpen);
                        setIndividualResultData(undefined);
                      }}
                    >
                      <i className="cursor-pointer fa-solid fa-xmark text-red-500 hover:text-red-400"></i>
                    </button>
                  </div>
                  {individualResultData ? (
                    <div className="my-3 w-full ">
                      <div>
                        <h4 className=" flex justify-end items-center text-sm font-semibold px-2">
                          Round Id:{individualResultData?.mid}
                        </h4>
                      </div>
                      <div className="grid grid-cols-1 place-items-center my-4">
                        <div className="col-span-1  w-full place-items-start relative">
                          <div className="flex gap-2 items-center justify-center">
                            {individualResultData?.cards
                              ?.split(",")
                              ?.slice(0, 3)
                              ?.map((item) => (
                                <img
                                  className="md:h-[54px] h-[34px] "
                                  src={
                                    cardsData.find((v) => v.code == item).image
                                  }
                                />
                              ))}
                          </div>

                          <div className="flex flex-col justify-center items-center mt-4">
                            <div className="flex flex-col justify-center items-center mt-4">
                              {individualResultDesc && (
                                <div className="shadow-2xl border border-1 p-4 ">
                                  <div className="flex flex-col">
                                    <div className="text-black/60 text-md font-normal">
                                      Winner :
                                      <span className="mx-1 text-black">
                                        {individualResultDesc.winner}
                                      </span>
                                    </div>
                                  </div>

                                  <div className="text-black/60 text-md font-normal">
                                    Odd/Even:
                                    <span className="mx-1 text-black">
                                      {individualResultDesc.type}
                                    </span>
                                  </div>
                                  <div className="text-black/60 text-md font-normal">
                                    Color:
                                    <span className="mx-1 text-black">
                                      {individualResultDesc.color}
                                    </span>
                                  </div>
                                  <div className="text-black/60 text-md font-normal">
                                    Dulha Dulhan/Barati:
                                    <span className="mx-1 text-black">
                                      {individualResultDesc.movieType}
                                    </span>
                                  </div>
                                  <div className="text-black/60 text-md font-normal">
                                    Card:
                                    <span className="mx-1 text-black">
                                      {individualResultDesc.card}
                                    </span>
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                      {/* table */}
                      <div>
                        {!filteredBetHistory.length <= 0 && (
                          <IndividualBetHistoryTable
                            data={filteredBetHistory}
                          />
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="w-full h-full flex justify-center items-center my-4">
                      <i className="fa fa-spinner fa-spin"/>
                    </div>
                  )}
                </div>
              </div>
            )}
            <div className="casino-last-results">
              {resultData ? (
                resultData?.map((item, index) => (
                  <span
                    key={index}
                    onClick={(e) => {
                      e.preventDefault();
                      setIsModalOpen(true);
                      casinoIndividualResult(cookies, item.mid).then((res) => {
                        setIndividualResultData(res?.data?.data?.[0]);
                      });
                    }}
                    className={`result cursor-pointer ${
                      item.result == 1 ? "result-a" : "result-b"
                    }`}
                  >
                    {getResultText(item.result)}
                  </span>
                ))
              ) : (
                <>
                  <span className="result result-b">T</span>
                  <span className="result result-a">D</span>
                </>
              )}
            </div>
            {/* result end */}
          </div>
          <div className="sidebar right-sidebar casino-right-sidebar sticky overflow-hidden">
            <div className="sidebar-box my-bet-container">
              <div className={`${!placeBet ? "block" : "hidden"}`}>
                <h1 className="px-2 py-1 bg-secondaryBackground text-white">
                  Place Bet
                </h1>
              </div>
              <div className={`${placeBet ? "block" : "hidden"}`}>
                <CasinoBetPopup
                  time={remainingTime}
                  gameType="casino"
                  gameName={item?.slug}
                  item={item}
                  odds={t2Data?.filter(
                    (doc) =>
                      betData?.betName == "Odd"
                        ? doc.nat == "Odd" // for odd fancy match odds
                        : doc.gtype == "btable" // for main match odds
                  )}
                  refetchCurrentBets={refetchCurrentBets}
                  myCurrentBets={myCurrentCasinoBets}
                />
              </div>
            </div>
            <div className="h-full">
              <PlaceBet
                data={myCurrentCasinoBets}
                game={item?.gameName}
                bet={bet}
              />
            </div>
          </div>
        </div>
      )}
      <div className={`${placeBet ? "block" : "hidden"}`}>
        <div className="fixed inset-0 flex  items-start justify-center z-50 md:hidden">
          <div className="absolute top-0 inset-0  bg-gray-900 opacity-50"></div>

          <div className="relative top-[-10px] w-full max-w-md mx-auto z-50">
            <CasinoMobileBetPopup
              time={remainingTime}
              gameType="casino"
              gameName={item?.slug}
              item={item}
              odds={t2Data?.filter(
                (doc) =>
                  betData?.betName == "Odd"
                    ? doc.nat == "Odd" // for odd fancy match odds
                    : doc.gtype == "btable" // for main match odds
              )}
              refetchCurrentBets={refetchCurrentBets}
              myCurrentBets={myCurrentCasinoBets}
            />
          </div>
        </div>
      </div>
      {bet && (
        <div className="md:w-[100%] md:hidden   md:ms-1 h-fit  flex-col">
          {/*  */}
          <div className="h-screen">
            <PlaceBet
              data={myCurrentCasinoBets}
              game={item?.gameName}
              bet={bet}
            />
          </div>
        </div>
      )}
    </>
  );
};

export default BollywoodTable2;