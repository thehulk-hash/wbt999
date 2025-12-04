import React, { useState, useEffect } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { useCookies } from "react-cookie";

const BetHistory = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [cookies] = useCookies(["user"]);

  const [tableData, setTableData] = useState([]);
  const [loading, setLoading] = useState(false);

  // Location state se data process karna
  useEffect(() => {
    if (location.state) {
      const state = location.state;
      console.log('Received state:', state);
      processIndividualBetData(state);
    }
  }, [location.state]);

  // Individual bet data ko process karna
  const processIndividualBetData = (betData) => {
    try {
      // console.log('Processing individual bet:', betData);

      if (!betData || typeof betData !== 'object') {
        setTableData([]);
        return;
      }

      // Single bet ko array mein convert karna
      const processedData = [{
        id: betData.betId || `bet-${Date.now()}`,
        description: getDescription(betData),
        side: getSide(betData), 
        price: getPrice(betData),
        stake: getStake(betData),
        date: formatDate(betData.createdAt || betData.betPlacedAt),
        pl: getProfitLoss(betData),
        status: betData.status || 'UNKNOWN',
        market: betData.marketName || betData.betName || 'N/A',
        // Additional fields for debugging
        rawData: betData
      }];

      console.log({processedData})

      // console.log('Processed bet data:', processedData);
      setTableData(processedData);

    } catch (error) {
      console.error('Error processing individual bet:', error);
      setTableData([]);
    }
  };

  // Description banaye - individual bet ke liye
  const getDescription = (bet) => {
    // Priority order for description
    if (bet.betName) return bet.betName;
    if (bet.eventName) return bet.eventName;
    if (bet.marketName) return bet.marketName;
    if (bet.runnerName) return bet.runnerName;
    if (bet.narration) return bet.narration;
    
    return 'Bet';
  };

  // Side determine kare - individual bet ke liye
  const getSide = (bet) => {
    // Check for explicit bet type
    if (bet.betType === 'back' || bet.side === 'back') {
      return 'LAGAI';
    }
    if (bet.betType === 'lay' || bet.side === 'lay') {
      return 'HATAI';
    }

    // Check odd category
    if (bet.oddCategory === 'Yes' || bet.oddCategory === 'No') {
      return bet.oddCategory;
    }

    // Match odd variant se determine kare
    if (bet.matchOddVariant) {
      switch(bet.matchOddVariant) {
        case 'l1': return 'LAGAI';
        case 'l2': return 'HATAI';
        case 'back': return 'LAGAI';
        case 'lay': return 'HATAI';
        default: return 'LAGAI';
      }
    }

    return 'LAGAI'; // Default
  };

  // Price/rate determine kare
  const getPrice = (bet) => {
    const price = bet.betRate || bet.odds || bet.price || bet.rate;
    if (price && !isNaN(parseFloat(price))) {
      return parseFloat(price).toFixed(4);
    }
    return '1.0000';
  };

  // Stake amount determine kare
  const getStake = (bet) => {
    const stake = bet.stake || bet.amount || bet.size || '0';
    if (stake && !isNaN(parseFloat(stake))) {
      return parseFloat(stake).toFixed(2);
    }
    return '0.00';
  };

  // Profit/Loss determine kare
  const getProfitLoss = (bet) => {
    // Multiple possible PnL fields check kare
    const pnlFields = ['profit', 'loss', 'profitLoss', 'pnl', 'winningAmount', 'settledAmount'];
    
    for (let field of pnlFields) {
      if (bet[field] !== undefined && bet[field] !== null) {
        const value = parseFloat(bet[field]);
        if (!isNaN(value)) {
          return value.toFixed(2);
        }
      }
    }

    // Agar koi PnL field nahi mila, toh calculation kare
    if (bet.betRate && bet.stake) {
      const rate = parseFloat(bet.betRate);
      const stake = parseFloat(bet.stake);
      if (!isNaN(rate) && !isNaN(stake)) {
        // Simple calculation (aapki business logic ke hisab se change kar sakte hain)
        const potentialWin = (rate - 1) * stake;
        return potentialWin.toFixed(2);
      }
    }

    return '0.00';
  };

  // Date formatting
  const formatDate = (dateString) => {
    if (!dateString) return '-';
    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) return '-';
      
      return date.toLocaleString('en-US', {
        year: 'numeric',
        month: 'short',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      });
    } catch (e) {
      console.error('Date formatting error:', e);
      return '-';
    }
  };

  // P/L color determine kare
  const getPLColor = (pl) => {
    const numericPl = parseFloat(pl);
    if (isNaN(numericPl)) return "";
    
    if (numericPl > 0) return "text-success";
    if (numericPl < 0) return "text-danger";
    return "";
  };

  return (
    <div className="container">
      <div className="account-ui">
        
        {/* Debug Info (remove in production) */}
        {/* <div className="mb-3 p-2 bg-gray-100 rounded">
          <small className="text-muted">
            <strong>Debug Info:</strong> {tableData.length} bet(s) found | 
            State: {location.state ? 'Available' : 'Not Available'}
          </small>
        </div> */}

        <div className="table-responsive">
          <table className="table table-striped" style={{tableLayout: 'auto'}}>
            <thead>
              <tr>
                <th className="text-center text-capitalize p-[8px!important]" style={{padding:'8px'}}>Description</th>
                <th className="text-center text-capitalize p-[8px!important]" style={{padding:'8px'}}>Side</th>
                <th className="text-center text-capitalize p-[8px!important]" style={{padding:'8px'}}>Price</th>
                <th className="text-center text-capitalize p-[8px!important]" style={{padding:'8px'}}>Stake</th>
                <th className="text-center text-capitalize p-[8px!important]" style={{padding:'8px'}}>Date</th>
                <th className="text-center text-capitalize p-[8px!important]" style={{padding:'8px'}}>P/L</th>
              </tr>
            </thead>
            <tbody>
              {tableData.length > 0 ? (
                tableData.map((row, index) => (
                  <tr key={row.id} className="back">
                    <td className="text-center border-r-2">
                      <div>
                        <strong>{row.description}</strong>
                        {row.market && row.market !== 'N/A' && (
                          <div>
                            <small className="text-muted">{row.market}</small>
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="text-center border-r-2">
                      <span className={
                        row.side === 'LAGAI' ? 'text-success' : 
                        row.side === 'HATAI' ? 'text-danger' : ''
                      }>
                        {row.side}
                      </span>
                    </td>
                    <td className="text-center border-r-2">{row.price}</td>
                    <td className="text-center border-r-2">{row.stake}</td>
                    <td className="text-center border-r-2">
                      <small>{row.date}</small>
                    </td>
                    <td className={`text-center border-r-2 ${getPLColor(row.pl)}`}>
                      <strong>{row.pl}</strong>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center py-4">
                    {loading ? 'Loading bet history...' : 'No bet history data available'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
          
          <br />
        </div>
        
        {/* Back Button */}
        {/* <div className="text-center mt-3">
          <button 
            className="btn btn-primary"
            onClick={() => navigate(-1)}
            style={{
              background: '#337ab7',
              border: '1px solid #2e6da4',
              padding: '8px 20px',
              fontSize: '14px',
              cursor: 'pointer'
            }}
          >
            Back to List
          </button>
        </div> */}
      </div>
    </div>
  );
};

export default BetHistory;





// import React, { useState } from "react";
// import { useCookies } from "react-cookie";
// import { useQuery } from "react-query";
// import _, { omit } from "lodash";
// import {
//   getMyCasinoBetHistory,
//   getMyQtGamesBetHistory,
//   getMySportBetHistory,
// } from "../helpers/betHistory";
// import Table from "../component/DataTable/Table";
// import moment from "moment";
// import DatePicker from "react-datepicker";
// import { getCasinoResultList } from "../helpers/casino";
// import cricketBall from "../assets/Cricket_ball.svg";
// import ball from "../assets/balls";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { faTrophy } from "@fortawesome/free-solid-svg-icons";
// import SliderForModal from "../component/common/SliderForModal";
// import {
//   getAmarAkbarAnthonyGameData,
//   getBollywoodTableGameData,
//   getDragonGameData,
//   getLuckySevenGameData,
// } from "../helpers/IndividualGameDataHelper";
// import cardsData, {
//   cardShape,
//   cardShapeForAndarBahar,
// } from "../assets/cards/data";
// import IndividualBetHistoryTable from "../component/common/IndividualBetHistoryTable";
// import IntCasinoIndividualBetHistoryTable from "../component/common/IntCasinoIndividualBetHistoryTable";

// const BetHistory = () => {
//   const [cookies, setCookie, removeCookie] = useCookies(["user"]);

//   const [startDate, setStartDate] = useState(() => {
//     const today = new Date();
//     const oneMonthAgo = new Date(
//       today.getFullYear(),
//       today.getMonth() - 1,
//       today.getDate()
//     );
//     return oneMonthAgo.toLocaleDateString("en-CA");
//   });

//   const [endDate, setEndDate] = useState(() => {
//     const today = new Date();
//     return today.toLocaleDateString("en-CA"); // 'en-CA' gives the format 'yyyy-MM-dd'
//   });

//   const selectHandler = (event) => {
//     setActiveTab(event.target.value);
//   };

//   const [activeTab, setActiveTab] = useState(false); // Dropdown active Tab State

//   const [myData, setMyData] = useState([]); // Initialize betHistory as empty array

//   const [isModalOpen, setIsModalOpen] = useState(false);

//   const [mid, setMid] = useState(null);

//   const [modalData, setModalData] = useState(null);

//   const [eventId, setEventId] = useState(null);

//   const [gameId, setGameId] = useState(null);

//   const [docId, setDocId] = useState(null);

//   console.log(gameId, eventId, mid, modalData);

//   // BET HISTORY SECTION STARTS ---------------------------------------------------------------------------->

//   // Get Bet Histories
//   const { isLoading, isError, isSuccess, refetch } = useQuery(
//     ["bet-history", { cookies, activeTab, startDate, endDate }], // Add activeTab as a dependency
//     async () => {
//       let fetchData;
//       switch (activeTab) {
//         case "all":
//           fetchData = await getMySportBetHistory({ cookies, sportType: "" });
//           break;
//         case "cricket":
//           fetchData = await getMySportBetHistory({
//             cookies,
//             sportType: "cricket",
//           });
//           break;
//         case "soccer":
//           fetchData = await getMySportBetHistory({
//             cookies,
//             sportType: "soccer",
//           });
//           break;
//         case "tennis":
//           fetchData = await getMySportBetHistory({
//             cookies,
//             sportType: "tennis",
//           });
//           break;
//         case "casino":
//           fetchData = await getMyCasinoBetHistory({
//             cookies,
//             startDate,
//             endDate,
//           });
//           break;
//         case "IntCasino":
//           fetchData = await getMyQtGamesBetHistory({
//             cookies,
//             startDate,
//             endDate,
//           });
//           break;
//         default:
//           fetchData = []; // Set empty data for default
//       }
//       setMyData(fetchData);
//       return fetchData;
//     },
//     { enabled: !!activeTab } // Only run query if activeTab is set
//   );

//   console.log(myData);

//   // BET HISTORY TABLE COLUMNS
//   const columns = [
//     {
//       name: "Placed Date",
//       selector: (row) => <p>{row.Date}</p>,
//       style: {
//         border: "0.5px solid rgb(107 114 128)",
//         borderTop: "none", // Set border-top to none
//       },
//     },
//     {
//       name: <p>P/L</p>,
//       selector: (row) => row.profitLoss,
//       style: {
//         border: "0.5px solid rgb(107 114 128)",
//         borderTop: "none", // Set border-top to none
//         whiteSpace: "normal",
//       },
//     },
//     {
//       name: <p>Bet</p>,
//       selector: (row) => <p>{row.eventName}</p>,
//       style: {
//         border: "0.5px solid rgb(107 114 128)",
//         borderTop: "none", // Set border-top to none
//         whiteSpace: "normal",
//       },
//     },
//     {
//       name: <p>Score/Winner</p>,
//       selector: (row) => row.score,
//       omit: activeTab == "IntCasino",
//       style: {
//         border: "0.5px solid rgb(107 114 128)",
//         borderTop: "none", // Set border-top to none
//         whiteSpace: "nowrap",
//       },
//     },
//     {
//       name: <p>Odds</p>,
//       selector: (row) => row.matchodd,
//       omit: activeTab == "IntCasino",
//       style: {
//         border: "0.5px solid rgb(107 114 128)",
//         borderTop: "none", // Set border-top to none
//         whiteSpace: "nowrap",
//       },
//     },
//     {
//       name: <p>Stake</p>,
//       selector: (row) => row.stake,
//       omit: activeTab == "IntCasino",
//       style: {
//         border: "0.5px solid rgb(107 114 128)",
//         borderTop: "none", // Set border-top to none
//         whiteSpace: "nowrap",
//       },
//     },
//     {
//       name: <p>Balance</p>,
//       selector: (row) => row.balance,
//       omit: activeTab != "IntCasino",
//       style: {
//         border: "0.5px solid rgb(107 114 128)",
//         borderTop: "none", // Set border-top to none
//         whiteSpace: "nowrap",
//       },
//     },
//   ];

//   // Helper function: Profit/Loss Badge Class
//   const getProfitLossClass = (value) =>
//     value >= 0 ? "text-green-800" : "text-red-800";

//   // BET HISTORY TABLE ROWS
//   const data = myData?.betsHistory?.map((data, index) => {
//     const handleClick = () => {
//       if (data?.currentBet?.sportType === "casino") {
//         setMid(data?.currentBet?.mid);
//         setModalData([data]);
//         setEventId(null);
//         setIsModalOpen(true);
//         setModalData([data]);
//       } else if (
//         data?.currentBet?.sportType === "cricket" ||
//         data?.currentBet?.sportType === "football" ||
//         data?.currentBet?.sportType === "tennis"
//       ) {
//         setEventId(data?.currentBet?.eventId);
//         setModalData([data]);
//         setMid(null);
//         setIsModalOpen(true);
//         setModalData([data]);
//       } else {
//         // For Int_Casino  --------------------------------------------
//         setGameId(data?.payload?.gameId);
//         setEventId(null);
//         setMid(null);
//         setModalData([data]);
//         setIsModalOpen(true);
//         setDocId(data?._id);
//       }
//     };

//     return {
//       Date: (
//         <p className="whitespace-nowrap md:text-base">
//           {moment(data?.betPlacedAt || data?.createdAt).format("DD/MM hh:mm A")}
//         </p>
//       ),
//       eventName: (
//         <p className="whitespace-normal md:text-base text-center ml-2">
//           <b>{data?.currentBet?.betName || data?.narration}</b> <br />
//           {data?.currentBet?.eventName}
//         </p>
//       ),
//       result: (
//         <p
//           className="whitespace-normal md:text-base  ml-2 text-gray-800"
//           onClick={handleClick}
//         >
//           {data?.currentBet?.profit != "" ? (
//             <p className="text-green-800 font-semibold">Won</p>
//           ) : data?.currentBet?.loss != "" ? (
//             <p className="text-red-800 font-semibold">Lost</p>
//           ) : (
//             <p className="text-red-800 font-semibold">Tie</p>
//           )}
//         </p>
//       ),
//       score: (
//         <p className="whitespace-normal md:text-base  ml-2">
//           {data?.betResult}
//         </p>
//       ),
//       matchodd: (
//         <p className="whitespace-normal md:text-base ml-2">
//           {data?.currentBet?.matchOdd}
//         </p>
//       ),
//       stake: (
//         <p className="whitespace-normal md:text-base ml-2">
//           {parseFloat(data?.currentBet?.stake)?.toFixed(2)}
//         </p>
//       ),
//       balance: (
//         <p className="whitespace-normal md:text-base ml-2">
//           {parseFloat(data?.totalUserBalance)?.toFixed(2)}
//         </p>
//       ),
//       profitLoss: (
//         <p
//           className="whitespace-normal md:text-base ml-2 text-center"
//           onClick={handleClick}
//         >
//           <b
//             className={getProfitLossClass(
//               data?.currentBet?.profit !== "" &&
//                 data?.currentBet?.profit !== undefined
//                 ? data?.currentBet?.profit
//                 : data?.currentBet?.loss !== undefined
//                 ? -data?.currentBet?.loss
//                 : data?.credit !== undefined
//                 ? data?.credit
//                 : data?.debit !== undefined
//                 ? -data?.debit
//                 : null
//             )}
//           >
//             {data?.currentBet?.profit !== "" &&
//             data?.currentBet?.profit !== undefined
//               ? data?.currentBet?.profit
//               : data?.currentBet?.loss !== undefined
//               ? -data?.currentBet?.loss
//               : data?.credit !== undefined
//               ? data?.credit
//               : data?.debit !== undefined
//               ? -data?.debit
//               : null}
//           </b>
//           <br />
//           <span
//             className={`${
//               (data?.currentBet?.profit !== "" &&
//               data?.currentBet?.profit !== undefined
//                 ? data?.currentBet?.profit
//                 : data?.currentBet?.loss !== undefined
//                 ? -data?.currentBet?.loss
//                 : data?.credit !== undefined
//                 ? data?.credit
//                 : data?.debit !== undefined
//                 ? -data?.debit
//                 : null) >= 0
//                 ? "border-green-600 bg-green-600"
//                 : "border-red-600 bg-red-600"
//             } px-2 font-bold text-white`}
//           >
//             {data?.currentBet?.profit !== "" &&
//             data?.currentBet?.profit !== undefined
//               ? "Won"
//               : data?.currentBet?.loss !== undefined
//               ? "Lost"
//               : data?.credit !== undefined
//               ? "Won"
//               : data?.debit !== undefined
//               ? "Lost"
//               : "Tie"}
//           </span>
//         </p>
//       ),
//     };
//   });
//   // <------------------------------------------------------------------------------ BET HISTORY SECTION ENDS

//   // Casino Bet Modal Open Section Starts ---------------------------------------------------------------->

//   // GET CASINO RESULT
//   const { isLoading: isLoadingCasinoResult, data: casinoResult } = useQuery(
//     ["casinoResults", { cookies, mid }],
//     () =>
//       getCasinoResultList({
//         cookies,
//         mid,
//       }),
//     {
//       enabled: !!mid,
//     }
//   );

//   const resultMappings = {
//     "Teenpatti Test": {
//       11: "T",
//       21: "L",
//       31: "D",
//     },
//     "20-20 Teenpatti": {
//       1: "A",
//       3: "B",
//       0: "0",
//     },
//     "Teenpatti onday": {
//       1: "A",
//       2: "B",
//     },
//     "One Day Poker": {
//       11: "A",
//       21: "B",
//       0: "T",
//     },
//     "20-20 Poker": {
//       11: "A",
//       21: "B",
//       0: "tie",
//     },
//     "Poker 6 Player": {
//       16: "6",
//       15: "5",
//       14: "4",
//       13: "3",
//       12: "2",
//       11: "1",
//       0: "0",
//     },
//     "Ander Bahar": {
//       0: "R",
//     },
//     "20-20 Dragon Tiger": {
//       1: "D",
//       2: "T",
//       3: "tie",
//     },
//     "20-20 Dragon Tiger 2": {
//       1: "D",
//       2: "T",
//       3: "tie",
//     },
//     "20-20 DTL": {
//       1: "D",
//       21: "T",
//       41: "L",
//     },
//     "Amar Akbar Anthony": {
//       1: "A",
//       3: "C",
//       2: "B",
//     },
//     "Lucky 7": {
//       1: "L",
//       2: "H",
//       0: "T",
//     },
//     "Lucky7 B": {
//       1: "L",
//       2: "H",
//       0: "T",
//     },
//     "Five Cricket": {
//       1: "A",
//       2: "I",
//       0: "AB",
//     },
//     "Super Over": {
//       1: "E",
//       2: "R",
//       0: "T",
//     },
//     "32 Card A": {
//       1: "8",
//       2: "9",
//       3: "10",
//       4: "11",
//     },
//     "32 Cards B": {
//       1: "8",
//       2: "9",
//       3: "10",
//       4: "11",
//     },
//     "Ander Bahar 2": {
//       1: "A",
//       2: "B",
//     },
//     "Bollywood Casino": {
//       1: "A",
//       2: "B",
//       3: "C",
//       4: "D",
//       5: "E",
//       6: "F",
//     },
//     Baccarat: {
//       1: "P",
//       2: "B",
//       3: "T",
//     },
//     "Baccarat 2": {
//       1: "P",
//       2: "B",
//       3: "T",
//     },
//     "Teenpatti open": {
//       0: "R",
//     },
//     "Casino war": {
//       0: "R",
//     },
//     "3 Card": {
//       0: "R",
//     },
//     "Cricket Match 20-20": {
//       1: (
//         <img
//           src={ball.find((v) => v.name.includes("Run 1")).ball}
//           className=""
//         />
//       ),
//       2: (
//         <img
//           src={ball.find((v) => v.name.includes("Run 2")).ball}
//           className=""
//         />
//       ),
//       3: (
//         <img
//           src={ball.find((v) => v.name.includes("Run 3")).ball}
//           className=""
//         />
//       ),
//       4: (
//         <img
//           src={ball.find((v) => v.name.includes("Run 4")).ball}
//           className=""
//         />
//       ),
//       5: (
//         <img
//           src={ball.find((v) => v.name.includes("Run 5")).ball}
//           className=""
//         />
//       ),
//       6: (
//         <img
//           src={ball.find((v) => v.name.includes("Run 6")).ball}
//           className=""
//         />
//       ),
//       7: (
//         <img
//           src={ball.find((v) => v.name.includes("Run 7")).ball}
//           className=""
//         />
//       ),
//       8: (
//         <img
//           src={ball.find((v) => v.name.includes("Run 8")).ball}
//           className=""
//         />
//       ),
//       9: (
//         <img
//           src={ball.find((v) => v.name.includes("Run 9")).ball}
//           className=""
//         />
//       ),
//       10: (
//         <img
//           src={ball.find((v) => v.name.includes("Run 10")).ball}
//           className=""
//         />
//       ),
//     },
//     "1 Day Dragon Tiger": {
//       1: "D",
//       2: "T",
//     },
//   };

//   const getResultText = (result) => {
//     const gameName = casinoResult?.casinoResults[0]?.casinoGameName;
//     return resultMappings[gameName]?.[result] || "";
//   };

//   const getCard = (player, item) => {
//     if (!item?.cards) {
//       return [];
//     }

//     const cardsArray = item.cards.split(",");
//     switch (player) {
//       case "Player 1":
//         return [cardsArray[0], cardsArray[9], cardsArray[18]];
//       case "Player 2":
//         return [cardsArray[1], cardsArray[10], cardsArray[19]];
//       case "Player 3":
//         return [cardsArray[2], cardsArray[11], cardsArray[20]];
//       case "Player 4":
//         return [cardsArray[3], cardsArray[12], cardsArray[21]];
//       case "Player 5":
//         return [cardsArray[4], cardsArray[13], cardsArray[22]];
//       case "Player 6":
//         return [cardsArray[5], cardsArray[14], cardsArray[23]];
//       case "Player 7":
//         return [cardsArray[6], cardsArray[15], cardsArray[24]];
//       case "Player 8":
//         return [cardsArray[7], cardsArray[16], cardsArray[25]];
//       case "card":
//         return [cardsArray[8], cardsArray[17], cardsArray[26]];
//       default:
//         return [];
//     }
//   };

//   //individual game data
//   let AmarAkbarAnthony = null;
//   let BollyWoodTable = null;
//   let DragonTiger = null;
//   let Lucky7 = null;

//   if (casinoResult?.success) {
//     const desc = casinoResult?.casinoResults?.[0]?.resultData?.desc;

//     AmarAkbarAnthony = getAmarAkbarAnthonyGameData(desc);
//     BollyWoodTable = getBollywoodTableGameData(desc);
//     DragonTiger = getDragonGameData(desc);
//     Lucky7 = getLuckySevenGameData(desc);
//   } else {
//     console.error(casinoResult?.error || "Unknown error occurred");
//     // Optionally, handle the error case by initializing default values or showing a message to the user
//   }

//   const renderGameIndividualResult = (gameName) => {
//     switch (gameName) {
//       case "20-20 Teenpatti":
//         return (
//           <div className="grid grid-cols-2 place-items-center my-4">
//             <div className="col-span-1 w-full place-items-start relative  border-e">
//               <h1 className="md:text-lg flex justify-center items-center text-sm uppercase font-semibold">
//                 Player A
//               </h1>
//               <div className="flex gap-2 items-center justify-center">
//                 {casinoResult?.casinoResults[0]?.resultData?.cards
//                   ?.split(",")
//                   ?.filter((_, index) => index % 2 === 0) // Run only for even indexes
//                   ?.map((item) => (
//                     <img
//                       key={item} // It's a good idea to add a unique key for each mapped item
//                       className="md:h-[54px] h-[34px]"
//                       src={cardsData.find((v) => v.code === item)?.image}
//                       alt={`Card ${item}`}
//                     />
//                   ))}
//               </div>

//               {casinoResult?.casinoResults[0]?.resultData?.win == "1" && (
//                 <div className="absolute text-success text-2xl left-2 top-1/2 animate-bounce">
//                   <i className="ri-trophy-fill" color="green"></i>
//                 </div>
//               )}
//             </div>
//             <div className="col-span-1 w-full place-items-start relative">
//               <h1 className="md:text-lg flex justify-center items-center text-sm uppercase font-semibold">
//                 Player B
//               </h1>
//               <div className="flex gap-2 items-center justify-center">
//                 {casinoResult?.casinoResults[0]?.resultData?.cards
//                   ?.split(",")
//                   ?.filter((_, index) => index % 2 !== 0) // Run only for odd indexes
//                   ?.map((item) => (
//                     <img
//                       key={item} // Adding a unique key for each mapped item
//                       className="md:h-[54px] h-[34px]"
//                       src={cardsData.find((v) => v.code === item)?.image}
//                       alt={`Card ${item}`}
//                     />
//                   ))}
//               </div>

//               {casinoResult?.casinoResults[0]?.resultData?.win == "3" && (
//                 <div className="absolute text-success text-2xl right-2 top-1/2 animate-bounce">
//                   <i className="ri-trophy-fill" color="green"></i>
//                 </div>
//               )}
//             </div>
//           </div>
//         );

//       case "Teenpatti Test":
//         return (
//           <div className="grid md:grid-cols-3 grid-cols-1 gap-10 place-items-center my-4">
//             <div className="col-span-1 md:border-e md:px-4 w-fit md:w-full place-items-start relative">
//               <h1 className="md:text-lg flex justify-center items-center text-sm uppercase font-semibold">
//                 Tiger
//               </h1>
//               <div className="flex gap-1 items-center justify-center">
//                 {casinoResult?.casinoResults[0]?.resultData?.cards
//                   ?.split(",")
//                   ?.filter((_, index) => (index + 0) % 3 === 0) // Run only for indices that are multiples of 3
//                   ?.map((item) => (
//                     <img
//                       className="md:h-[54px] h-[34px] "
//                       src={cardsData.find((v) => v.code == item).image}
//                     />
//                   ))}
//               </div>
//               {casinoResult?.casinoResults[0]?.resultData?.win == "11" && (
//                 <div className="absolute text-success text-2xl -right-10 top-1/2 animate-bounce">
//                   <i className="ri-trophy-fill" color="green"></i>
//                 </div>
//               )}
//             </div>
//             <div className="col-span-1 md:border-e md:px-4 w-fit md:w-full place-items-start relative">
//               <h1 className="md:text-lg flex justify-center items-center text-sm uppercase font-semibold">
//                 Lion
//               </h1>
//               <div className="flex gap-1 items-center justify-center">
//                 {casinoResult?.casinoResults[0]?.resultData?.cards
//                   ?.split(",")
//                   ?.filter((_, index) => (index + 2) % 3 === 0) // Run only for indices 1, 4, 7, etc.
//                   ?.map((item) => (
//                     <img
//                       className="md:h-[54px] h-[34px] "
//                       src={cardsData.find((v) => v.code == item).image}
//                     />
//                   ))}
//               </div>
//               {casinoResult?.casinoResults[0]?.resultData?.win == "21" && (
//                 <div className="absolute text-success text-2xl -left-10 top-1/2 animate-bounce">
//                   <i className="ri-trophy-fill" color="green"></i>
//                 </div>
//               )}
//             </div>
//             <div className="col-span-1 md:border-e md:px-4 w-fit md:w-full place-items-start relative">
//               <h1 className="md:text-lg flex justify-center items-center text-sm uppercase font-semibold">
//                 Dragon
//               </h1>
//               <div className="flex gap-1 items-center justify-center">
//                 {casinoResult?.casinoResults[0]?.resultData?.cards
//                   ?.split(",")
//                   ?.filter((_, index) => (index + 1) % 3 === 0) // Run only for indices 2, 5, 8, etc.
//                   ?.map((item) => (
//                     <img
//                       className="md:h-[54px] h-[34px] "
//                       src={cardsData.find((v) => v.code == item).image}
//                     />
//                   ))}
//               </div>
//               {casinoResult?.casinoResults[0]?.resultData?.win == "31" && (
//                 <div className="absolute text-success text-2xl -left-10 top-1/2 animate-bounce">
//                   <i className="ri-trophy-fill" color="green"></i>
//                 </div>
//               )}
//             </div>
//           </div>
//         );
//       case "Teenpatti onday":
//         return (
//           <div className="grid grid-cols-2 place-items-center my-4">
//             <div className="col-span-1 border-e w-full place-items-start relative">
//               <h1 className="md:text-lg flex justify-center items-center text-sm uppercase font-semibold">
//                 Player A
//               </h1>
//               <div className="flex gap-2 items-center justify-center">
//                 {casinoResult?.casinoResults[0]?.resultData?.cards
//                   ?.split(",")
//                   ?.filter((_, index) => (index + 0) % 2 === 0)
//                   ?.map((item) => (
//                     <img
//                       className="md:h-[54px] h-[34px] "
//                       src={cardsData.find((v) => v.code == item).image}
//                     />
//                   ))}
//               </div>
//               {casinoResult?.casinoResults[0]?.resultData?.win == "1" && (
//                 <div className="absolute text-success text-2xl left-2 top-1/2 animate-bounce">
//                   <i className="ri-trophy-fill" color="green"></i>
//                 </div>
//               )}
//             </div>
//             <div className="col-span-1  w-full place-items-start relative">
//               <h1 className="md:text-lg flex justify-center items-center text-sm uppercase font-semibold">
//                 Player B
//               </h1>
//               <div className="flex gap-2 items-center justify-center">
//                 {casinoResult?.casinoResults[0]?.resultData?.cards
//                   ?.split(",")
//                   ?.filter((_, index) => (index + 1) % 2 === 0) // Run only for indices 1, 4, 7, etc.
//                   ?.map((item) => (
//                     <img
//                       className="md:h-[54px] h-[34px] "
//                       src={cardsData.find((v) => v.code == item).image}
//                     />
//                   ))}
//               </div>
//               {casinoResult?.casinoResults[0]?.resultData?.win == "2" && (
//                 <div className="absolute text-success text-2xl right-2 top-1/2 animate-bounce">
//                   <i className="ri-trophy-fill" color="green"></i>
//                 </div>
//               )}
//             </div>
//           </div>
//         );
//       case "One Day Poker":
//       case "20-20 Poker":
//         return (
//           <>
//             <div className="grid grid-cols-2 place-items-center my-4">
//               <div className="col-span-1 border-e w-full place-items-start relative">
//                 <h1 className="md:text-lg flex justify-center items-center text-sm uppercase font-semibold">
//                   Player A
//                 </h1>
//                 <div className="flex gap-2 items-center justify-center">
//                   {casinoResult?.casinoResults[0]?.resultData?.cards
//                     ?.split(",")
//                     ?.slice(0, 2)
//                     ?.map((item) => (
//                       <img
//                         className="md:h-[54px] h-[34px] "
//                         src={cardsData.find((v) => v.code == item).image}
//                       />
//                     ))}
//                 </div>
//                 {casinoResult?.casinoResults[0]?.resultData?.win == "11" && (
//                   <div className="absolute text-success text-2xl left-5 top-1/2 animate-bounce">
//                     <i className="ri-trophy-fill" color="green"></i>
//                   </div>
//                 )}
//               </div>
//               <div className="col-span-1 w-full place-items-start relative">
//                 <h1 className="md:text-lg flex justify-center items-center text-sm uppercase font-semibold">
//                   Player B
//                 </h1>
//                 <div className="flex gap-2 items-center justify-center">
//                   {casinoResult?.casinoResults[0]?.resultData?.cards
//                     ?.split(",")
//                     ?.slice(2, 4)
//                     ?.map((item) => (
//                       <img
//                         className="md:h-[54px] h-[34px] "
//                         src={cardsData.find((v) => v.code == item).image}
//                       />
//                     ))}
//                 </div>
//                 {casinoResult?.casinoResults[0]?.resultData?.win == "21" && (
//                   <div className="absolute text-success text-2xl right-5 top-1/2 animate-bounce">
//                     <i className="ri-trophy-fill" color="green"></i>
//                   </div>
//                 )}
//               </div>
//             </div>
//             <div className="flex flex-col justify-center items-center border-t  pb-2 w-fit mx-auto place-items-start relative">
//               <h1 className="md:text-lg flex justify-center items-center text-sm uppercase font-semibold">
//                 Table
//               </h1>
//               <div className="flex gap-2 items-center justify-center">
//                 {casinoResult?.casinoResults[0]?.resultData?.cards
//                   ?.split(",")
//                   ?.slice(4, 9)
//                   ?.map((item) => (
//                     <img
//                       className="md:h-[54px] h-[34px] "
//                       src={cardsData.find((v) => v.code == item).image}
//                     />
//                   ))}
//               </div>
//               {casinoResult?.casinoResults[0]?.resultData?.win == "2" && (
//                 <div className="absolute text-success text-2xl right-0 top-1/2 animate-bounce">
//                   <i className="ri-trophy-fill" color="green"></i>
//                 </div>
//               )}
//             </div>
//           </>
//         );
//       case "Poker 6 Player":
//         return (
//           <>
//             <div className="flex flex-col justify-center items-center">
//               <h1 className="text-base md:text-xl">Board Card</h1>
//               <div className="grid grid-cols-5 mt-3">
//                 {casinoResult?.casinoResults[0]?.resultData?.cards
//                   ?.split(",")
//                   .slice(12, 17)
//                   .map((item) => (
//                     <img
//                       key={item}
//                       className="w-2/3"
//                       src={cardsData.find((v) => v.code === item).image}
//                     />
//                   ))}
//               </div>
//             </div>
//             <div className="flex justify-center items-center my-2">
//               <h1 className="text-base md:text-xl ">Player Cards</h1>
//             </div>
//             <div className="flex md:justify-around justify-center md:gap-0 gap-6 items-center my-2">
//               <div className="text-center">
//                 <h1 className="text-base md:text-xl">1</h1>
//                 <div className="grid relative grid-cols-2 mt-3 px-4 md:border-0 border-e">
//                   {casinoResult?.casinoResults[0]?.resultData?.cards
//                     ?.split(",")
//                     .filter((_, index) => index === 0 || index === 6)
//                     .map((item) => (
//                       <img
//                         key={item}
//                         className="w-2/3"
//                         src={cardsData.find((v) => v.code === item)?.image}
//                         alt={`Card ${item}`}
//                       />
//                     ))}
//                   {casinoResult?.casinoResults[0]?.resultData?.win == "11" && (
//                     <div className="absolute text-success text-2xl right-2 top-1/2 animate-bounce">
//                       <i className="ri-trophy-fill" color="green"></i>
//                     </div>
//                   )}
//                 </div>
//               </div>
//               <div className="text-center">
//                 <h1 className="text-base md:text-xl">6</h1>
//                 <div className="grid relative grid-cols-2 mt-3">
//                   {casinoResult?.casinoResults[0]?.resultData?.cards
//                     ?.split(",")
//                     .filter((_, index) => index === 5 || index === 11)
//                     .map((item) => (
//                       <img
//                         key={item}
//                         className="w-2/3"
//                         src={cardsData.find((v) => v.code === item).image}
//                       />
//                     ))}
//                   {casinoResult?.casinoResults[0]?.resultData?.win == "16" && (
//                     <div className="absolute text-success text-2xl -right-3 top-1/2 animate-bounce">
//                       <i className="ri-trophy-fill" color="green"></i>
//                     </div>
//                   )}
//                 </div>
//               </div>
//             </div>
//             <div className="flex md:justify-between mx-5 justify-center md:gap-0 gap-6 items-center my-2">
//               <div className="text-center">
//                 <h1 className="text-base md:text-xl">2</h1>
//                 <div className="grid relative  grid-cols-2 px-4 mt-3 md:border-0 border-e">
//                   {casinoResult?.casinoResults[0]?.resultData?.cards
//                     ?.split(",")
//                     .filter((_, index) => index === 1 || index === 7)
//                     .map((item) => (
//                       <img
//                         key={item}
//                         className="w-2/3"
//                         src={cardsData.find((v) => v.code === item).image}
//                       />
//                     ))}
//                   {casinoResult?.casinoResults[0]?.resultData?.win == "12" && (
//                     <div className="absolute text-success text-2xl right-2  top-1/2 animate-bounce">
//                       <i className="ri-trophy-fill" color="green"></i>
//                     </div>
//                   )}
//                 </div>
//               </div>
//               <div className="text-center">
//                 <h1 className="text-base md:text-xl">5</h1>
//                 <div className="grid relative grid-cols-2  mt-3">
//                   {casinoResult?.casinoResults[0]?.resultData?.cards
//                     ?.split(",")
//                     .filter((_, index) => index === 4 || index === 10)
//                     .map((item) => (
//                       <img
//                         key={item}
//                         className="w-2/3"
//                         src={cardsData.find((v) => v.code === item).image}
//                       />
//                     ))}
//                   {casinoResult?.casinoResults[0]?.resultData?.win == "15" && (
//                     <div className="absolute text-success text-2xl -right-3 top-1/2 animate-bounce">
//                       <i className="ri-trophy-fill" color="green"></i>
//                     </div>
//                   )}
//                 </div>
//               </div>
//             </div>
//             <div className="flex md:justify-around justify-center md:gap-0 gap-6 items-center my-2">
//               <div className="text-center">
//                 <h1 className="text-base md:text-xl">3</h1>
//                 <div className="grid relative grid-cols-2 px-4 md:border-0 border-e mt-3">
//                   {casinoResult?.casinoResults[0]?.resultData?.cards
//                     ?.split(",")
//                     .filter((_, index) => index === 2 || index === 8)
//                     .map((item) => (
//                       <img
//                         key={item}
//                         className="w-2/3"
//                         src={cardsData.find((v) => v.code === item).image}
//                       />
//                     ))}
//                   {casinoResult?.casinoResults[0]?.resultData?.win == "13" && (
//                     <div className="absolute text-success text-2xl right-2 top-1/2 animate-bounce">
//                       <i className="ri-trophy-fill" color="green"></i>
//                     </div>
//                   )}
//                 </div>
//               </div>
//               <div className="text-center">
//                 <h1 className="text-base md:text-xl">4</h1>
//                 <div className="grid relative grid-cols-2 mt-3">
//                   {casinoResult?.casinoResults[0]?.resultData?.cards
//                     ?.split(",")
//                     .filter((_, index) => index === 3 || index === 9)
//                     .map((item) => (
//                       <img
//                         key={item}
//                         className="w-2/3"
//                         src={cardsData.find((v) => v.code === item).image}
//                       />
//                     ))}
//                   {casinoResult?.casinoResults[0]?.resultData?.win == "14" && (
//                     <div className="absolute text-success text-2xl -right-3 top-1/2 animate-bounce">
//                       <i className="ri-trophy-fill" color="green"></i>
//                     </div>
//                   )}
//                 </div>
//               </div>
//             </div>
//           </>
//         );
//       case "Ander Bahar":
//         return (
//           <div className=" max-w-[80%] mx-auto my-3">
//             <div className="grid grid-cols-1 place-items-center my-4">
//               <div className="col-span-1 w-full place-items-start relative">
//                 <h4 className=" flex justify-center mb-2 items-center text-sm font-semibold">
//                   Ander
//                 </h4>
//                 <SliderForModal
//                   data={
//                     casinoResult?.casinoResults[0]?.resultData?.cards?.split(
//                       "*"
//                     )[0]
//                   }
//                 />
//                 <h4 className=" flex justify-center mb-2 items-center text-sm font-semibold">
//                   Bahar
//                 </h4>
//                 <SliderForModal
//                   data={
//                     casinoResult?.casinoResults[0]?.resultData?.cards?.split(
//                       "*"
//                     )[1]
//                   }
//                 />
//               </div>
//             </div>
//           </div>
//         );
//       case "Lucky 7":
//       case "Lucky7 B":
//         return (
//           <div className="grid grid-cols-1 place-items-center my-4">
//             <div className="col-span-1 w-full place-items-start relative">
//               <div className="flex gap-2 items-center justify-center">
//                 {casinoResult?.casinoResults[0]?.resultData?.cards
//                   ?.split(",")
//                   ?.slice(0, 3)
//                   ?.map((item) => (
//                     <img
//                       className="md:h-[54px] h-[34px] "
//                       src={cardsData.find((v) => v.code == item).image}
//                     />
//                   ))}
//               </div>

//               <div className="flex flex-col justify-center items-center mt-4">
//                 {Lucky7 && (
//                   <div className="shadow-2xl border border-1 p-4 ">
//                     <div className="flex flex-col">
//                       <div className="text-black/60 text-md font-normal">
//                         Winner :
//                         <span className="mx-1 text-black">{Lucky7.winner}</span>
//                       </div>
//                     </div>

//                     <div className="text-black/60 text-md font-normal">
//                       Odd/Even:
//                       <span className="mx-1 text-black">{Lucky7.type}</span>
//                     </div>
//                     <div className="text-black/60 text-md font-normal">
//                       Color:
//                       <span className="mx-1 text-black">{Lucky7.color}</span>
//                     </div>

//                     <div className="text-black/60 text-md font-normal">
//                       Card:
//                       <span className="mx-1 text-black">{Lucky7.card}</span>
//                     </div>
//                   </div>
//                 )}
//               </div>
//             </div>
//           </div>
//         );
//       case "Amar Akbar Anthony":
//         return (
//           <div className="grid grid-cols-1 place-items-center my-4">
//             <div className="col-span-1 w-full place-items-start relative">
//               <div className="flex gap-2 items-center justify-center">
//                 {casinoResult?.casinoResults[0]?.resultData?.cards
//                   ?.split(",")
//                   ?.slice(0, 3)
//                   ?.map((item) => (
//                     <img
//                       className="md:h-[54px] h-[34px] "
//                       src={cardsData.find((v) => v.code == item).image}
//                     />
//                   ))}
//               </div>

//               <div className="flex flex-col justify-center items-center mt-4">
//                 {AmarAkbarAnthony && (
//                   <div className="shadow-2xl border border-1 p-4 ">
//                     <div className="flex flex-col">
//                       <div className="text-black/60 text-md font-normal">
//                         Winner :
//                         <span className="mx-1 text-black">
//                           {AmarAkbarAnthony.winner}
//                         </span>
//                       </div>
//                     </div>

//                     <div className="text-black/60 text-md font-normal">
//                       Odd/Even:
//                       <span className="mx-1 text-black">
//                         {AmarAkbarAnthony.type}
//                       </span>
//                     </div>
//                     <div className="text-black/60 text-md font-normal">
//                       Color:
//                       <span className="mx-1 text-black">
//                         {AmarAkbarAnthony.color}
//                       </span>
//                     </div>
//                     <div className="text-black/60 text-md font-normal">
//                       Under/Over:
//                       <span className="mx-1 text-black">
//                         {AmarAkbarAnthony.underOver}
//                       </span>
//                     </div>
//                     <div className="text-black/60 text-md font-normal">
//                       Card:
//                       <span className="mx-1 text-black">
//                         {AmarAkbarAnthony.card}
//                       </span>
//                     </div>
//                   </div>
//                 )}
//               </div>
//             </div>
//           </div>
//         );
//       case "Bollywood Casino":
//         return (
//           <div className="grid grid-cols-1 place-items-center my-4">
//             <div className="col-span-1 w-full place-items-start relative">
//               <div className="flex gap-2 items-center justify-center">
//                 {casinoResult?.casinoResults[0]?.resultData?.cards
//                   ?.split(",")
//                   ?.slice(0, 3)
//                   ?.map((item) => (
//                     <img
//                       className="md:h-[54px] h-[34px] "
//                       src={cardsData.find((v) => v.code == item).image}
//                     />
//                   ))}
//               </div>

//               <div className="flex flex-col justify-center items-center mt-4">
//                 {BollyWoodTable && (
//                   <div className="shadow-2xl border border-1 p-4 ">
//                     <div className="flex flex-col">
//                       <div className="text-black/60 text-md font-normal">
//                         Winner :
//                         <span className="mx-1 text-black">
//                           {BollyWoodTable.winner}
//                         </span>
//                       </div>
//                     </div>

//                     <div className="text-black/60 text-md font-normal">
//                       Odd/Even:
//                       <span className="mx-1 text-black">
//                         {BollyWoodTable.type}
//                       </span>
//                     </div>
//                     <div className="text-black/60 text-md font-normal">
//                       Color:
//                       <span className="mx-1 text-black">
//                         {BollyWoodTable.color}
//                       </span>
//                     </div>
//                     <div className="text-black/60 text-md font-normal">
//                       Dulha Dulhan/Barati:
//                       <span className="mx-1 text-black">
//                         {BollyWoodTable.movieType}
//                       </span>
//                     </div>
//                     <div className="text-black/60 text-md font-normal">
//                       Card:
//                       <span className="mx-1 text-black">
//                         {BollyWoodTable.card}
//                       </span>
//                     </div>
//                   </div>
//                 )}
//               </div>
//             </div>
//           </div>
//         );
//       case "Five Cricket":
//       case "Super Over":
//         return (
//           <div className="grid grid-cols-1 place-items-center my-4">
//             <div className="col-span-1 w-full place-items-start relative">
//               <p className="flex justify-center items-center">
//                 {casinoResult?.casinoResults[0]?.resultData?.desc}{" "}
//                 <span>
//                   {" "}
//                   | Winner :{" "}
//                   {casinoResult?.casinoResults[0]?.resultData?.win == "1"
//                     ? "AUS"
//                     : "IND"}
//                 </span>
//               </p>
//             </div>
//           </div>
//         );
//       case "32 Card A":
//       case "32 Cards B":
//         return (
//           <div className="grid grid-cols-1 place-items-center my-4">
//             <div className="col-span-1 w-full place-items-start relative">
//               <div className="flex flex-col gap-2 items-center justify-center">
//                 {casinoResult?.casinoResults[0]?.resultData?.cards
//                   ?.split(",")
//                   ?.slice(0, 4)
//                   ?.map((item, index) => (
//                     <div className="flex justify-center relative items-center gap-2">
//                       <h1> {`Player ${index + 8} :`}</h1>

//                       <img
//                         className="md:h-[54px] h-[34px] "
//                         src={cardsData.find((v) => v.code == item).image}
//                       />

//                       {getResultText(
//                         casinoResult?.casinoResults[0]?.resultData?.win
//                       ) ==
//                         index + 8 && (
//                         <div className="absolute text-success text-2xl -right-10 top-1/4 animate-bounce">
//                           <i className="ri-trophy-fill" color="green"></i>
//                         </div>
//                       )}
//                     </div>
//                   ))}
//               </div>
//             </div>
//           </div>
//         );
//       case "Race 20":
//         return (
//           <>
//             <div className="flex flex-col justify-center items-center gap-2">
//               <div className="flex justify-evenly w-full">
//                 <div>
//                   {cardShape.map((item) => (
//                     <div key={item.code} className="flex items-center">
//                       <div>
//                         <img className="w-[44px]" src={item.image} />
//                       </div>
//                       <div className="flex relative">
//                         {casinoResult?.casinoResults[0]?.resultData?.cards
//                           ?.split(",")
//                           .filter((v) => v.includes(item.code))
//                           .map((filteredCard) => {
//                             const card = cardsData.find(
//                               (card) => card.code === filteredCard
//                             );
//                             if (card && card.code.includes(item.code)) {
//                               card.codeRace = item.codeRace;
//                             }

//                             return card ? (
//                               <div key={card.codeRace} className="">
//                                 <img
//                                   className="max-h-[44px]"
//                                   key={card.code}
//                                   src={card.image}
//                                   alt={card.code}
//                                 />

//                                 {card.codeRace ==
//                                   casinoResult?.casinoResults[0]?.resultData
//                                     ?.win && (
//                                   <div className="absolute text-success text-2xl top-3 -right-[75%] animate-bounce">
//                                     <i
//                                       className="ri-trophy-fill"
//                                       color="green"
//                                     ></i>
//                                   </div>
//                                 )}
//                               </div>
//                             ) : null;
//                           })}
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//                 <div className=" h-full text-lg font-semibold  w-fit px-3 py-1 border-blue-400 flex flex-col justify-center items-center border-2">
//                   <h1>W</h1>
//                   <h1>I</h1>
//                   <h1>N</h1>
//                   <h1>N</h1>
//                   <h1>E</h1>
//                   <h1>R</h1>
//                 </div>
//               </div>
//             </div>
//             <p className="flex my-3 justify-center items-center font-normal text-sm">
//               Result:{casinoResult?.casinoResults[0]?.resultData?.desc}
//             </p>
//           </>
//         );
//       case "Ander Bahar 2":
//         return (
//           <>
//             <div className="grid grid-cols-1 place-items-center my-4 ">
//               <div className="col-span-1 w-full place-items-start relative">
//                 <div className="flex gap-2 w-full items-center justify-center">
//                   <div className="flex w-full items-center gap-4">
//                     <div className="flex w-10 flex-col items-center justify-center gap-2">
//                       <h1 className="text-black text-xs md:text-sm my-0 font-semibold uppercase">
//                         A
//                       </h1>

//                       <h1 className="text-black text-xs md:text-sm my-0 font-semibold uppercase">
//                         B
//                       </h1>
//                     </div>

//                     <div className="flex w-full items-center gap-4">
//                       {/* first card */}
//                       <div className="">
//                         <img
//                           src={
//                             cardsData.find(
//                               (c) =>
//                                 c.code ==
//                                 casinoResult?.casinoResults[0]?.resultData?.cards?.split(
//                                   ","
//                                 )[0]
//                             )?.image
//                           }
//                           className="h-[44px] md:h-[54px] rounded-sm img-fluid"
//                           alt={
//                             cardsData.find(
//                               (c) =>
//                                 c.code ==
//                                 casinoResult?.casinoResults[0]?.resultData?.cards?.split(
//                                   ","
//                                 )[0]
//                             )?.name
//                           }
//                         />
//                       </div>
//                       {/* other cards */}

//                       <div className="flex w-full flex-col gap-2">
//                         <div className="flex gap-8 text-white">
//                           <div className="w-28">
//                             <img
//                               src={
//                                 cardsData.find(
//                                   (c) =>
//                                     c.code ==
//                                     casinoResult?.casinoResults[0]?.resultData?.cards?.split(
//                                       ","
//                                     )[2]
//                                 )?.image
//                               }
//                               className="h-[44px] md:h-[54px] rounded-sm img-fluid"
//                               alt={
//                                 cardsData.find(
//                                   (c) =>
//                                     c.code ==
//                                     casinoResult?.casinoResults[0]?.resultData?.cards?.split(
//                                       ","
//                                     )[2]
//                                 )?.name
//                               }
//                             />
//                           </div>
//                           <div className="w-full flex flex-col items-center">
//                             <div className="flex  gap-1  justify-center overflow-auto no-scrollbar items-center">
//                               {casinoResult?.casinoResults[0]?.resultData?.cards
//                                 ?.split(",")
//                                 .slice(3, 51)
//                                 .filter((_, index) => index % 2 !== 0)
//                                 .map((value) => {
//                                   let card;
//                                   if (value != "1") {
//                                     card = cardsData.find(
//                                       (c) => c.code === value
//                                     );
//                                   } else {
//                                     null;
//                                   }

//                                   return card ? (
//                                     <img
//                                       key={value}
//                                       src={card.image}
//                                       className="h-[44px] md:h-[54px] rounded-sm img-fluid"
//                                       alt={card.name}
//                                     />
//                                   ) : null;
//                                 })}
//                             </div>
//                           </div>
//                         </div>
//                         <div className="flex gap-8 text-white">
//                           <div className="w-28">
//                             <img
//                               src={
//                                 cardsData.find(
//                                   (c) =>
//                                     c.code ==
//                                     casinoResult?.casinoResults[0]?.resultData?.cards?.split(
//                                       ","
//                                     )[1]
//                                 )?.image
//                               }
//                               className="h-[44px] md:h-[54px] rounded-sm img-fluid"
//                               alt={
//                                 cardsData.find(
//                                   (c) =>
//                                     c.code ==
//                                     casinoResult?.casinoResults[0]?.resultData?.cards?.split(
//                                       ","
//                                     )[1]
//                                 )?.name
//                               }
//                             />
//                           </div>
//                           <div className="w-full flex flex-col items-center">
//                             <div className="flex justify-center gap-1    overflow-auto no-scrollbar items-center">
//                               {casinoResult?.casinoResults[0]?.resultData?.cards
//                                 ?.split(",")
//                                 .slice(3, 51)
//                                 .filter((_, index) => index % 2 === 0)
//                                 .map((value) => {
//                                   let card;
//                                   if (value != "1") {
//                                     card = cardsData.find(
//                                       (c) => c.code === value
//                                     );
//                                   } else {
//                                     null;
//                                   }

//                                   return card ? (
//                                     <img
//                                       key={value}
//                                       src={card.image}
//                                       className="h-[44px] md:h-[54px] rounded-sm img-fluid"
//                                       alt={card.name}
//                                     />
//                                   ) : null;
//                                 })}
//                             </div>
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="flex flex-col justify-center items-center mt-4">
//                   <div className="flex flex-col justify-center items-center mt-4">
//                     <div className="shadow-2xl border border-1 p-4 ">
//                       <div className="flex flex-col">
//                         <div className="text-black/60 text-md font-normal">
//                           Winner :
//                           <span className="mx-1 text-black">
//                             {" "}
//                             {casinoResult?.casinoResults[0]?.resultData?.win ==
//                             "1"
//                               ? "Ander"
//                               : "Bahar"}
//                           </span>
//                         </div>
//                       </div>

//                       <div className="text-black/60 text-md font-normal">
//                         Suit:
//                         <span className="mx-1 text-black">
//                           {
//                             cardShapeForAndarBahar.find(
//                               (c) =>
//                                 c.code ==
//                                 casinoResult?.casinoResults[0]?.resultData?.cards
//                                   ?.split(",")[0]
//                                   .substring(1)
//                             ).dragonT
//                           }
//                         </span>
//                       </div>
//                       <div className="text-black/60 text-md font-normal">
//                         Odd/Even:
//                         <span className="mx-1 text-black">
//                           {(() => {
//                             const card =
//                               casinoResult?.casinoResults[0]?.resultData?.cards
//                                 ?.split(",")[0]
//                                 ?.slice(0, -2);
//                             const cardValues = {
//                               A: 1,
//                               K: 13,
//                               Q: 12,
//                               J: 11,
//                               2: 2,
//                               3: 3,
//                               4: 4,
//                               5: 5,
//                               6: 6,
//                               7: 7,
//                               8: 8,
//                               9: 9,
//                               10: 10,
//                             };
//                             const value = cardValues[card];
//                             return value !== undefined
//                               ? value % 2 === 0
//                                 ? "Even"
//                                 : "Odd"
//                               : null;
//                           })()}
//                         </span>
//                       </div>

//                       <div className="text-black/60 text-md font-normal">
//                         Joker:
//                         <span className="mx-1 text-black">
//                           {casinoResult?.casinoResults[0]?.resultData?.cards
//                             ?.split(",")[0]
//                             .slice(0, -2)}
//                         </span>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </>
//         );
//       case "Baccarat":
//       case "Baccarat 2":
//         return (
//           <div className="grid grid-cols-2 place-items-center my-4">
//             <div className="col-span-1 border-e w-full place-items-start relative">
//               <h1 className="md:text-lg flex justify-center items-center text-sm uppercase font-semibold">
//                 Player
//               </h1>
//               <div className="flex gap-2 items-center justify-center">
//                 {casinoResult?.casinoResults[0]?.resultData?.cards
//                   ?.split(",")
//                   ?.map((item, idx) => {
//                     const isTargetIndex = idx === 0 || idx === 2 || idx === 4;

//                     if (isTargetIndex) {
//                       return (
//                         <>
//                           {item == "1" ? null : (
//                             <img
//                               key={idx}
//                               className={`md:h-[54px] h-[34px] ${
//                                 idx === 4 ? "rotate-90" : ""
//                               }`}
//                               src={
//                                 cardsData.find((v) => v.code === item)?.image
//                               }
//                               alt={`Image ${idx}`}
//                             />
//                           )}
//                         </>
//                       );
//                     }
//                     return null;
//                   })}
//               </div>
//               {casinoResult?.casinoResults[0]?.resultData?.win == "1" && (
//                 <div className="absolute text-success text-2xl left-2 top-1/2 animate-bounce">
//                   <i className="ri-trophy-fill" color="green"></i>
//                 </div>
//               )}
//             </div>
//             <div className="col-span-1 w-full place-items-start relative">
//               <h1 className="md:text-lg flex justify-center items-center text-sm uppercase font-semibold">
//                 Banker
//               </h1>
//               <div className="flex gap-2 items-center justify-center">
//                 {casinoResult?.casinoResults[0]?.resultData?.cards
//                   ?.split(",")
//                   ?.map((item, idx) => {
//                     const isTargetIndex = idx === 1 || idx === 3 || idx === 5;

//                     if (isTargetIndex) {
//                       return (
//                         <>
//                           {item == "1" ? null : (
//                             <img
//                               key={idx}
//                               className={`md:h-[54px] h-[34px] ${
//                                 idx === 5 ? "-rotate-90" : ""
//                               }`}
//                               src={
//                                 cardsData.find((v) => v.code === item)?.image
//                               }
//                               alt={`Image ${idx}`}
//                             />
//                           )}
//                         </>
//                       );
//                     }
//                     return null;
//                   })}
//               </div>

//               {casinoResult?.casinoResults[0]?.resultData?.win == "2" && (
//                 <div className="absolute text-success text-2xl right-2 top-1/2 animate-bounce">
//                   <i className="ri-trophy-fill" color="green"></i>
//                 </div>
//               )}
//             </div>
//           </div>
//         );
//       case "Teenpatti open":
//         return (
//           <>
//             <div className="grid md:grid-cols-4 grid-cols-3 mx-2 gap-2 place-items-center my-4">
//               <div className="col-span-1 w-full place-items-start relative">
//                 <h1 className="flex font-semibold mb-1 justify-center items-center">
//                   Player 1
//                 </h1>
//                 <div className="flex justify-center items-center gap-1">
//                   {getCard(
//                     "Player 1",
//                     casinoResult?.casinoResults[0]?.resultData
//                   ).map((item) => (
//                     <>
//                       <img
//                         src={cardsData.find((v) => v.code == item)?.image}
//                         className="h-8"
//                       />
//                       <div className="absolute text-success text-lg -left-2 top-1/2 animate-bounce">
//                         {casinoResult?.casinoResults[0]?.resultData?.sid.includes(
//                           "1"
//                         ) && <i className="ri-trophy-fill" color="green"></i>}
//                       </div>
//                     </>
//                   ))}
//                 </div>
//               </div>
//               <div className="col-span-1 w-full place-items-start relative">
//                 <h1 className="flex font-semibold mb-1 justify-center items-center">
//                   Player 2
//                 </h1>
//                 <div className="flex justify-center items-center gap-1">
//                   {getCard(
//                     "Player 2",
//                     casinoResult?.casinoResults[0]?.resultData
//                   )?.map((item) => (
//                     <>
//                       <img
//                         src={cardsData.find((v) => v.code == item)?.image}
//                         className="h-8"
//                       />
//                       <div className="absolute text-success text-lg -left-2 top-1/2 animate-bounce">
//                         {casinoResult?.casinoResults[0]?.resultData?.sid.includes(
//                           "2"
//                         ) && <i className="ri-trophy-fill" color="green"></i>}
//                       </div>
//                     </>
//                   ))}
//                 </div>
//               </div>
//               <div className="col-span-1 w-full place-items-start relative">
//                 <h1 className="flex font-semibold mb-1 justify-center items-center">
//                   Player 3
//                 </h1>
//                 <div className="flex justify-center items-center gap-1">
//                   {getCard(
//                     "Player 3",
//                     casinoResult?.casinoResults[0]?.resultData
//                   ).map((item) => (
//                     <>
//                       <img
//                         src={cardsData.find((v) => v.code == item)?.image}
//                         className="h-8"
//                       />
//                       <div className="absolute text-success text-lg -left-2 top-1/2 animate-bounce">
//                         {casinoResult?.casinoResults[0]?.resultData?.sid.includes(
//                           "3"
//                         ) && <i className="ri-trophy-fill" color="green"></i>}
//                       </div>
//                     </>
//                   ))}
//                 </div>
//               </div>
//               <div className="col-span-1 w-full place-items-start relative">
//                 <h1 className="flex font-semibold mb-1 justify-center items-center">
//                   Player 4
//                 </h1>
//                 <div className="flex justify-center items-center gap-1">
//                   {getCard(
//                     "Player 4",
//                     casinoResult?.casinoResults[0]?.resultData
//                   ).map((item) => (
//                     <>
//                       <img
//                         src={cardsData.find((v) => v.code == item)?.image}
//                         className="h-8"
//                       />
//                       <div className="absolute text-success text-lg -left-2 top-1/2 animate-bounce">
//                         {casinoResult?.casinoResults[0]?.resultData?.sid.includes(
//                           "4"
//                         ) && <i className="ri-trophy-fill" color="green"></i>}
//                       </div>
//                     </>
//                   ))}
//                 </div>
//               </div>
//               <div className="col-span-1 w-full place-items-start relative">
//                 <h1 className="flex font-semibold mb-1 justify-center items-center">
//                   Player 5
//                 </h1>
//                 <div className="flex justify-center items-center gap-1">
//                   {getCard(
//                     "Player 5",
//                     casinoResult?.casinoResults[0]?.resultData
//                   ).map((item) => (
//                     <>
//                       <img
//                         src={cardsData.find((v) => v.code == item)?.image}
//                         className="h-8"
//                       />
//                       <div className="absolute text-success text-lg -left-2 top-1/2 animate-bounce">
//                         {casinoResult?.casinoResults[0]?.resultData?.sid.includes(
//                           "5"
//                         ) && <i className="ri-trophy-fill" color="green"></i>}
//                       </div>
//                     </>
//                   ))}
//                 </div>
//               </div>
//               <div className="col-span-1 w-full place-items-start relative">
//                 <h1 className="flex font-semibold mb-1 justify-center items-center">
//                   Player 6
//                 </h1>
//                 <div className="flex justify-center items-center gap-1">
//                   {getCard(
//                     "Player 6",
//                     casinoResult?.casinoResults[0]?.resultData
//                   ).map((item) => (
//                     <>
//                       <img
//                         src={cardsData.find((v) => v.code == item)?.image}
//                         className="h-8"
//                       />
//                       <div className="absolute text-success text-lg -left-2 top-1/2 animate-bounce">
//                         {casinoResult?.casinoResults[0]?.resultData?.sid.includes(
//                           "6"
//                         ) && <i className="ri-trophy-fill" color="green"></i>}
//                       </div>
//                     </>
//                   ))}
//                 </div>
//               </div>
//               <div className="col-span-1 w-full place-items-start relative">
//                 <h1 className="flex font-semibold mb-1 justify-center items-center">
//                   Player 7
//                 </h1>
//                 <div className="flex justify-center items-center gap-1">
//                   {getCard(
//                     "Player 7",
//                     casinoResult?.casinoResults[0]?.resultData
//                   ).map((item) => (
//                     <>
//                       <img
//                         src={cardsData.find((v) => v.code == item)?.image}
//                         className="h-8"
//                       />
//                       <div className="absolute text-success text-lg -left-2 top-1/2 animate-bounce">
//                         {casinoResult?.casinoResults[0]?.resultData?.sid.includes(
//                           "7"
//                         ) && <i className="ri-trophy-fill" color="green"></i>}
//                       </div>
//                     </>
//                   ))}
//                 </div>
//               </div>
//               <div className="col-span-1 w-full place-items-start relative">
//                 <h1 className="flex font-semibold mb-1 justify-center items-center">
//                   Player 8
//                 </h1>
//                 <div className="flex justify-center items-center gap-1">
//                   {getCard(
//                     "Player 8",
//                     casinoResult?.casinoResults[0]?.resultData
//                   ).map((item) => (
//                     <>
//                       <img
//                         src={cardsData.find((v) => v.code == item)?.image}
//                         className="h-8"
//                       />
//                       <div className="absolute text-success text-lg -left-2 top-1/2 animate-bounce">
//                         {casinoResult?.casinoResults[0]?.resultData?.sid.includes(
//                           "8"
//                         ) && <i className="ri-trophy-fill" color="green"></i>}
//                       </div>
//                     </>
//                   ))}
//                 </div>
//               </div>
//             </div>
//             <div className="flex flex-col justify-center items-center">
//               <h1 className="flex font-semibold mb-1 justify-center items-center">
//                 Dealer
//               </h1>
//               <div className="flex justify-center items-center gap-1">
//                 {getCard(
//                   "card",
//                   casinoResult?.casinoResults[0]?.resultData
//                 ).map((item) => (
//                   <>
//                     <img
//                       src={cardsData.find((v) => v.code == item)?.image}
//                       className="h-8"
//                     />
//                   </>
//                 ))}
//               </div>
//             </div>
//           </>
//         );
//       case "Casino war":
//         return (
//           <>
//             <div className="flex flex-col justify-center items-center">
//               <h2 className="text-sm font-semibold uppercase">Dealer</h2>
//               {casinoResult?.casinoResults[0]?.resultData?.cards
//                 ?.split(",")
//                 ?.slice(6, 7)
//                 ?.map((item, index) => (
//                   <>
//                     <img
//                       key={index}
//                       className="md:h-[54px] mb-4 h-[34px] "
//                       src={cardsData.find((v) => v.code == item).image}
//                     />
//                   </>
//                 ))}
//             </div>

//             <div className="flex md:flex-row flex-col md:gap-10 gap-2 items-center justify-center">
//               {casinoResult?.casinoResults[0]?.resultData?.cards
//                 ?.split(",")
//                 ?.slice(0, 6)
//                 ?.map((item, index) => (
//                   <div className="flex justify-center relative items-center">
//                     <div className="flex  items-center justify-center flex-col">
//                       <h1 className="text-sm font-semibold uppercase">{`Player ${
//                         index + 1
//                       } `}</h1>

//                       <img
//                         className="md:h-12 w-auto mx-3 h-[34px] "
//                         src={cardsData.find((v) => v.code == item).image}
//                       />
//                     </div>
//                     {casinoResult?.casinoResults[0]?.resultData?.sid
//                       ?.split(",")
//                       .includes(String(index + 1)) && (
//                       <div className="absolute text-success md:text-2xl text-xl -right-8 top-1/2 animate-bounce">
//                         <i className="ri-trophy-fill" color="green"></i>
//                       </div>
//                     )}
//                   </div>
//                 ))}
//             </div>

//             <div className="flex flex-col justify-center items-center mt-4">
//               <div className="flex flex-col justify-center items-center mt-4">
//                 {casinoResult?.casinoResults[0]?.resultData?.desc
//                   ?.split("*")
//                   .map((item, index) => {
//                     const parts = item.split("|");
//                     const label = parts[0];
//                     const details = parts.slice(1).join(" | ");

//                     const displayLabel =
//                       index === 0 ? "Result" : index === 1 ? "Dragon" : "Tiger";

//                     return (
//                       <p key={index}>
//                         {index === 0 ? (
//                           `Result: ${label}`
//                         ) : (
//                           <span>{displayLabel}: </span>
//                         )}
//                         {details}
//                       </p>
//                     );
//                   })}
//               </div>
//             </div>
//           </>
//         );
//       case "Cricket Match 20-20":
//         return (
//           <>
//             <div className="grid grid-cols-1 place-items-center my-4">
//               <div className="col-span-1 w-full place-items-start relative">
//                 <div className="flex flex-col justify-center items-center">
//                   <img
//                     className="h-[44px] mb-2"
//                     src={
//                       cardsData?.find(
//                         (card) =>
//                           card.code ==
//                           casinoResult?.casinoResults[0]?.resultData?.cards
//                       )?.image
//                     }
//                   />
//                 </div>

//                 <p className="flex justify-center items-center border shadow-xl w-1/2 my-3 mx-auto">
//                   Run : {casinoResult?.casinoResults[0]?.resultData?.win}
//                 </p>
//               </div>
//             </div>
//           </>
//         );
//       case "20-20 DTL":
//         return (
//           <div className="grid grid-cols-1 place-items-center my-4">
//             <div className="col-span-1 w-full place-items-start relative">
//               <div className="flex gap-2 items-center justify-around">
//                 {casinoResult?.casinoResults[0]?.resultData?.cards
//                   ?.split(",")
//                   ?.slice(0, 3)
//                   ?.map((item, idx) => (
//                     <>
//                       <div className="flex relative ">
//                         <div className="flex flex-col justify-center items-center">
//                           <h2 className="font-semibold md:text-md text-sm md:mb-2 mb-1 text-black">
//                             {idx == 0 ? "Dragon" : "Tiger"}
//                           </h2>
//                           <img
//                             className="md:h-[54px] h-[34px] "
//                             src={cardsData.find((v) => v.code == item).image}
//                           />
//                         </div>
//                         {idx + 1 ==
//                           casinoResult?.casinoResults[0]?.resultData.win && (
//                           <div className="absolute text-success md:text-2xl text-xl -right-14 top-1/2 animate-bounce">
//                             <i className="ri-trophy-fill" color="green"></i>
//                           </div>
//                         )}
//                       </div>
//                     </>
//                   ))}
//               </div>

//               <div className="flex flex-col justify-center items-center mt-4">
//                 <p>
//                   <span>{"Result"}: </span>
//                   {casinoResult?.casinoResults[0]?.resultData?.desc}
//                 </p>
//               </div>
//             </div>
//           </div>
//         );
//       case "20-20 Dragon Tiger 2":
//       case "20-20 Dragon Tiger":
//       case "1 Day Dragon Tiger":
//         return (
//           <div className="grid grid-cols-1 place-items-center my-4">
//             <div className="col-span-1 w-full place-items-start relative">
//               <div className="flex gap-2 items-center justify-around">
//                 {casinoResult?.casinoResults[0]?.resultData?.cards
//                   ?.split(",")
//                   ?.slice(0, 3)
//                   ?.map((item, idx) => (
//                     <>
//                       <div className="flex relative ">
//                         <div className="flex flex-col justify-center items-center">
//                           <h2 className="font-semibold md:text-md text-sm md:mb-2 mb-1 text-black">
//                             {idx == 0 ? "Dragon" : "Tiger"}
//                           </h2>
//                           <img
//                             className="md:h-[54px] h-[34px] "
//                             src={cardsData.find((v) => v.code == item).image}
//                           />
//                         </div>
//                         {idx + 1 ==
//                           casinoResult?.casinoResults[0]?.resultData.win && (
//                           <div className="absolute text-success md:text-2xl text-xl -right-14 top-1/2 animate-bounce">
//                             <i className="ri-trophy-fill" color="green"></i>
//                           </div>
//                         )}
//                       </div>
//                     </>
//                   ))}
//               </div>

//               <div className="flex flex-col justify-center items-center mt-4">
//                 <div className="flex flex-col justify-center items-center mt-4">
//                   {DragonTiger && (
//                     <div className="shadow-2xl border border-1 p-4 ">
//                       <div className="flex flex-col">
//                         <div className="text-black/60 text-md font-normal">
//                           Winner :
//                           <span className="mx-1 text-black">
//                             {DragonTiger.winner}
//                           </span>
//                         </div>

//                         <div className="text-black/60 text-md font-normal">
//                           Pair :
//                           <span className="mx-1 text-black">
//                             {DragonTiger.pair}
//                           </span>
//                         </div>
//                       </div>

//                       <div className="text-black/60 text-md font-normal">
//                         Odd/Even:
//                         <span className="mx-1 text-black">
//                           D: {DragonTiger.dType}
//                         </span>
//                         |
//                         <span className="mx-1 text-black">
//                           T: {DragonTiger.tType}
//                         </span>
//                       </div>
//                       <div className="text-black/60 text-md font-normal">
//                         Color:
//                         <span className="mx-1 text-black">
//                           D: {DragonTiger.dColor}
//                         </span>
//                         |
//                         <span className="mx-1 text-black">
//                           T: {DragonTiger.tColor}
//                         </span>
//                       </div>
//                       <div className="text-black/60 text-md font-normal">
//                         Suit:
//                         <span className="mx-1 text-black">
//                           D: {DragonTiger.dSuit}
//                         </span>
//                         |
//                         <span className="mx-1 text-black">
//                           T: {DragonTiger.tSuit}
//                         </span>
//                       </div>
//                     </div>
//                   )}
//                 </div>
//               </div>
//             </div>
//           </div>
//         );
//       case "3 Card":
//         return (
//           <div className="my-3 max-w-[80%]  mx-auto">
//             <div className="flex gap-2 justify-center items-center my-4">
//               {casinoResult?.casinoResults[0]?.resultData?.cards
//                 ?.split(",")
//                 .map((item) => (
//                   <img
//                     src={cardsData.find((c) => c.code == item)?.image}
//                     className="h-[34px] md:h-[44px] rounded-sm img-fluid"
//                     alt={cardsData.find((c) => c.code == item)?.name}
//                   />
//                 ))}
//             </div>
//           </div>
//         );

//       // Add other game cases here

//       default:
//         return [];
//     }
//   };

//   // <---------------------------------------------------------------- Casino Bet Modal Open Section Ends

//   return (
//     <div className="w-full md:mr-1">
//       <div>
//         <h2 className="mb-4 text-xl py-2 px-4 font-semibold bg-secondaryBackground text-white">
//           Bet History
//         </h2>
//         <div>
//           <div className="w-full px-2 md:p-2 grid grid-cols-1 md:grid-cols-4 gap-4">
//             <div className="w-full">
//               <select
//                 onChange={selectHandler}
//                 className="w-full  h-[5vh] cursor-pointer px-3 rounded outline-none font-medium border border-zinc-400"
//               >
//                 <option disabled selected>
//                   Select Sport
//                 </option>
//                 {/* <option value="all">All</option> */}
//                 <option value="cricket">Cricket</option>
//                 <option value="tennis">Tennis</option>
//                 <option value="soccer">Football</option>
//                 <option value="casino">Casino</option>
//                 <option value="IntCasino">Int. Casino</option>
//               </select>
//             </div>
//             <div className=" w-full flex items-center justify-between  gap-2">
//               <div className="w-full text-black border rounded-md flex justify-between">
//                 <DatePicker
//                   selected={startDate}
//                   onChange={(date) => setStartDate(date)}
//                   className="w-full p-2"
//                   dateFormat="yyyy-MM-dd"
//                   maxDate={new Date()} // Exclude all future dates
//                 />
//                 <i class="ri-calendar-todo-fill m-auto mr-2"></i>
//               </div>
//               <div className="w-full text-black border rounded-md flex justify-between">
//                 <DatePicker
//                   selected={endDate}
//                   onChange={(date) => setEndDate(date)}
//                   className="w-full p-2"
//                   dateFormat="yyyy-MM-dd"
//                   maxDate={new Date()} // Exclude all future dates
//                 />
//                 <i class="ri-calendar-todo-fill m-auto mr-2"></i>
//               </div>
//             </div>
//           </div>

//           <div className="w-full px-2 md:px-0 my-2">
//             <div className=" w-full overflow-x-scroll ">
//               <Table
//                 columns={
//                   activeTab === "casino"
//                     ? columns.filter(
//                         (col) => col.name.props?.children !== "Score/Winner"
//                       )
//                     : columns
//                 }
//                 data={isLoading ? [] : data}
//                 selectableRows={false}
//               />
//             </div>
//           </div>
//         </div>

//         {isModalOpen && (
//           <div className="fixed inset-0 flex items-center justify-center z-50">
//             <div
//               className="absolute inset-0 bg-gray-900 opacity-50"
//               onClick={() => {
//                 setIsModalOpen(!isModalOpen);
//                 setModalData(null);
//                 setMid(null);
//                 setEventId(null);
//               }}
//             ></div>

//             {/* // CASINO-MODAL */}
//             {mid ? (
//               <div className="bg-white md:relative  absolute top-0 w-full z-50  max-w-3xl md:max-w-4xl mx-auto">
//                 <div className="flex bg-secondaryBackground text-white py-3 px-4 justify-between items-center border-b mb-4">
//                   <h2 className="text-xl font-bold">
//                     {modalData?.[0]?.currentBet?.eventName}
//                   </h2>
//                   <button
//                     className=" focus:outline-none"
//                     onClick={() => {
//                       setIsModalOpen(!isModalOpen);
//                     }}
//                   >
//                     <i className="cursor-pointer fa-solid fa-xmark text-red-500 hover:text-red-400"></i>
//                   </button>
//                 </div>
//                 {casinoResult?.success && casinoResult?.casinoResults?.[0] ? (
//                   <div className="my-3 w-full">
//                     {/* Round ID */}
//                     <div>
//                       <h4 className="flex justify-end items-center text-sm font-semibold px-2">
//                         Round Id: {casinoResult.casinoResults[0].mid}
//                       </h4>
//                     </div>

//                     {/* Individual Game Result */}
//                     {renderGameIndividualResult(
//                       casinoResult.casinoResults[0].casinoGameName
//                     )}

//                     {/* Bet History Table */}
//                     <div>
//                       {modalData.length > 0 && (
//                         <IndividualBetHistoryTable data={modalData} />
//                       )}
//                     </div>
//                   </div>
//                 ) : (
//                   <div className="w-full h-full flex justify-center items-center my-4">
//                     {/* Loading Indicator */}
//                     {/* <img
//                       src={cricketBall}
//                       className="w-16 h-16 animate-spin"
//                       alt="Loading"
//                     /> */}
//                   </div>
//                 )}
//               </div>
//             ) : eventId ? (
//               // SPORT MODAL
//               <div className="bg-white md:relative  absolute top-0 w-full z-50  max-w-3xl mx-auto">
//                 <div className="flex bg-secondaryBackground text-white py-3 px-4 justify-between items-center border-b mb-4">
//                   <h2 className="text-xl font-bold">
//                     {modalData?.[0]?.currentBet?.eventName}
//                   </h2>
//                   <button
//                     className=" focus:outline-none"
//                     onClick={() => {
//                       setIsModalOpen(!isModalOpen);
//                     }}
//                   >
//                     <i className="cursor-pointer fa-solid fa-xmark text-red-500 hover:text-red-400"></i>
//                   </button>
//                 </div>
//                 {modalData?.[0] ? (
//                   <div className="my-3 w-full ">
//                     <div>
//                       <h4 className=" flex justify-between items-center text-sm font-semibold px-2 sm:px-4">
//                         <div>
//                           <div>
//                             Odds :{" "}
//                             {modalData?.[0]?.currentBet?.oddType == "match_odds"
//                               ? "# Match"
//                               : modalData?.[0]?.currentBet?.oddType ==
//                                 "bookmaker"
//                               ? "# Bookmaker"
//                               : modalData?.[0]?.currentBet?.oddType == "fancy"
//                               ? "# Fancy"
//                               : ""}
//                           </div>
//                           <div>
//                             Position: {modalData?.[0]?.currentBet?.oddCategory}
//                           </div>
//                         </div>
//                         <div>Event Id: #{eventId}</div>
//                       </h4>
//                     </div>
//                     {/* {renderGameIndividualResult(
//                       casinoResult?.casinoResults[0]?.casinoGameName
//                     )} */}

//                     {/* table */}
//                     <div>
//                       {!modalData.length <= 0 &&
//                         (gameId ? (
//                           <IntCasinoIndividualBetHistoryTable
//                             data={modalData}
//                           /> // For Int. Casino
//                         ) : (
//                           <IndividualBetHistoryTable data={modalData} /> // For Other Sports or Our Casino
//                         ))}
//                     </div>
//                   </div>
//                 ) : (
//                   <div className="w-full h-full flex justify-center items-center my-4">
//                     {/* <img src={cricketBall} className="w-16 h-16 animate-spin" /> */}
//                   </div>
//                 )}
//               </div>
//             ) : null}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default BetHistory;
