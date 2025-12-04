import React, { useEffect, useState } from "react";
import { useCookies } from "react-cookie";
import { useQuery } from "react-query";
import {
  getCasinoReport,
  getDepositWithdraw,
  getSportReport,
} from "../helpers/accountStatements";
import moment from "moment";
import { getRefundReport } from "../helpers/refundStatement";
import { Link, useNavigate } from "react-router-dom";

const AccountStatement = () => {
  const [cookies, setCookie, removeCookie] = useCookies(["user"]);
  const navigate = useNavigate();

  const [startDate, setStartDate] = useState(() => {
    const today = new Date();
    return today.toLocaleDateString("en-CA");
  });

  const [endDate, setEndDate] = useState(() => {
    const today = new Date();
    return today.toLocaleDateString("en-CA");
  });

  const [reportType, setReportType] = useState("all");
  const [myData, setMyData] = useState([]);
  const [searchTrigger, setSearchTrigger] = useState(0);

  const { isLoading, isError, isSuccess, refetch } = useQuery(
    ["account-statements", { cookies, reportType, startDate, endDate, searchTrigger }],
    async () => {
      let fetchData;
      
      switch (reportType) {
        case "all":
          fetchData = await getDepositWithdraw(cookies, startDate, endDate);
          break;
        case "1":
          fetchData = await getSportReport(cookies, startDate, endDate);
          break;
        case "2":
          fetchData = await getCasinoReport(cookies, startDate, endDate);
          break;
        case "3":
          fetchData = await getRefundReport(cookies, startDate, endDate);
          break;
        case "4":
          fetchData = { data: [] };
          break;
        default:
          fetchData = [];
      }
      
      setMyData(fetchData?.data || []);
      return fetchData;
    },
    { 
      enabled: !!cookies?.token,
      refetchOnWindowFocus: false 
    }
  );

  const handleSearch = () => {
    setSearchTrigger(prev => prev + 1);
  };

  const handleDownload = () => {
    console.log("Download clicked");
  };

  // Format team name properly
  const formatTeamName = (data) => {
    if (reportType === "1" && data) {
      return data?.eventName || data?.matchName || data?.sportName || data?.narration || 'Sport Bet';
    }
    return data?.narration || "Upper | Limbo | Limbo | N/A";
  };

  // Handle bet history navigation
  const handleBetHistoryClick = (rowData) => {
    navigate('/reports/bet-history', { 
      state: { 
        betData: rowData,
        fromDate: startDate,
        toDate: endDate,
        reportType: reportType
      }
    });
  };

  // Format table data with proper calculations
  const formatTableData = () => {
    let cumulativeBalance = 0;
    
    return myData?.map((data, index) => {
      let debit = 0;
      let credit = 0;
      let balanceChange = 0;

      if (reportType === "all") {
        debit = data?.debit || 0;
        credit = data?.credit || 0;
        balanceChange = credit - debit;
      } else if (reportType === "1") {
        // Sport report - use profitOrLoss
        const profitLoss = data?.profitOrLoss || 0;
        if (profitLoss >= 0) {
          credit = profitLoss;
        } else {
          debit = Math.abs(profitLoss);
        }
        balanceChange = profitLoss;
      } else if (reportType === "3") {
        // Refund report
        credit = data?.refundAmount || 0;
        balanceChange = credit;
      } else {
        // Casino and others
        balanceChange = data?.profitOrLoss || 0;
        if (balanceChange >= 0) {
          credit = balanceChange;
        } else {
          debit = Math.abs(balanceChange);
        }
      }

      cumulativeBalance += balanceChange;

      return {
        date: moment(data?.createdAt).format("DD MMM YY"),
        entry: formatTeamName(data),
        debit: debit > 0 ? debit.toFixed(2) : "0.00",
        credit: credit > 0 ? credit.toFixed(2) : "0.00",
        balance: cumulativeBalance.toFixed(2),
        rawData: data
      };
    });
  };

  const tableData = formatTableData();

  return (
    <>
      <div className="container">
        <div className="account-ui">
          <div className="">
            {/* Filter Section */}
            <div id="filter" className="w-100">
              <div className="row g-2 align-items-center ng-star-inserted">
                {/* Date Inputs */}
                <div className="col-md-2 col-6 mb-sm-1">
                  <input 
                    name="date" 
                    type="date" 
                    autoComplete="off" 
                    placeholder="Select Date"
                    className="form-control-statement ng-untouched ng-pristine ng-valid"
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
                    className="form-control-statement ng-untouched ng-pristine ng-valid"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                  />
                </div>

                {/* Report Type with Download Button */}
                <div className="col-md-2 col-6 mb-sm-1">
                  <div className="input-group">
                    <select 
                      className="form-control-statement ng-untouched ng-pristine ng-valid"
                      value={reportType}
                      onChange={(e) => setReportType(e.target.value)}
                    >
                      <option value="all">All</option>
                      <option value="1">Ledger</option>
                      <option value="2">Commission</option>
                      <option value="3">Settlement</option>
                      <option value="4">Credit Limit</option>
                    </select>
                    <div className="input-group-append p-0">
                      <button className="btn-download" onClick={handleDownload}>
                        <i className="fa fa-cloud-download" style={{fontSize: "35px"}}></i>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Search Button */}
                <div className="col-md-3 col-6 mb-sm-1">
                  <button 
                    className="btn btn-get waves-effect waves-light mb-0 my-1" 
                    onClick={handleSearch}
                    disabled={isLoading}
                  >
                    {isLoading ? 'Loading...' : 'Search'}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Table Section */}
          <div className="table-responsive">
            <table className="table table-bordered table-striped" style={{tableLayout:'auto'}}>
              <thead>
                <tr className="bg-[var(--toolbar_color)]" style={{backgroundColor:'var(--toolbar_color)'}}>
                  <th className="text-center">Date</th>
                  <th className="text-center">Entry</th>
                  <th className="text-center">Debit</th>
                  <th className="text-center">Credit</th>
                  <th className="text-center ng-star-inserted">Balance</th>
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  <tr className="ng-star-inserted">
                    <td colSpan="5" className="text-center py-4">
                      Loading...
                    </td>
                  </tr>
                ) : tableData.length > 0 ? (
                  tableData.map((row, index) => (
                    <tr key={index} className="ng-star-inserted text-white">
                      <td className="text-center ng-star-inserted fs-14" style={{backgroundColor:'var(--toolbar_color)'}}>{row.date}</td>
                      <td className="fs-14 text-white" style={{backgroundColor:'var(--toolbar_color)'}}>
                        <div>
                          <Link 
                            className="text-white ng-star-inserted cursor-pointer" 
                            onClick={(e) => {
                              e.preventDefault();
                              handleBetHistoryClick(row.rawData);
                            }}
                            style={{ textDecoration: 'underline' }}
                          >
                            {row.entry}
                          </Link>
                        </div>
                      </td>
                      <td className="text-center fs-14 text-white" style={{backgroundColor:'var(--toolbar_color)'}}>
                        <span className="debit">{row.debit}</span>
                      </td>
                      <td className="text-center fs-14" style={{backgroundColor:'var(--toolbar_color)'}}>
                        <span className="credit">{row.credit}</span>
                      </td>
                      <td className="text-center fs-14 ng-star-inserted" style={{backgroundColor:'var(--toolbar_color)'}}>{row.balance}</td>
                    </tr>
                  ))
                ) : (
                  <tr className="ng-star-inserted">
                    <td colSpan="5" className="text-center py-4 fs-14" style={{backgroundColor:'var(--toolbar_color)'}}>
                      {reportType ? 'No data available for selected criteria' : 'Please select report type and click Search'}
                    </td>
                  </tr>
                )}
                
                {/* Opening Balance Row */}
                <tr className="ng-star-inserted">
                  <td colSpan="2" className="fs-14" style={{backgroundColor:'var(--toolbar_color)'}}></td>
                  <td className="text-center fs-14" style={{backgroundColor:'var(--toolbar_color)'}}>Opening balance</td>
                  <td colSpan="1" className="fs-14" style={{backgroundColor:'var(--toolbar_color)'}}></td>
                  <td className="fs-14" style={{backgroundColor:'var(--toolbar_color)'}}>0.00</td>
                </tr>
              </tbody>
            </table>
            
            <br />
            <div className="text-center">
              <pagination-controls>
                <pagination-template>
                  <nav role="navigation" aria-label="Pagination">
                    {/* Pagination content */}
                  </nav>
                </pagination-template>
              </pagination-controls>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AccountStatement;



// import React, { useEffect, useState } from "react";
// import { useCookies } from "react-cookie";
// import { useQuery } from "react-query";
// import {
//   getCasinoReport,
//   getDepositWithdraw,
//   getSportReport,
// } from "../helpers/accountStatements";
// import moment from "moment";
// import cricketBall from "../assets/Cricket_ball.svg";
// import { useNavigate } from "react-router-dom";
// import Table from "../component/DataTable/Table";
// import DatePicker from "react-datepicker";
// import { getRefundReport } from "../helpers/refundStatement";

// const AccountStatement = () => {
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

//   const [activeTab, setActiveTab] = useState(false); // active tab state
//   const [myData, setMyData] = useState([]); // Initialize myData as empty array

//   const { isLoading, isError, isSuccess, refetch } = useQuery(
//     ["account-statements", { cookies, activeTab }], // Add activeTab as a dependency
//     async () => {
//       let fetchData;
//       switch (activeTab) {
//         case "0":
//           fetchData = await getDepositWithdraw(cookies);
//           break;
//         case "1":
//           fetchData = await getSportReport(cookies);
//           break;
//         case "2":
//           fetchData = await getCasinoReport(cookies);
//           break;
//         case "3":
//           // For third-party casino reports, do nothing
//           fetchData = { data: [] }; // Empty data
//           break;
//         case "4":
//           // For refund reports
//           fetchData = await getRefundReport(cookies);
//           break;
//         default:
//           fetchData = []; // Set empty data for default
//       }
//       setMyData(fetchData?.data || []);
//       return fetchData;
//     },
//     { enabled: !!activeTab } // Only run query if activeTab is set
//   );

//   const selectHandler = (event) => {
//     setActiveTab(event.target.value);
//   };

//   // Combined Table Columns
//   const columns = [
//     {
//       name: "Date",
//       width: "110px",
//       selector: (row) => <p>{row.Date}</p>,
//       style: {
//         border: "0.5px solid rgb(107 114 128)",
//         borderTop: "none", // Set border-top to none
//       },
//     },
//     {
//       name: "S No.",
//       selector: (row) => <p>{row.SrNo}</p>,
//       width: "40px",
//       style: {
//         border: "0.5px solid rgb(107 114 128)",
//         borderTop: "none", // Set border-top to none
//         whiteSpace: "nowrap",
//         justifyContent: "center",
//       },
//     },
//     {
//       name: <p>Refund</p>,
//       width: "100px",
//       selector: (row) => <p>{row.refund}</p>,
//       omit: activeTab != 4,
//       style: {
//         border: "0.5px solid rgb(107 114 128)",
//         borderTop: "none", // Set border-top to none
//         whiteSpace: "normal",
//       },
//     },
//     {
//       name: <p>P/L</p>,
//       width: "100px",
//       selector: (row) => <p>{row.PorL}</p>,
//       omit: activeTab != 1 && activeTab != 2,
//       style: {
//         border: "0.5px solid rgb(107 114 128)",
//         borderTop: "none", // Set border-top to none
//         whiteSpace: "normal",
//       },
//     },
//     {
//       name: <p>Credit</p>,
//       width: "80px",
//       selector: (row) => <p>{row.credit}</p>,
//       omit: activeTab != 0,
//       style: {
//         border: "0.5px solid rgb(107 114 128)",
//         borderTop: "none", // Set border-top to none
//         whiteSpace: "nowrap",
//       },
//     },
//     {
//       name: <p>Debit</p>,
//       width: "80px",
//       selector: (row) => row.debit,
//       omit: activeTab != 0,
//       style: {
//         border: "0.5px solid rgb(107 114 128)",
//         borderTop: "none", // Set border-top to none
//         whiteSpace: "nowrap",
//       },
//     },
//     {
//       name: <p>Pts</p>,
//       width: "100px",
//       selector: (row) => row.Pts,
//       style: {
//         border: "0.5px solid rgb(107 114 128)",
//         borderTop: "none", // Set border-top to none
//         whiteSpace: "nowrap",
//       },
//     },
//     {
//       name: <p>Narration</p>,
//       // width: "180px",
//       selector: (row) => row.narration,
//       style: {
//         border: "0.5px solid rgb(107 114 128)",
//         borderTop: "none", // Set border-top to none
//         whiteSpace: "nowrap",
//       },
//     },
//   ];

//   // Combined Table Data
//   const data = (() => {
//     let cumulativeSum = 0; // Initialize cumulative sum

//     return [...myData]?.reverse()?.map((data, index) => {
//       const profitOrLoss =
//         data?.profitOrLoss ||
//         data?.credit ||
//         -data?.debit ||
//         data?.refundAmount ||
//         0;
//       cumulativeSum += profitOrLoss; // Add profit/loss to cumulative sum

//       return {
//         Date: (
//           <p className="whitespace-nowrap md:text-base">
//             {moment(data?.createdAt).format("DD/MM hh:mm A")}
//           </p>
//         ),
//         SrNo: (
//           <p className="whitespace-normal md:text-base">
//             {myData.length - index}
//           </p>
//         ),

//         // FOR REFUND OPTION
//         refund: (
//           <p className="whitespace-normal text-green-600 md:text-base ml-2">
//             {data?.refundAmount?.toFixed(2)
//               ? `+${data.refundAmount?.toFixed(2)}`
//               : "0"}
//           </p>
//         ),

//         // FOR D/W OPTION
//         credit: (
//           <p className="whitespace-normal text-green-600 md:text-base ml-2">
//             {data?.credit?.toFixed(2) ? `+${data.credit?.toFixed(2)}` : "0"}
//           </p>
//         ),

//         // FOR SPORT AND CASINO OPTIONS
//         PorL: (
//           <p
//             className={`whitespace-normal md:text-base ml-2 ${
//               data?.profitOrLoss >= 0 ? "text-green-600" : "text-red-600"
//             }`}
//           >
//             {data?.profitOrLoss?.toFixed(2)}
//           </p>
//         ),

//         Pts: (
//           <p className="whitespace-normal md:text-base ml-2">
//             {cumulativeSum.toFixed(2) || "-"}
//           </p>
//         ),

//         // FOR D/W OPTION
//         debit: (
//           <p className="whitespace-normal text-red-500 md:text-base ml-2">
//             {data?.debit?.toFixed(2) ? `-${data.debit?.toFixed(2)}` : "0"}
//           </p>
//         ),

//         narration: (
//           <p className="whitespace-normal md:text-base ml-2">
//             {data?.narration}
//           </p>
//         ),
//       };
//     });
//   })().reverse();

//   return (
//     <div className="w-full md:mr-1 ">
//       <div>
//         <h2 className="mb-4 text-xl py-2 px-4 font-semibold bg-secondaryBackground text-white">
//           Account Statement
//         </h2>
//         <div>
//           <div className="px-2 md:p-0 grid grid-cols-1 md:grid-cols-4 gap-4">
//             <div className=" w-full flex items-center justify-between  gap-4 ">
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

//             <div className="w-full">
//               <select
//                 className="h-[5vh] w-full cursor-pointer px-3 rounded outline-none font-medium border border-zinc-400"
//                 onChange={selectHandler}
//               >
//                 <option disabled selected>
//                   Select Report Type
//                 </option>
//                 <option value={"0"}>Deposite/Withdraw Reports</option>
//                 <option value={"4"}>Refund Reports</option>
//                 <option value={"1"}>Sport Report</option>
//                 <option value={"2"}>Casino Reports</option>
//                 <option value={"3"}>Third-Party Casino Reports</option>
//               </select>
//             </div>
//           </div>

//           {/* TABLE DISPLAY HERE */}
//           <div className={`w-full overflow-x-scroll relative`}>
//             {isLoading && (
//               <div className="absolute inset-0 flex items-center justify-center z-10">
//                 <img
//                   src=""
//                   className="w-7 h-10 animate-spin m-auto"
//                 />
//               </div>
//             )}
//             <Table columns={columns} data={data} selectableRows={false} />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AccountStatement;
