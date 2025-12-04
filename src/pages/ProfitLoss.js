import React, { useState, useMemo } from "react";
import { useQuery } from "react-query";
import { useCookies } from "react-cookie";
import moment from "moment";
import {
  getClientOldProfitLossReport,
  getProfitLossReport,
  getQtGamesProfitLossReport,
} from "../helpers/profitLoss";
import {
  getMyCasinoBetHistory,
  getMyQtGamesBetHistory,
  getMySportBetHistory,
} from "../helpers/betHistory";
import IndividualBetHistoryTable from "../component/common/IndividualBetHistoryTable";
import IntCasinoIndividualBetHistoryTable from "../component/common/IntCasinoIndividualBetHistoryTable";
import { Link } from "react-router-dom";

const ProfitLoss = () => {
  const [cookies] = useCookies(["user"]);
  const [selectedSport, setSelectedSport] = useState("0");
  const [startDate, setStartDate] = useState(() => {
    const today = new Date();
    const oneMonthAgo = new Date(today.getFullYear(), today.getMonth() - 1, today.getDate());
    return moment(oneMonthAgo).format('YYYY-MM-DD');
  });
  const [endDate, setEndDate] = useState(moment(new Date()).format('YYYY-MM-DD'));
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [mid, setMid] = useState(null);
  const [eventId, setEventId] = useState(null);
  const [gameId, setGameId] = useState(null);
  const [docId, setDocId] = useState(null);
  const [shouldFetch, setShouldFetch] = useState(false);
  const [expandedRows, setExpandedRows] = useState(new Set());
  const [selectedEventId,setSelectedEventId]=useState(null);

  // Sport options
  const sportOptions = [
    { value: "0", label: "All" },
    { value: "1", label: "Soccer" },
    { value: "2", label: "Tennis" },
    { value: "4", label: "Cricket" },
    { value: "soccer", label: "Soccer" },
    { value: "tennis", label: "Tennis" },
    { value: "cricket", label: "Cricket" },
  ];

  // Profit/Loss calculation function
  const calculateProfitLoss = (data) => {
    if (
      data?.sportType === "casino" ||
      data?.sportType === "Int_Casino" ||
      data?.sportType === "cricket" ||
      data?.sportType === "tennis" ||
      data?.sportType === "soccer" ||
      data?.sportType === "football"
    ) {
      return parseFloat(data?.profitOrLoss) || 0;
    } else if (data?.__type === "withdrawrequest") {
      return -(parseFloat(data?.amount) || 0);
    } else if (data?.__type === "chips") {
      return (parseFloat(data?.credit) || 0) - (parseFloat(data?.debit) || 0);
    }
    return parseFloat(data?.refundAmount) || parseFloat(data?.userPts) || 0;
  };

  // Main APIs for profit loss data
  const { isLoading: isLoadingProfitLoss, data: myProfitLossReport } = useQuery(
    ["profitLossReport", startDate, endDate, selectedSport],
    () => getProfitLossReport({ 
      cookies, 
      startDate, 
      endDate 
    }),
    { 
      enabled: !!cookies && shouldFetch,
      refetchOnWindowFocus: false
    }
  );

  const { isLoading: isLoadingQtGamesProfitLoss, data: myQtGamesProfitLossReport } = useQuery(
    ["qtGamesProfitLossReport", startDate, endDate],
    () => getQtGamesProfitLossReport({ 
      cookies, 
      startDate, 
      endDate 
    }),
    { 
      enabled: !!cookies && shouldFetch,
      refetchOnWindowFocus: false
    }
  );

  const { isLoading: isLoadingOldProfitLossReport, data: oldProfitLossReport } = useQuery(
    ["oldProfitLoss",{cookies,selectedEventId}],
    () => getMySportBetHistory({ cookies, selectedEventId }),
    { 
      enabled: !!cookies && shouldFetch,
      refetchOnWindowFocus: false
    }
  );

   const { data: expandedBetHistory, isLoading: isLoadingExpanded  } = useQuery(
    ["expandedBetHistory",{cookies,selectedEventId}],
    () => getMySportBetHistory({ cookies,eventId:selectedEventId }),
    { 
      enabled: !!cookies && shouldFetch,
      refetchOnWindowFocus: false
    }
  );

  // Combined data from all APIs
  const combinedData = useMemo(() => {
    if (!myProfitLossReport && !myQtGamesProfitLossReport && !oldProfitLossReport) {
      return [];
    }

    const sportsData = [
      ...(myProfitLossReport?.data || []),
      ...(myQtGamesProfitLossReport?.data || []),
      ...(oldProfitLossReport?.data || [])
    ];

  
    const filteredData = sportsData.filter(item => {
      const sportType = item?.sportType?.toString().toLowerCase();
      return sportType === "cricket" || sportType === "soccer" || sportType === "tennis" ||
             sportType === "1" || sportType === "2" || sportType === "4";
    });

    return filteredData.sort((a, b) => new Date(b.updatedAt || b.settledDate) - new Date(a.updatedAt || a.settledDate));
  }, [myProfitLossReport, myQtGamesProfitLossReport, oldProfitLossReport]);

  // Filter data based on sport selection
  const filteredData = useMemo(() => {
    if (!combinedData.length) return [];

    if (selectedSport === "0") return combinedData;

    const filterSportMap = {
      "1": ["soccer", "1"],
      "2": ["tennis", "2"],
      "4": ["cricket", "4"],
      "soccer": ["soccer", "1"],
      "tennis": ["tennis", "2"], 
      "cricket": ["cricket", "4"]
    };

    const allowedSports = filterSportMap[selectedSport] || [selectedSport];
    
    return combinedData.filter(item => {
      const sportType = item.sportType?.toString().toLowerCase();
      return allowedSports.includes(sportType);
    });
  }, [combinedData, selectedSport]);

  // Table data formatting
  const tableData = useMemo(() => {
    return filteredData.map((item, index) => {
      const profitLossValue = calculateProfitLoss(item);
      const isPositive = profitLossValue >= 0;
      const rowId = item.eventId || item.id || index;

      return {
        id: rowId,
        settledDate: moment(item.updatedAt || item.settledDate).format("ddd, DD MMM YY  hh:mm A"),
        eventId: item.eventId || item.mid || item.gameId || "N/A",
        eventName: item.eventName || item.narration || "-",
        profitLoss: profitLossValue.toFixed(2),
        isPositive: isPositive,
        originalData: item,
        isExpanded: expandedRows.has(rowId)
      };
    });
  }, [filteredData, expandedRows]);

  // Toggle row expansion
  const toggleRowExpansion = (row) => {
    const rowId = row?.eventId;
    if(rowId==selectedEventId) setSelectedEventId(null);
    setSelectedEventId(rowId);
  };

  // Get sub-table data for expanded row - FIXED COMMISSION ERROR
// Get sub-table data for expanded row - FIXED VERSION
const getSubTableData = (row) => {
  const eventId = row.eventId;
  
  if (expandedBetHistory?.betsHistory && !!expandedBetHistory?.betsHistory.length) {
    const betHistory = expandedBetHistory?.betsHistory;
    console.log("Bet History for event:", betHistory);
    
    if (betHistory?.length > 0) {
      const subTableData = betHistory?.map((bet, index) => {
        console.log("Processing bet - FULL OBJECT:", bet);
        console.log("currentBet object:", bet.currentBet);
        
        // FIXED: currentBet object se sahi fields access karo
        const currentBet = bet.currentBet || {};
        
        // Market name - check different possible field names
        // let marketName = "Unknown Market";
        // if (currentBet.marketName) {
        //   marketName = currentBet.marketName;
        // } else if (currentBet.market) {
        //   marketName = currentBet.market;
        // } else if (currentBet.selection) {
        //   marketName = currentBet.selection;
        // } else if (currentBet.eventName) {
        //   marketName = currentBet.eventName;
        // }
        
        // Profit/Loss - check different possible field names
        let profitLossValue = 0;
        if (currentBet.profit !== undefined && currentBet.profit !== null && currentBet.profit!="" ) {
          profitLossValue = parseFloat(currentBet.profit) || 0;
        } else if (currentBet.loss !== undefined && currentBet.loss !== null && currentBet.loss!="") {
          profitLossValue = parseFloat(currentBet.loss) || 0;
        } 
        
        // Commission - check different possible field names
        let commissionValue = 0;
        if (currentBet.commission !== undefined && currentBet.commission !== null) {
          commissionValue = parseFloat(currentBet.commission) || 0;
        } else if (currentBet.comm !== undefined && currentBet.comm !== null) {
          commissionValue = parseFloat(currentBet.comm) || 0;
        }
        
        // Market ID - check different possible field names
        let marketId = "default_market";
        if (currentBet.marketId) {
          marketId = currentBet.marketId;
        } else if (currentBet.marketID) {
          marketId = currentBet.marketID;
        } else if (currentBet.mid) {
          marketId = currentBet.mid;
        }
        
        // Created date
        const createdDate = currentBet.createdAt || currentBet.createdDate || currentBet.date || bet.createdAt;
        
        const data= {
          sno: index + 1,
          marketName: currentBet.oddType,
          profitLoss: profitLossValue.toFixed(2) || "",
          commission: commissionValue.toFixed(2) || "",
          createdOn: moment(createdDate).format("DD MMM YYYY hh:mm A") || "",
          isPositive: profitLossValue >= 0,
          betData: bet,
          matchId: currentBet.eventId || currentBet.matchId || eventId,
          marketId: marketId,
          username: cookies?.user?.username || cookies?.user?.userName || "user",
          currentBet:currentBet,
        };
        return data;
      });
      
      console.log("Final subTableData:", subTableData);
      return subTableData;
    }
  }

  console.log("No data found for event:", eventId);
  return [];
};

  // Sub-table component - FIXED VERSION
  const SubTable = ({ data, eventId, isLoading }) => {

    if (isLoading) {
      return (
        <div style={{ padding: '20px', textAlign: 'center', backgroundColor: '#f8f9fa' }}>
          Loading bet details...
        </div>
      );
    }

    if (!data || data.length === 0) {
      return (
        <div style={{ padding: '20px', textAlign: 'center', backgroundColor: '#f8f9fa' }}>
          No bet details available for this event
        </div>
      );
    }

    return (
      <div style={{ backgroundColor: '#f8f9fa' }}>
        <table className="table table-bordered mb-2" style={{tableLayout:'auto'}}>
          <thead>
            <tr>
              <th style={{ fontSize: '12px', padding: '8px' }}>Sno</th>
              <th style={{ fontSize: '12px', padding: '8px' }}>Market Name</th>
              <th style={{ fontSize: '12px', padding: '8px' }}>P/L</th>
              <th style={{ fontSize: '12px', padding: '8px' }}>Comm</th>
              <th style={{ fontSize: '12px', padding: '8px' }}>CreatedOn</th>
              <th style={{ fontSize: '12px', padding: '8px' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item, index) => (
              <tr key={index}>
                <td style={{ fontSize: '12px', padding: '8px' }}>{item.sno}</td>
                <td style={{ fontSize: '12px', padding: '8px' }}>{item.marketName}</td>
                <td 
                  style={{ fontSize: '12px', padding: '8px' }}
                  className={item.isPositive ? "text-success" : "text-danger"}
                >
                  {item.profitLoss}
                </td>
                <td style={{ fontSize: '12px', padding: '8px' }}>{item.commission}</td>
                <td style={{ fontSize: '12px', padding: '8px' }}>{item.createdOn}</td>
                <td style={{ fontSize: '12px', padding: '8px' }}>
                  <Link
                    className="btn btn-success btn-sm text-decoration-none"
                    style={{ 
                      color: 'white',
                      fontSize: '11px',
                      padding: '2px 6px'
                    }}
                    to={`/reports/bet-history?matchId=${item.matchId}&marketId=${item.marketId}&username=${item.username}&fancyId=0&type=pl`}
                    state={item.currentBet}
                  >
                    Show Bet
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  const handleShowBets = (betData) => {
    console.log("Show bets for:", betData);
    // Bet details show karne ke liye modal open karo
    setEventId(betData.matchId);
    setDocId(betData.betData?._id);
    setIsModalOpen(true);
  };

  const handleSearch = () => {
    setShouldFetch(true);
    // Nayi search par expanded rows clear kar do
    setExpandedRows(new Set());
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setMid(null);
    setEventId(null);
    setGameId(null);
    setDocId(null);
  };

  const isLoading = shouldFetch && (isLoadingProfitLoss || isLoadingQtGamesProfitLoss || isLoadingOldProfitLossReport);

  return (
    <div className="content-page m-0">
      <div className="content">
        <div className="container">
          <div className="account-ui">
            
            {/* Filter Section */}
            <div className="row g-2 align-items-center px-1">
              <div className="col-md-2 col-6 mb-sm-1">
                <input 
                  name="date" 
                  type="date" 
                  autoComplete="off" 
                  placeholder="Select Date" 
                  className="form-control"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                />
              </div>
              <div className="col-md-2 col-6 mb-sm-1">
                <input 
                  name="date" 
                  type="date" 
                  autoComplete="off" 
                  placeholder="Select Date" 
                  className="form-control"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                />
              </div>
              <div className="col-md-2 col-6 mb-sm-1">
                <select 
                  name="mode" 
                  className="form-control form-select"
                  value={selectedSport}
                  onChange={(e) => setSelectedSport(e.target.value)}
                >
                  {sportOptions.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-md-2 col-6 mb-sm-1">
                <button 
                  className="btn-get bet-history-btn" 
                  onClick={handleSearch}
                  disabled={isLoading}
                >
                  {isLoading ? "Searching..." : "Search"}
                </button>
              </div>
            </div>

            {/* Main Table Section */}
            <div id="Profit-Loss" className="w-full">
              <div className="card-box mb-0">
                <div className="w-100 py-1">
                  <span className="badge bg-graydark py-2 px-3 text-color">
                    {selectedSport === "0" ? "All" : sportOptions.find(s => s.value === selectedSport)?.label}
                    {shouldFetch && tableData.length > 0 && ` (${tableData.length} records)`}
                  </span>
                </div>
                <div className="table-responsive">
                  <table className="table mb-0 table-bordered table-striped" style={{tableLayout:'auto'}}>
                    <thead>
                      <tr>
                        <th className="text-capitalize">settled date</th>
                        <th className="text-capitalize">event id</th>
                        <th className="text-capitalize">event name</th>
                        <th className="text-capitalize">profit / loss</th>
                      </tr>
                    </thead>
                    <tbody>
                      {!shouldFetch ? (
                        <tr>
                          <td colSpan="4" className="text-center py-3">
                            Please select filters and click Search to view data
                          </td>
                        </tr>
                      ) : isLoading ? (
                        <tr>
                          <td colSpan="4" className="text-center py-3">
                            Loading data...
                          </td>
                        </tr>
                      ) : tableData.length === 0 ? (
                        <tr>
                          <td colSpan="4" className="text-center py-3">
                            No data found for selected filters
                          </td>
                        </tr>
                      ) : (
                        tableData.map((row) => (
                          <React.Fragment key={row.id}>
                            {/* Main Row - Clickable */}
                            <tr 
                              style={{ cursor: "pointer" }}
                              onClick={() => toggleRowExpansion(row)}
                            >
                              <td>{row.settledDate}</td>
                              <td>{row?.eventId}</td>
                              <td className="fw-600 text-underline">{row.eventName}</td>
                              <td className={row.isPositive ? "text-primary" : "text-danger"}>
                                {row.profitLoss}
                              </td>
                            </tr>
                            
                            {/* Expanded Row with Sub-table */}
                            {selectedEventId==row?.eventId && (
                              <tr>
                                <td colSpan="4" style={{ padding: 0, borderTop: 'none' }}>
                                  <SubTable 
                                    data={getSubTableData(row)} 
                                    eventId={row?.eventId}
                                    isLoading={isLoadingExpanded}
                                  />
                                </td>
                              </tr>
                            )}
                          </React.Fragment>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Modal for bet details */}
            {isModalOpen && (
              <div className="fixed inset-0 flex items-center justify-center z-50">
                <div 
                  className="absolute inset-0 bg-gray-900 opacity-50"
                  onClick={closeModal}
                ></div>

                <div className="bg-white md:relative absolute top-0 w-full z-50 max-w-3xl md:max-w-4xl mx-auto">
                  <div className="flex bg-secondaryBackground text-white py-3 px-4 justify-between items-center border-b mb-4">
                    <h2 className="text-xl font-bold">Bet Details</h2>
                    <button className="focus:outline-none" onClick={closeModal}>
                      <i className="cursor-pointer fa-solid fa-xmark text-red-500 hover:text-red-400"></i>
                    </button>
                  </div>
                  
                  <div className="p-4">
                    <IndividualBetHistoryTable
                      data={[]} 
                    />
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>

      {/* CSS styles - Same as your code */}
      <style jsx>{`
        .content-page {
          margin: 0 !important;
          background: #f8f9fa !important;
          min-height: 100vh !important;
        }
        .account-ui {
          background: white !important;
          border-radius: 8px !important;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1) !important;
        }
        .account-ui input, .account-ui select {
            text-transform: uppercase !important;
            font-size: 13px !important;
            border: 1px solid #767676 !important;
            border-radius: 0px !important;
            width: 100% !important;
            height: 36px !important;
            padding: 8px 15px !important;
            box-sizing: border-box !important;
        }
        .form-control {
          display: block;
          width: 100%;
          padding: .375rem .75rem;
          font-size: 1rem;
          font-weight: 400;
          line-height: 1.5;
          color: #212529;
          background-color: #fff;
          background-clip: padding-box;
          border: 1px solid #ced4da;
          border-radius: 0.25rem;
          transition: border-color 0.15s ease-in-out, box-shadow 0.15s ease-in-out;
        }
        .form-control:focus {
          border-color: #86b7fe;
          outline: 0;
          box-shadow: 0 0 0 0.25rem rgba(13, 110, 253, 0.25);
        }
         @media (max-width: 600px) {
          .form-control {
              width: 100% !important;
              margin: 0px auto 0 !important;
          }
        }
        .form-select {
          display: block;
          width: 100%;
          padding: .375rem 2.25rem .375rem .75rem;
          font-size: 1rem;
          font-weight: 400;
          line-height: 1.5;
          color: #212529;
          background-color: #fff;
          background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3e%3cpath fill='none' stroke='%23343a40' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='m2 5 6 6 6-6'/%3e%3c/svg%3e");
          background-repeat: no-repeat;
          background-position: right .75rem center;
          background-size: 16px 12px;
          border: 1px solid #ced4da;
          border-radius: 0.25rem;
          appearance: none;
        }
        .btn-get {
          background: linear-gradient(135deg, #007bff 0%, #0056b3 100%) !important;
          color: white !important;
          border: none !important;
          border-radius: 4px !important;
          padding: 8px 20px !important;
          font-size: 14px !important;
          font-weight: 500 !important;
          height: 38px !important;
          cursor: pointer !important;
          transition: all 0.3s ease !important;
          width: 100% !important;
          text-transform: uppercase;
        }
        .btn-get:hover {
          background: linear-gradient(135deg, #0056b3 0%, #004085 100%) !important;
          transform: translateY(-1px);
          box-shadow: 0 4px 8px rgba(0, 123, 255, 0.3);
        }
        .btn-get:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }
        .badge.bg-graydark {
          background-color: #6c757d !important;
          color: white !important;
          font-size: 12px !important;
          font-weight: 500 !important;
          padding: 6px 12px !important;
          border-radius: 4px !important;
        }
        .table-responsive {
          overflow-x: auto !important;
          width: 100% !important;
        }
        .table {
          width: 100% !important;
          margin-bottom: 0 !important;
          border-collapse: collapse !important;
        }
        .table-bordered {
          border: 1px solid #dee2e6 !important;
        }
        .table-bordered th,
        .table-bordered td {
          border: 1px solid #dee2e6 !important;
        }
        .table-striped tbody tr:nth-of-type(odd) {
          background-color: rgba(0, 0, 0, 0.02) !important;
        }
        .table th {
          background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%) !important;
          color: #495057 !important;
          font-weight: 600 !important;
          font-size: 14px !important;
          padding: 12px 8px !important;
          border-bottom: 2px solid #dee2e6 !important;
          text-transform: capitalize !important;
        }
        .table td {
          padding: 10px 8px !important;
          font-size: 14px !important;
          vertical-align: middle !important;
        }
        .text-capitalize {
          text-transform: capitalize !important;
        }
        .fw-600 {
          font-weight: 600 !important;
        }
        .text-underline {
          text-decoration: underline !important;
        }
        .text-primary {
          color: #007bff !important;
          font-weight: 600 !important;
        }
        .text-danger {
          color: #dc3545 !important;
          font-weight: 600 !important;
        }
        .table tbody tr {
          transition: background-color 0.2s ease !important;
        }
        .table tbody tr:hover {
          background-color: rgba(0, 123, 255, 0.05) !important;
        }
        @media (max-width: 767.98px) {
          .account-ui .btn-get {
            padding: 8px !important;
            background: #64b267 !important;
            color: #fff !important;
            height: 36px !important;
            font-size: 12px !important;
            line-height: 1.5 !important;
            border-radius: 3px !important;
            border: 1px solid #2e6da4 !important;
          }
          .bet-history-btn{
            width:35%!important;
          }
          .table th,
          .table td {
            padding: 8px 6px !important;
            white-space: normal !important;
          }
        }
      `}</style>
    </div>
  );
};

export default ProfitLoss;
// import React, { useState, useMemo } from "react";
// import { useQuery } from "react-query";
// import { useCookies } from "react-cookie";
// import moment from "moment";
// import {
//   getClientOldProfitLossReport,
//   getProfitLossReport,
//   getQtGamesProfitLossReport,
// } from "../helpers/profitLoss";
// import {
//   getMyCasinoBetHistory,
//   getMyQtGamesBetHistory,
//   getMySportBetHistory,
// } from "../helpers/betHistory";
// import IndividualBetHistoryTable from "../component/common/IndividualBetHistoryTable";
// import IntCasinoIndividualBetHistoryTable from "../component/common/IntCasinoIndividualBetHistoryTable";

// const ProfitLoss = () => {
//   const [cookies] = useCookies(["user"]);
//   const [selectedSport, setSelectedSport] = useState("0");
//   const [startDate, setStartDate] = useState(() => {
//     const today = new Date();
//     const oneMonthAgo = new Date(today.getFullYear(), today.getMonth() - 1, today.getDate());
//     return moment(oneMonthAgo).format('YYYY-MM-DD');
//   });
//   const [endDate, setEndDate] = useState(moment(new Date()).format('YYYY-MM-DD'));
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [mid, setMid] = useState(null);
//   const [eventId, setEventId] = useState(null);
//   const [gameId, setGameId] = useState(null);
//   const [docId, setDocId] = useState(null);
//   const [shouldFetch, setShouldFetch] = useState(false);

//   // Sport options with both string and number values
//   const sportOptions = [
//     { value: "0", label: "All" },
//     { value: "1", label: "Soccer" },
//     { value: "2", label: "Tennis" },
//     { value: "4", label: "Cricket" },
//     { value: "soccer", label: "Soccer" },
//     { value: "tennis", label: "Tennis" },
//     { value: "cricket", label: "Cricket" },
//   ];

//   // Profit/Loss calculation function
//   const calculateProfitLoss = (data) => {
//     if (
//       data?.sportType === "casino" ||
//       data?.sportType === "Int_Casino" ||
//       data?.sportType === "cricket" ||
//       data?.sportType === "tennis" ||
//       data?.sportType === "soccer" ||
//       data?.sportType === "football"
//     ) {
//       return parseFloat(data?.profitOrLoss) || 0;
//     } else if (data?.__type === "withdrawrequest") {
//       return -(parseFloat(data?.amount) || 0);
//     } else if (data?.__type === "chips") {
//       return (parseFloat(data?.credit) || 0) - (parseFloat(data?.debit) || 0);
//     }
//     return parseFloat(data?.refundAmount) || parseFloat(data?.userPts) || 0;
//   };

//   // Sport Profit Loss API
//   const { isLoading: isLoadingProfitLoss, data: myProfitLossReport } = useQuery(
//     ["profitLossReport", startDate, endDate, selectedSport],
//     () => getProfitLossReport({ 
//       cookies, 
//       startDate, 
//       endDate 
//     }),
//     { 
//       enabled: !!cookies && shouldFetch,
//       refetchOnWindowFocus: false
//     }
//   );

//   // QT Games Profit Loss API
//   const { isLoading: isLoadingQtGamesProfitLoss, data: myQtGamesProfitLossReport } = useQuery(
//     ["qtGamesProfitLossReport", startDate, endDate],
//     () => getQtGamesProfitLossReport({ 
//       cookies, 
//       startDate, 
//       endDate 
//     }),
//     { 
//       enabled: !!cookies && shouldFetch,
//       refetchOnWindowFocus: false
//     }
//   );

//   // Old Profit Loss API
//   const { isLoading: isLoadingOldProfitLossReport, data: oldProfitLossReport } = useQuery(
//     ["oldProfitLoss"],
//     () => getClientOldProfitLossReport({ cookies }),
//     { 
//       enabled: !!cookies && shouldFetch,
//       refetchOnWindowFocus: false
//     }
//   );

//   // Combined data - FIXED FILTER LOGIC
//   const combinedData = useMemo(() => {
//     console.log("API Responses:", {
//       myProfitLossReport: myProfitLossReport?.data,
//       myQtGamesProfitLossReport: myQtGamesProfitLossReport?.data,
//       oldProfitLossReport: oldProfitLossReport?.data
//     });

//     if (!myProfitLossReport && !myQtGamesProfitLossReport && !oldProfitLossReport) {
//       return [];
//     }

//     const sportsData = [
//       ...(myProfitLossReport?.data || []),
//       ...(myQtGamesProfitLossReport?.data || []),
//       ...(oldProfitLossReport?.data || [])
//     ];

//     console.log("All Sports Data before filtering:", sportsData);

//     // FIXED: Sport type mapping
//     const sportTypeMap = {
//       "1": "soccer",
//       "2": "tennis", 
//       "4": "cricket",
//       "soccer": "soccer",
//       "tennis": "tennis",
//       "cricket": "cricket"
//     };

//     const filteredData = sportsData.filter(item => {
//       const sportType = item?.sportType?.toString().toLowerCase();
//       console.log(`Filtering - Item: ${item.eventName}, SportType: ${sportType}`);
      
//       // Allow cricket, soccer, tennis (both string and number formats)
//       const isValidSport = 
//         sportType === "cricket" || 
//         sportType === "soccer" || 
//         sportType === "tennis" ||
//         sportType === "1" || 
//         sportType === "2" || 
//         sportType === "4";
      
//       console.log(`Is Valid Sport: ${isValidSport}`);
//       return isValidSport;
//     });

//     console.log("Filtered Data after sport filter:", filteredData);

//     return filteredData.sort((a, b) => new Date(b.updatedAt || b.settledDate) - new Date(a.updatedAt || a.settledDate));
//   }, [myProfitLossReport, myQtGamesProfitLossReport, oldProfitLossReport]);

//   // Filter data based on sport selection - FIXED
//   const filteredData = useMemo(() => {
//     if (!combinedData.length) {
//       console.log("No combined data available");
//       return [];
//     }

//     console.log("Combined data for sport filtering:", combinedData);

//     if (selectedSport === "0") {
//       console.log("Showing all sports data");
//       return combinedData;
//     }

//     // FIXED: Sport type mapping for filtering
//     const filterSportMap = {
//       "1": ["soccer", "1"],
//       "2": ["tennis", "2"],
//       "4": ["cricket", "4"],
//       "soccer": ["soccer", "1"],
//       "tennis": ["tennis", "2"], 
//       "cricket": ["cricket", "4"]
//     };

//     const allowedSports = filterSportMap[selectedSport] || [selectedSport];
    
//     const result = combinedData.filter(item => {
//       const sportType = item.sportType?.toString().toLowerCase();
//       const matches = allowedSports.includes(sportType);
//       console.log(`Sport Filter - Item: ${item.eventName}, SportType: ${sportType}, Selected: ${selectedSport}, Matches: ${matches}`);
//       return matches;
//     });

//     console.log("Final filtered data:", result);
//     return result;
//   }, [combinedData, selectedSport]);

//   // Table data formatting
//   const tableData = useMemo(() => {
//     const data = filteredData.map((item, index) => {
//       const profitLossValue = calculateProfitLoss(item);
//       const isPositive = profitLossValue >= 0;

//       return {
//         id: item.id || index,
//         settledDate: moment(item.updatedAt || item.settledDate).format("ddd, DD MMM YY  hh:mm A"),
//         eventId: item.eventId || item.mid || item.gameId || "N/A",
//         eventName: item.eventName || item.narration || "Unknown Event",
//         profitLoss: profitLossValue.toFixed(2),
//         isPositive: isPositive,
//         originalData: item
//       };
//     });

//     console.log("Final Table Data:", data);
//     return data;
//   }, [filteredData]);

//   // Row click handler
//   const handleRowClick = (row) => {
//     const originalData = row.originalData;
    
//     if (originalData?.sportType === "casino") {
//       setMid(originalData?.mid);
//       setEventId(null);
//       setGameId(null);
//       setDocId(originalData?._id);
//     } else if (originalData?.sportType === "Int_Casino") {
//       setGameId(originalData?.gameId);
//       setEventId(null);
//       setMid(null);
//       setDocId(originalData?._id);
//     } else if (
//       originalData?.sportType === "cricket" ||
//       originalData?.sportType === "football" ||
//       originalData?.sportType === "tennis" ||
//       originalData?.sportType === "soccer"
//     ) {
//       setEventId(originalData?.eventId);
//       setMid(null);
//       setGameId(null);
//       setDocId(originalData?._id);
//     }
    
//     setIsModalOpen(true);
//   };

//   // Bet history queries for modal
//   const { data: CasinoBetHistory } = useQuery(
//     ["getMyCasinoBetHistory", mid],
//     () => getMyCasinoBetHistory({ cookies, mid }),
//     { enabled: !!mid && !!cookies }
//   );

//   const { data: SportBetHistory } = useQuery(
//     ["getMySportBetHistory", eventId],
//     () => getMySportBetHistory({ cookies, eventId }),
//     { enabled: !!eventId && !!cookies }
//   );

//   const { data: qtGamesBetHistory } = useQuery(
//     ["getMyQtGamesBetHistory", gameId],
//     () => getMyQtGamesBetHistory({ cookies, gameId }),
//     { enabled: !!gameId && !!cookies }
//   );

//   const handleSearch = () => {
//     console.log("Search clicked with:", {
//       startDate,
//       endDate,
//       sport: selectedSport
//     });
//     setShouldFetch(true);
//   };

//   const closeModal = () => {
//     setIsModalOpen(false);
//     setMid(null);
//     setEventId(null);
//     setGameId(null);
//     setDocId(null);
//   };

//   const isLoading = shouldFetch && (isLoadingProfitLoss || isLoadingQtGamesProfitLoss || isLoadingOldProfitLossReport);

//   return (
//     <div className="content-page m-0">
//       <div className="content">
//         <div className="container">
//           <div className="account-ui">
            
//             {/* Filter Section */}
//             <div className="row g-2 align-items-center px-1">
//               <div className="col-md-2 col-6 mb-sm-1">
//                 <input 
//                   name="date" 
//                   type="date" 
//                   autoComplete="off" 
//                   placeholder="Select Date" 
//                   className="form-control"
//                   value={startDate}
//                   onChange={(e) => setStartDate(e.target.value)}
//                 />
//               </div>
//               <div className="col-md-2 col-6 mb-sm-1">
//                 <input 
//                   name="date" 
//                   type="date" 
//                   autoComplete="off" 
//                   placeholder="Select Date" 
//                   className="form-control"
//                   value={endDate}
//                   onChange={(e) => setEndDate(e.target.value)}
//                 />
//               </div>
//               <div className="col-md-2 col-6 mb-sm-1">
//                 <select 
//                   name="mode" 
//                   className="form-control form-select"
//                   value={selectedSport}
//                   onChange={(e) => setSelectedSport(e.target.value)}
//                 >
//                   {sportOptions.map(option => (
//                     <option key={option.value} value={option.value}>
//                       {option.label}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//               <div className="col-md-2 col-6 mb-sm-1">
//                 <button 
//                   className="btn-get bet-history-btn" 
//                   onClick={handleSearch}
//                   disabled={isLoading}
//                 >
//                   {isLoading ? "Searching..." : "Search"}
//                 </button>
//               </div>
//             </div>

//             {/* Table Section */}
//             <div id="Profit-Loss" className="w-full">
//               <div className="card-box mb-0">
//                 <div className="w-100">
//                   <span className="badge bg-graydark py-2 px-3 text-color">
//                     {selectedSport === "0" ? "All" : sportOptions.find(s => s.value === selectedSport)?.label}
//                     {shouldFetch && tableData.length > 0 && ` (${tableData.length} records)`}
//                   </span>
//                 </div>
//                 <div className="table-scroll-wrapper" style={{ overflowX: 'auto' }}>
//                   <table className="table mb-0 table-bordered table-striped">
//                     <thead>
//                       <tr>
//                         <th className="text-capitalize">settled date</th>
//                         <th className="text-capitalize">event id</th>
//                         <th className="text-capitalize">event name</th>
//                         <th className="text-capitalize">profit / loss</th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {!shouldFetch ? (
//                         <tr>
//                           <td colSpan="4" className="text-center py-3">
//                             Please select filters and click Search to view data
//                           </td>
//                         </tr>
//                       ) : isLoading ? (
//                         <tr>
//                           <td colSpan="4" className="text-center py-3">
//                             Loading data...
//                           </td>
//                         </tr>
//                       ) : tableData.length === 0 ? (
//                         <tr>
//                           <td colSpan="4" className="text-center py-3">
//                             No data found for selected filters
//                           </td>
//                         </tr>
//                       ) : (
//                         tableData.map((row, index) => (
//                           <tr 
//                             key={row.id} 
//                             style={{ cursor: "pointer" }}
//                             onClick={() => handleRowClick(row)}
//                           >
//                             <td>{row.settledDate}</td>
//                             <td>{row.eventId}</td>
//                             <td className="fw-600 text-underline">{row.eventName}</td>
//                             <td className={row.isPositive ? "text-primary" : "text-danger"}>
//                               {row.profitLoss}
//                             </td>
//                           </tr>
//                         ))
//                       )}
//                     </tbody>
//                   </table>
//                 </div>
//               </div>
//             </div>

//             {/* Modal - Same as before */}
//             {isModalOpen && (
//               <div className="fixed inset-0 flex items-center justify-center z-50">
//                 {/* Modal content same as before */}
//               </div>
//             )}

//           </div>
//         </div>
//       </div>
//       {/* Aapka original CSS */}
//       <style jsx>{`
//         .content-page {
//           margin: 0 !important;
//           background: #f8f9fa !important;
//           min-height: 100vh !important;
//         }

//         .account-ui {
//           background: white !important;
//           border-radius: 8px !important;
//           box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1) !important;
//         }

//         .account-ui input, .account-ui select {
//             text-transform: uppercase !important;
//             font-size: 13px !important;
//             border: 1px solid #767676 !important;
//             border-radius: 0px !important;
//             width: 100% !important;
//             height: 36px !important;
//             padding: 8px 15px !important;
//             box-sizing: border-box !important;
//         }

//         .form-control {
//           display: block;
//           width: 100%;
//           padding: .375rem .75rem;
//           font-size: 1rem;
//           font-weight: 400;
//           line-height: 1.5;
//           color: #212529;
//           background-color: #fff;
//           background-clip: padding-box;
//           border: 1px solid #ced4da;
//           border-radius: 0.25rem;
//           transition: border-color 0.15s ease-in-out, box-shadow 0.15s ease-in-out;
//         }

//         .form-control:focus {
//           border-color: #86b7fe;
//           outline: 0;
//           box-shadow: 0 0 0 0.25rem rgba(13, 110, 253, 0.25);
//         }
          
//         .form-select {
//           display: block;
//           width: 100%;
//           padding: .375rem 2.25rem .375rem .75rem;
//           font-size: 1rem;
//           font-weight: 400;
//           line-height: 1.5;
//           color: #212529;
//           background-color: #fff;
//           background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3e%3cpath fill='none' stroke='%23343a40' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='m2 5 6 6 6-6'/%3e%3c/svg%3e");
//           background-repeat: no-repeat;
//           background-position: right .75rem center;
//           background-size: 16px 12px;
//           border: 1px solid #ced4da;
//           border-radius: 0.25rem;
//           appearance: none;
//         }

//         .btn-get {
//           background: linear-gradient(135deg, #007bff 0%, #0056b3 100%) !important;
//           color: white !important;
//           border: none !important;
//           border-radius: 4px !important;
//           padding: 8px 20px !important;
//           font-size: 14px !important;
//           font-weight: 500 !important;
//           height: 38px !important;
//           cursor: pointer !important;
//           transition: all 0.3s ease !important;
//           width: 100% !important;
//           text-transform: uppercase;
//         }

//         .btn-get:hover {
//           background: linear-gradient(135deg, #0056b3 0%, #004085 100%) !important;
//           transform: translateY(-1px);
//           box-shadow: 0 4px 8px rgba(0, 123, 255, 0.3);
//         }

//         .badge.bg-graydark {
//           background-color: #6c757d !important;
//           color: white !important;
//           font-size: 12px !important;
//           font-weight: 500 !important;
//           padding: 6px 12px !important;
//           border-radius: 4px !important;
//         }

//         .text-color {
//           color: white !important;
//         }

//         .card-box {
//           background: white !important;
//           border-radius: 8px !important;
//           margin-bottom: 0 !important;
//         }

//         .table-scroll-wrapper {
//           overflow-x: auto !important;
//           width: 100% !important;
//         }

//         .table {
//           width: 100% !important;
//           margin-bottom: 0 !important;
//           border-collapse: collapse !important;
//           min-width: 600px !important;
//         }

//         .table-bordered {
//           border: 1px solid #dee2e6 !important;
//         }

//         .table-bordered th,
//         .table-bordered td {
//           border: 1px solid #dee2e6 !important;
//         }

//         .table-striped tbody tr:nth-of-type(odd) {
//           background-color: rgba(0, 0, 0, 0.02) !important;
//         }

//         .table th {
//           background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%) !important;
//           color: #495057 !important;
//           font-weight: 600 !important;
//           font-size: 14px !important;
//           padding: 12px 8px !important;
//           border-bottom: 2px solid #dee2e6 !important;
//           text-transform: capitalize !important;
//         }

//         .table td {
//           padding: 10px 8px !important;
//           font-size: 14px !important;
//           vertical-align: middle !important;
//         }

//         .text-capitalize {
//           text-transform: capitalize !important;
//         }

//         .fw-600 {
//           font-weight: 600 !important;
//         }

//         .text-underline {
//           text-decoration: underline !important;
//         }

//         .text-primary {
//           color: #007bff !important;
//           font-weight: 600 !important;
//         }

//         .text-danger {
//           color: #dc3545 !important;
//           font-weight: 600 !important;
//         }

//         .table tbody tr {
//           transition: background-color 0.2s ease !important;
//         }

//         .table tbody tr:hover {
//           background-color: rgba(0, 123, 255, 0.05) !important;
//         }

//         @media (max-width: 600px) {
//           .form-control {
//               width: 100% !important;
//               margin: 0px auto 0 !important;
//           }
//         }

//         @media (max-width: 767.98px) {
//           .account-ui {
//             margin-top: 0rem !important;
//           }
//           .account-ui .btn-get {
//             padding: 8px !important;
//             background: #64b267 !important;
//             color: #fff !important;
//             height: 36px !important;
//             font-size: 12px !important;
//             line-height: 1.5 !important;
//             border-radius: 3px !important;
//             border: 1px solid #2e6da4 !important;
//           }
//           .bet-history-btn{
//             width:35%!important;
//           }
//           .table-responsive {
//             font-size: 12px !important;
//           }
//           .table th,
//           .table td {
//             padding: 8px 6px !important;
//           }
//         }

//         .row {
//           display: flex !important;
//           flex-wrap: wrap !important;
//           margin-right: -10px !important;
//           margin-left: -10px !important;
//         }

//         .col-md-2 {
//           flex: 0 0 auto !important;
//           width: 16.66666667% !important;
//         }

//         .col-6 {
//           flex: 0 0 auto !important;
//           width: 50% !important;
//         }

//         .g-2 {
//           margin-right: -5px !important;
//           margin-left: -5px !important;
//         }

//         .g-2 > [class*="col-"] {
//           padding-right: 5px !important;
//           padding-left: 5px !important;
//         }

//         .align-items-center {
//           align-items: center !important;
//         }

//         .px-1 {
//           padding-left: 5px !important;
//           padding-right: 5px !important;
//         }

//         .mb-sm-1 {
//           margin-bottom: 5px !important;
//         }

//         .w-100 {
//           width: 100% !important;
//         }

//         .py-2 {
//           padding-top: 5px !important;
//           padding-bottom: 5px !important;
//         }

//         .px-3 {
//           padding-left: 10px !important;
//           padding-right: 10px !important;
//         }

//         .mb-0 {
//           margin-bottom: 0 !important;
//         }
//       `}</style>
//     </div>
//   );
// };

// export default ProfitLoss;



