import React, { useState, useEffect } from "react";
import { useCookies } from "react-cookie";
import { useQuery } from "react-query";
import {
  getMyCasinoBetHistory,
  getMyQtGamesBetHistory,
  getMySportBetHistory,
} from "../helpers/betHistory";
import moment from "moment";

const MainBetHistory = () => {
  const [cookies, setCookie, removeCookie] = useCookies(["user"]);
  
  // Pehle myData ko initialize karein
  const [myData, setMyData] = useState({ betsHistory: [] });
  
  const [startDate, setStartDate] = useState(() => {
    const today = new Date();
    const oneMonthAgo = new Date(
      today.getFullYear(),
      today.getMonth() - 1,
      today.getDate()
    );
    return oneMonthAgo.toLocaleDateString("en-CA");
  });

  const [endDate, setEndDate] = useState(() => {
    const today = new Date();
    return today.toLocaleDateString("en-CA");
  });

  const [filters, setFilters] = useState({
    type: "1",
    status: "M"
  });

  // Handle filter changes
  const handleFilterChange = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  // BET HISTORY SECTION
  const { isLoading, isError, error, refetch } = useQuery(
    ["bet-history", { cookies, startDate, endDate, filters }],
    async () => {
      try {
        // Individual APIs call karke dekhein
        let cricketBets, soccerBets, tennisBets, casinoBets, intCasinoBets;

        try {
          cricketBets = await getMySportBetHistory({ cookies, sportType: "cricket" });
        } catch (err) {
          cricketBets = { betsHistory: [] };
        }

        try {
          soccerBets = await getMySportBetHistory({ cookies, sportType: "soccer" });
        } catch (err) {
          soccerBets = { betsHistory: [] };
        }

        try {
          tennisBets = await getMySportBetHistory({ cookies, sportType: "tennis" });
        } catch (err) {
          tennisBets = { betsHistory: [] };
        }

        try {
          casinoBets = await getMyCasinoBetHistory({ cookies, startDate, endDate });
        } catch (err) {
          casinoBets = { betsHistory: [] };
        }

        try {
          intCasinoBets = await getMyQtGamesBetHistory({ cookies, startDate, endDate });
        } catch (err) {
          intCasinoBets = { betsHistory: [] };
        }

        // Combine all bets
        const allBetsHistory = [
          ...(cricketBets?.betsHistory || []),
          ...(soccerBets?.betsHistory || []),
          ...(tennisBets?.betsHistory || []),
          ...(casinoBets?.betsHistory || []),
          ...(intCasinoBets?.betsHistory || [])
        ];

        const result = {
          success: true,
          betsHistory: allBetsHistory
        };

        setMyData(result);
        return result;

      } catch (error) {
        const errorResult = { success: false, betsHistory: [], error: error.message };
        setMyData(errorResult);
        return errorResult;
      }
    },
    { 
      enabled: true,
      refetchOnWindowFocus: false,
      retry: 1
    }
  );

  // BET HISTORY TABLE DATA
  const betHistoryData = React.useMemo(() => {
    if (!isLoading && !isError) {
      const data = myData?.betsHistory || [];

      return data.map((data, index) => {
        const profitLossValue = 
          data?.currentBet?.profit !== "" && data?.currentBet?.profit !== undefined
            ? data?.currentBet?.profit
            : data?.currentBet?.loss !== undefined
            ? -data?.currentBet?.loss
            : data?.credit !== undefined
            ? data?.credit
            : data?.debit !== undefined
            ? -data?.debit
            : "0.00";

        const resultStatus = 
          data?.currentBet?.profit !== "" && data?.currentBet?.profit !== undefined
            ? "Won"
            : data?.currentBet?.loss !== undefined
            ? "Lost"
            : data?.credit !== undefined
            ? "Won"
            : data?.debit !== undefined
            ? "Lost"
            : "Pending";

        const sportType = data?.currentBet?.sportType || 
                      (data?.payload?.gameId ? "IntCasino" : "Unknown");

        return {
          description: (
            <div className="text-center">
              <b>{data?.currentBet?.betName || data?.narration || "No Description"}</b>
              <br />
              {data?.currentBet?.eventName || "No Event"}
              <br />
              <small className="text-muted">
                {sportType === 'cricket' ? 'Cricket' :
                 sportType === 'football' ? 'Football' :
                 sportType === 'tennis' ? 'Tennis' :
                 sportType === 'casino' ? 'Casino' :
                 sportType === 'IntCasino' ? 'Int. Casino' : sportType}
              </small>
            </div>
          ),
          side: (
            <div className="text-center">
              <span className={`badge ${
                data?.currentBet?.side === 'BACK' ? 'bg-success' : 
                data?.currentBet?.side === 'LAY' ? 'bg-danger' : 'bg-secondary'
              }`}>
                {data?.currentBet?.side || 'N/A'}
              </span>
            </div>
          ),
          price: (
            <div className="text-center">
              {data?.currentBet?.matchOdd || data?.currentBet?.betRate || '0.00'}
            </div>
          ),
          stake: (
            <div className="text-center">
              {parseFloat(data?.currentBet?.stake || data?.stake || '0')?.toFixed(2)}
            </div>
          ),
          date: (
            <div className="text-center">
              {moment(data?.betPlacedAt || data?.createdAt || data?.placedAt).format("DD/MM hh:mm A")}
            </div>
          ),
          pl: (
            <div className="text-center">
              <b className={profitLossValue >= 0 ? "text-success" : "text-danger"}>
                {typeof profitLossValue === 'number' ? profitLossValue.toFixed(2) : profitLossValue}
              </b>
              <br />
              <span className={`badge ${
                resultStatus === 'Won' ? 'bg-success' : 
                resultStatus === 'Lost' ? 'bg-danger' : 'bg-warning'
              }`}>
                {resultStatus}
              </span>
            </div>
          ),
        };
      });
    }
    return [];
  }, [myData, isLoading, isError]);

  return (
    <div className="content-page m-0">
      <div className="content">
        <div className="container ">
          <div className="account-ui" style={{marginTop:'0px '}}>
            {/* Filter Section */}
            <div id="filter" className="ng-star-inserted">
              <div className="row g-2 row-cols-lg-5 align-items-center justify-content-center">
                {/* Start Date */}
                <div className="col-md-2 col-6 mb-sm-1">
                  <input 
                    type="date" 
                    className="form-control"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                  />
                </div>
                
                {/* End Date */}
                <div className="col-md-2 col-6 mb-sm-1">
                  <input 
                    type="date" 
                    className="form-control"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                  />
                </div>
                
                {/* Type Select - Bet History / Deleted Bet History */}
                <div className="col-md-2 col-6 mb-sm-1">
                  <select 
                    name="type"
                    className="form-control"
                    value={filters.type}
                    onChange={(e) => handleFilterChange('type', e.target.value)}
                  >
                    <option value="1">Bet History</option>
                    <option value="0">Deleted Bet History</option>
                  </select>
                </div>
                
                {/* Status Select */}
                <div className="col-md-2 col-6 mb-sm-1">
                  <select 
                    name="status"
                    title="Bet Status"
                    className="form-control"
                    value={filters.status}
                    onChange={(e) => handleFilterChange('status', e.target.value)}
                  >
                    <option value="M">MATCHED</option>
                    <option value="P">PAST</option>
                  </select>
                </div>
                
                {/* Search Button */}
                <div className="col-md-2 col-6 mb-sm-1">
                  <button 
                    className="btn-get waves-effect waves-light"
                    onClick={() => refetch()}
                    disabled={isLoading}
                  >
                    {isLoading ? "Loading..." : "Search"}
                  </button>
                </div>
              </div>
            </div>

            {/* Table Section */}
            <div className="table-responsive">
              <table className="table table-bordered table-striped" style={{tableLayout:'auto'}}>
                <thead>
                  <tr>
                    <th className="text-center text-capitalize">description</th>
                    <th className="text-center text-capitalize">side</th>
                    <th className="text-center text-capitalize">price</th>
                    <th className="text-center text-capitalize">stake</th>
                    <th className="text-center text-capitalize">date</th>
                    <th className="text-center text-capitalize">P/L</th>
                  </tr>
                </thead>
                <tbody>
                  {isLoading ? (
                    <tr>
                      <td colSpan="6" className="text-center py-4">
                        <div className="spinner-border text-primary" role="status">
                          <span className="visually-hidden">Loading...</span>
                        </div>
                        <p className="mt-2">Loading all bet history...</p>
                      </td>
                    </tr>
                  ) : betHistoryData && betHistoryData.length > 0 ? (
                    betHistoryData.map((row, index) => (
                      <tr key={index}>
                        <td className="text-start">{row.description}</td>
                        <td>{row.side}</td>
                        <td>{row.price}</td>
                        <td>{row.stake}</td>
                        <td>{row.date}</td>
                        <td>{row.pl}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6" className="text-center py-4">
                        <div className="text-muted">
                          {/* <i className="fas fa-chart-line fa-2x mb-2"></i>
                          <p>No bet history found</p> */}
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
              
              <br />
              
              {/* Total Records Count */}
              {betHistoryData && betHistoryData.length > 0 && (
                <div className="text-end">
                  <small className="text-muted">
                    Showing {betHistoryData.length} records
                  </small>
                </div>
              )}
              
              {/* Pagination Display */}
              <div>
                <div className="text-center">
                  <nav role="navigation" aria-label="Pagination">
                    {/* Pagination content can be added here if needed */}
                  </nav>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
      .account-ui {
       margin-top: 0rem !important;
       }
       .account-ui table th, table thead th {
          padding: 8px !important;
       }
       @media (max-width: 600px) {
    .form-control {
        width: 100% !important;
        margin: 0px auto 0 !important;
    }
}
      `}</style>
    </div>
  );
};

export default MainBetHistory;



// import React, { useState } from "react";
// import { useCookies } from "react-cookie";
// import { useQuery } from "react-query";
// import _, { omit } from "lodash";
// import {
//   getMyCasinoBetHistory,
//   getMyQtGamesBetHistory,
//   getMySportBetHistory,
// } from "../helpers/betHistory";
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

// const MainBetHistory = () => {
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
//     return today.toLocaleDateString("en-CA");
//   });

//   const selectHandler = (event) => {
//     setActiveTab(event.target.value);
//   };

//   const [activeTab, setActiveTab] = useState(false);

//   const [myData, setMyData] = useState([]);

//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [mid, setMid] = useState(null);
//   const [modalData, setModalData] = useState(null);
//   const [eventId, setEventId] = useState(null);
//   const [gameId, setGameId] = useState(null);
//   const [docId, setDocId] = useState(null);

//   // BET HISTORY SECTION STARTS ---------------------------------------------------------------------------->

//   // Get Bet Histories
//   const { isLoading, isError, isSuccess, refetch } = useQuery(
//     ["bet-history", { cookies, activeTab, startDate, endDate }],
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
//           fetchData = []; 
//       }
//       setMyData(fetchData);
//       return fetchData;
//     },
//     { enabled: !!activeTab }
//   );

//   // Helper function: Profit/Loss Badge Class
//   const getProfitLossClass = (value) =>
//     value >= 0 ? "text-green-800" : "text-red-800";

//   // BET HISTORY TABLE DATA
//   const betHistoryData = myData?.betsHistory?.map((data, index) => {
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
//         // For Int_Casino
//         setGameId(data?.payload?.gameId);
//         setEventId(null);
//         setMid(null);
//         setModalData([data]);
//         setIsModalOpen(true);
//         setDocId(data?._id);
//       }
//     };

//     const profitLossValue = 
//       data?.currentBet?.profit !== "" && data?.currentBet?.profit !== undefined
//         ? data?.currentBet?.profit
//         : data?.currentBet?.loss !== undefined
//         ? -data?.currentBet?.loss
//         : data?.credit !== undefined
//         ? data?.credit
//         : data?.debit !== undefined
//         ? -data?.debit
//         : null;

//     const resultStatus = 
//       data?.currentBet?.profit !== "" && data?.currentBet?.profit !== undefined
//         ? "Won"
//         : data?.currentBet?.loss !== undefined
//         ? "Lost"
//         : data?.credit !== undefined
//         ? "Won"
//         : data?.debit !== undefined
//         ? "Lost"
//         : "Tie";

//     return {
//       description: (
//         <div className="text-center">
//           <b>{data?.currentBet?.betName || data?.narration}</b>
//           <br />
//           {data?.currentBet?.eventName}
//         </div>
//       ),
//       side: (
//         <div className="text-center">
//           <span className={`badge ${
//             data?.currentBet?.side === 'BACK' ? 'bg-success' : 
//             data?.currentBet?.side === 'LAY' ? 'bg-danger' : 'bg-secondary'
//           }`}>
//             {data?.currentBet?.side || 'N/A'}
//           </span>
//         </div>
//       ),
//       price: (
//         <div className="text-center">
//           {data?.currentBet?.matchOdd || '0.00'}
//         </div>
//       ),
//       stake: (
//         <div className="text-center">
//           {parseFloat(data?.currentBet?.stake)?.toFixed(2) || '0.00'}
//         </div>
//       ),
//       date: (
//         <div className="text-center">
//           {moment(data?.betPlacedAt || data?.createdAt).format("DD/MM hh:mm A")}
//         </div>
//       ),
//       pl: (
//         <div className="text-center" onClick={handleClick}>
//           <b className={getProfitLossClass(profitLossValue)}>
//             {profitLossValue}
//           </b>
//           <br />
//           <span className={`px-2 font-bold text-white ${
//             profitLossValue >= 0 ? "bg-green-600" : "bg-red-600"
//           }`}>
//             {resultStatus}
//           </span>
//         </div>
//       ),
//     };
//   });

//   // CASINO MODAL SECTION (Keep all your existing casino modal code as it is)
//   // ... [All your existing casino modal code remains exactly the same]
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

//   // ... [Keep all your existing resultMappings, getResultText, getCard, renderGameIndividualResult functions]

//   return (
//     <div className="content-page m-0">
//       <div className="content">
//         <div className="container">
//           <div className="account-ui">
//             {/* Filter Section - New Design */}
//             <div id="filter" className="ng-star-inserted">
//               <div className="row g-2 row-cols-lg-5 align-items-center justify-content-center">
//                 {/* Start Date */}
//                 <div className="col-md-2 col-6 mb-sm-1">
//                   <input 
//                     type="date" 
//                     className="form-control"
//                     value={startDate}
//                     onChange={(e) => setStartDate(e.target.value)}
//                   />
//                 </div>
                
//                 {/* End Date */}
//                 <div className="col-md-2 col-6 mb-sm-1">
//                   <input 
//                     type="date" 
//                     className="form-control"
//                     value={endDate}
//                     onChange={(e) => setEndDate(e.target.value)}
//                   />
//                 </div>
                
//                 {/* Type Select */}
//                 <div className="col-md-2 col-6 mb-sm-1">
//                   <select 
//                     name="type"
//                     className="form-control"
//                     onChange={selectHandler}
//                     value={activeTab}
//                   >
//                     <option disabled value={false}>Select Sport</option>
//                     <option value="cricket">Cricket</option>
//                     <option value="tennis">Tennis</option>
//                     <option value="soccer">Football</option>
//                     <option value="casino">Casino</option>
//                     <option value="IntCasino">Int. Casino</option>
//                   </select>
//                 </div>
                
//                 {/* Status Select */}
//                 <div className="col-md-2 col-6 mb-sm-1">
//                   <select 
//                     name="status"
//                     title="Bet Status"
//                     className="form-control"
//                     defaultValue="M"
//                   >
//                     <option value="M">MATCHED</option>
//                     <option value="P">PAST</option>
//                   </select>
//                 </div>
                
//                 {/* Search Button */}
//                 <div className="col-md-2 col-6 mb-sm-1">
//                   <button 
//                     className="btn-get waves-effect waves-light"
//                     onClick={() => refetch()}
//                     disabled={isLoading}
//                   >
//                     {isLoading ? "Loading..." : "Search"}
//                   </button>
//                 </div>
//               </div>
//             </div>

//             {/* Table Section - New Design */}
//             <div className="table-responsive">
//               <table className="table table-bordered table-striped">
//                 <thead>
//                   <tr>
//                     <th className="text-center text-capitalize">description</th>
//                     <th className="text-center text-capitalize">side</th>
//                     <th className="text-center text-capitalize">price</th>
//                     <th className="text-center text-capitalize">stake</th>
//                     <th className="text-center text-capitalize">date</th>
//                     <th className="text-center text-capitalize">P/L</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {isLoading ? (
//                     <tr>
//                       <td colSpan="6" className="text-center py-4">
//                         <div className="spinner-border text-primary" role="status">
//                           <span className="visually-hidden">Loading...</span>
//                         </div>
//                         <p className="mt-2">Loading bet history...</p>
//                       </td>
//                     </tr>
//                   ) : betHistoryData && betHistoryData.length > 0 ? (
//                     betHistoryData.map((row, index) => (
//                       <tr key={index}>
//                         <td>{row.description}</td>
//                         <td>{row.side}</td>
//                         <td>{row.price}</td>
//                         <td>{row.stake}</td>
//                         <td>{row.date}</td>
//                         <td>{row.pl}</td>
//                       </tr>
//                     ))
//                   ) : (
//                     <tr>
//                       <td colSpan="6" className="text-center py-4">
//                         <div className="text-muted">
//                           <i className="fas fa-chart-line fa-2x mb-2"></i>
//                           <p>No bet history found</p>
//                         </div>
//                       </td>
//                     </tr>
//                   )}
//                 </tbody>
//               </table>
              
//               <br />
              
//               {/* Pagination Display */}
//               <div>
//                 <div className="text-center">
//                   <nav role="navigation" aria-label="Pagination">
//                     {/* Pagination content can be added here if needed */}
//                   </nav>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* MODAL SECTIONS - Keep all your existing modal code exactly as it is */}
//       {isModalOpen && (
//         <div className="fixed inset-0 flex items-center justify-center z-50">
//           <div
//             className="absolute inset-0 bg-gray-900 opacity-50"
//             onClick={() => {
//               setIsModalOpen(!isModalOpen);
//               setModalData(null);
//               setMid(null);
//               setEventId(null);
//             }}
//           ></div>

//           {/* CASINO MODAL */}
//           {mid ? (
//             <div className="bg-white md:relative absolute top-0 w-full z-50 max-w-3xl md:max-w-4xl mx-auto">
//               <div className="flex bg-secondaryBackground text-white py-3 px-4 justify-between items-center border-b mb-4">
//                 <h2 className="text-xl font-bold">
//                   {modalData?.[0]?.currentBet?.eventName}
//                 </h2>
//                 <button
//                   className="focus:outline-none"
//                   onClick={() => {
//                     setIsModalOpen(!isModalOpen);
//                   }}
//                 >
//                   <i className="cursor-pointer fa-solid fa-xmark text-red-500 hover:text-red-400"></i>
//                 </button>
//               </div>
//               {casinoResult?.success && casinoResult?.casinoResults?.[0] ? (
//                 <div className="my-3 w-full">
//                   <div>
//                     <h4 className="flex justify-end items-center text-sm font-semibold px-2">
//                       Round Id: {casinoResult.casinoResults[0].mid}
//                     </h4>
//                   </div>
//                   {/* Individual Game Result */}
//                   {renderGameIndividualResult(
//                     casinoResult.casinoResults[0].casinoGameName
//                   )}
//                   {/* Bet History Table */}
//                   <div>
//                     {modalData.length > 0 && (
//                       <IndividualBetHistoryTable data={modalData} />
//                     )}
//                   </div>
//                 </div>
//               ) : (
//                 <div className="w-full h-full flex justify-center items-center my-4">
//                   {/* Loading content */}
//                 </div>
//               )}
//             </div>
//           ) : eventId ? (
//             // SPORT MODAL
//             <div className="bg-white md:relative absolute top-0 w-full z-50 max-w-3xl mx-auto">
//               <div className="flex bg-secondaryBackground text-white py-3 px-4 justify-between items-center border-b mb-4">
//                 <h2 className="text-xl font-bold">
//                   {modalData?.[0]?.currentBet?.eventName}
//                 </h2>
//                 <button
//                   className="focus:outline-none"
//                   onClick={() => {
//                     setIsModalOpen(!isModalOpen);
//                   }}
//                 >
//                   <i className="cursor-pointer fa-solid fa-xmark text-red-500 hover:text-red-400"></i>
//                 </button>
//               </div>
//               {modalData?.[0] ? (
//                 <div className="my-3 w-full">
//                   <div>
//                     <h4 className="flex justify-between items-center text-sm font-semibold px-2 sm:px-4">
//                       <div>
//                         <div>
//                           Odds :{" "}
//                           {modalData?.[0]?.currentBet?.oddType == "match_odds"
//                             ? "# Match"
//                             : modalData?.[0]?.currentBet?.oddType == "bookmaker"
//                             ? "# Bookmaker"
//                             : modalData?.[0]?.currentBet?.oddType == "fancy"
//                             ? "# Fancy"
//                             : ""}
//                         </div>
//                         <div>
//                           Position: {modalData?.[0]?.currentBet?.oddCategory}
//                         </div>
//                       </div>
//                       <div>Event Id: #{eventId}</div>
//                     </h4>
//                   </div>
//                   <div>
//                     {!modalData.length <= 0 &&
//                       (gameId ? (
//                         <IntCasinoIndividualBetHistoryTable data={modalData} />
//                       ) : (
//                         <IndividualBetHistoryTable data={modalData} />
//                       ))}
//                   </div>
//                 </div>
//               ) : (
//                 <div className="w-full h-full flex justify-center items-center my-4">
//                   {/* Loading content */}
//                 </div>
//               )}
//             </div>
//           ) : null}
//         </div>
//       )}
//     </div>
//   );
// };

// export default MainBetHistory;