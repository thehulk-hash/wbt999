
import React, { useContext, useEffect, useRef, useState } from "react";
import { PlaceBetUseContext } from "../../Context/placeBetContext";
import ShowRunListPopup from "../ShowRunListPopup";
import useWhiteListData from "../../hook/useWhiteListData";
import { useUserPermissions } from "../../hook/useUserPermissions";

const MatchNormal = ({ normalData, myCurrentBets, mid, marketName,setMatchOdds  }) => {
  const {
    placeBet,
    setPlaceBet,
    betData,
    setBetData,
    setActiveMarketId
  } = useContext(PlaceBetUseContext);

  const [showRunList, setShowRunList] = useState(false);
  const [betName, setBetName] = useState(false);
  const [allRuns, setAllRuns] = useState([]);
  const [activeMainTab, setActiveMainTab] = useState("all");
  const [activeSessionTab, setActiveSessionTab] = useState("all");

  // website settings
  const { whiteListData } = useWhiteListData();
  
  // GET ACCESS PERMISSIONS
  const { UserPermissions } = useUserPermissions();

  // Check if market is inactive - BookMaker style
  const isMarketInactive = (status) => {
    return [
      "CLOSED",
      "SUSPENDED", 
      "Starting Soon.",
      "Ball Running",
      "LOSER",
      "WINNER",
      "THE DRAW"
    ].includes(status);
  };

  // Get status display text
  const getStatusText = (status) => {
    return status || "";
  };

  // Filter Bet To Show Profit Loss On Expected Run List
  const filterAllRuns = (allBets) => {
    const newRuns = [];

    allBets?.forEach((doc) => {
      const currentProfitLoss = (run) =>
        allBets.reduce((acc, bet) => {
          const isYesCategory =
            bet?.currentBet?.oddCategory.toLowerCase() === "yes";
          const matchOdd = Number(bet.currentBet.matchOdd);

          return (
            acc +
            (run < matchOdd
              ? isYesCategory
                ? -Number(bet.currentBet.loss)
                : Number(bet.currentBet.profit)
              : isYesCategory
              ? Number(bet.currentBet.profit)
              : -Number(bet.currentBet.loss))
          );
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
        const index = newRuns.findIndex((key) => key.run === run.run);

        if (index !== -1) {
          newRuns.splice(index, 1, run);
        } else {
          newRuns.push(run);
        }
      });
    });

    newRuns.sort((a, b) => a.run - b.run);
    setAllRuns(newRuns);
  };

  // Main Tabs Filtering
  const getMainFilteredData = () => {
    if (!normalData?.length) return [];

    switch (activeMainTab) {
      case "all":
        return normalData;
      
      case "session":
        // For session tab, we'll further filter by session subtabs
        return normalData.filter(data => 
          data?.rname?.toLowerCase().includes('over') || 
          data?.rname?.toLowerCase().includes('session') ||
          data?.rname?.toLowerCase().includes('runs') ||
          data?.rname?.toLowerCase().includes('wicket') ||
          data?.rname?.toLowerCase().includes('wkt') ||
          data?.rname?.toLowerCase().includes('player') ||
          data?.gtype?.toLowerCase().includes('session')
        );
      
      case "result":
        return normalData.filter(data => 
          data?.status?.toLowerCase().includes('waiting') ||
          data?.status?.toLowerCase().includes('result') ||
          isMarketInactive(data?.status)
        );
      
      default:
        return normalData;
    }
  };

  // Session Sub-tabs Filtering
  const getSessionFilteredData = (mainFilteredData) => {
    if (!mainFilteredData?.length || activeMainTab !== "session") return mainFilteredData;

    switch (activeSessionTab) {
      case "all":
        return mainFilteredData;
      
      case "overRuns":
        return mainFilteredData.filter(data => 
          data?.rname?.toLowerCase().includes('over') && 
          data?.rname?.toLowerCase().includes('runs')
        );
      
      case "wicket":
        return mainFilteredData.filter(data => 
          data?.rname?.toLowerCase().includes('wicket') ||
          data?.rname?.toLowerCase().includes('wkt')
        );
      
      case "playerRun":
        return mainFilteredData.filter(data => 
          (data?.rname?.toLowerCase().includes('run') || data?.rname?.toLowerCase().includes('runs')) &&
          !data?.rname?.toLowerCase().includes('over') &&
          (data?.rname?.toLowerCase().includes('g harris') || 
           data?.rname?.toLowerCase().includes('l wolvaardt') || 
           data?.rname?.toLowerCase().includes('t beaumont') ||
           data?.rname?.toLowerCase().includes('c knott') ||
           data?.rname?.toLowerCase().includes('player'))
        );
      
      case "others":
        return mainFilteredData.filter(data => 
          !data?.rname?.toLowerCase().includes('over') &&
          !data?.rname?.toLowerCase().includes('wicket') &&
          !data?.rname?.toLowerCase().includes('wkt') &&
          !(data?.rname?.toLowerCase().includes('run') && 
            (data?.rname?.toLowerCase().includes('g harris') || 
             data?.rname?.toLowerCase().includes('l wolvaardt')))
        );
      
      default:
        return mainFilteredData;
    }
  };

  const mainFilteredData = getMainFilteredData();
  const finalFilteredData = getSessionFilteredData(mainFilteredData);

  // Handle bet placement - BookMaker style
  const handleBetClick = (data, betType, matchOddVariant, oddCategory) => {
    if (Number(data?.[matchOddVariant]) > 0 && 
        !isMarketInactive(data?.status)) {
      setPlaceBet(true);
      const newBetData = {
        betName: data?.rname,
        boxColor: oddCategory === "Yes" ? "bg-[#72BBEF]" : "bg-[#FAA9BA]",
        matchOddVariant: matchOddVariant,
        matchOdd: data?.[matchOddVariant],
        betRate: oddCategory === "Yes" ? data?.bs1 : data?.ls1,
        stake: 0,
        sid: data?.sid,
        oddType: "fancy",
        oddSubType: "normal",
        oddCategory: oddCategory,
        status: data?.status,
         min:data.min,
         max:data.max,
      };
      setBetData(newBetData);
      setMatchOdds(normalData);
      setActiveMarketId(mid);
    }
  };

  // Render desktop table
  const renderDesktopTable = () => (
    <table className="w-full table table-bordered session-bets-table" style={{ borderRadius: '5px' }}>
      <tbody>
        {/* Header Row */}
        <tr className="sessions-header font-sans-serif">
          <th className="fs-12 light-gray text-uppercase w-40" style={{borderStyle:'hidden'}}>Selection</th>
          <th className="fs-12 w-51 light-gray px-0" style={{borderStyle:'hidden'}}>
            <div className="d-flex justify-content-center">
              <div className="text-center md_widdiv">
                {whiteListData?.whiteListData?.sportsSettings?.oddsName?.normal?.[0] ?? "No"}
              </div>
              <div className="text-center rate_th d-none d-sm-block">RATE</div>
              <div className="text-center md_widdiv">
                {whiteListData?.whiteListData?.sportsSettings?.oddsName?.normal?.[1] ?? "Yes"}
              </div>
              <div className="text-center rate_th d-none d-sm-block">RATE</div>
            </div>
          </th>
          <th className="fs-12 w-10 text-center light-gray" style={{borderStyle:'hidden'}}>P</th>
        </tr>

        {/* Data Rows */}
        {finalFilteredData?.length > 0 ? (
          finalFilteredData.map((data, index) => {
            const isInactive = isMarketInactive(data?.status);
            const statusText = getStatusText(data?.status);
            
            return (
              <React.Fragment key={index}>
                <tr 
                  id={`fancyOn${data?.sid}`} 
                  style={{ border: "1px solid #ddd" }}
                  className={`bg-white ${isInactive ? "inactive-market" : ""} ${
                    data.oddChanged ? "bg-yellow-50 transition-colors duration-500" : ""
                  }`}
                >
                  {/* Selection Column */}
                  <td className="pe-0 position-relative bg-white">
                    <div className="d-flex">
                      <span className="match_runner_name ">{data?.rname ?? "-"}</span>
                      <span className="tooltips ms-auto px-1">
                        <i className="fal fa-info-circle"></i>
                        <span className="tooltiptext text-dark z-[9999]">10/200000</span>
                      </span>
                    </div>
                  </td>

                  {/* Odds Column */}
                  <td className="position-relative p-0 fancy_rate">
                    <div className={`d-flex fancy ${isInactive ? "market-inactive" : ""}`}>
                      {/* No Bet */}
                      <div 
                        className={`khai_box_color ${
                          isInactive ? "bg-gray-300 cursor-not-allowed" : 
                          Number(data?.l1) > 0 ? "hover:bg-[#e897a8] cursor-pointer" : "bg-gray-300 cursor-not-allowed"
                        } ${data.oddChanged ? "animate-pulse" : ""}`}
                        style={{ 
                          backgroundColor: isInactive ? "#CBD5E0" : 
                            Number(data?.l1) > 0 ? "#FAA9BA" : "#CBD5E0" 
                        }}
                        onClick={() => !isInactive && Number(data?.l1) > 0 && handleBetClick(data, "No", "l1", "No")}
                      >
                        <span id={`fancylay${data?.sid}`}>{data?.l1 || "0"}</span>
                        <span className="d-sm-none session_rate fs-16">{data?.ls1}</span>
                      </div>
                      
                      {/* No Rate */}
                      <div className="d-none d-sm-block bet-val-cent rate_th">
                        <span className="fs-14">{data?.ls1}</span>
                      </div>

                      {/* Yes Bet */}
                      <div 
                        className={`lagai_box_color ${
                          isInactive ? "bg-gray-300 cursor-not-allowed" : 
                          Number(data?.b1) > 0 ? "hover:bg-[#5ca8e0] cursor-pointer" : "bg-gray-300 cursor-not-allowed"
                        } ${data.oddChanged ? "animate-pulse" : ""}`}
                        style={{ 
                          backgroundColor: isInactive ? "#CBD5E0" : 
                            Number(data?.b1) > 0 ? "#72BBEF" : "#CBD5E0" 
                        }}
                        onClick={() => !isInactive && Number(data?.b1) > 0 && handleBetClick(data, "Yes", "b1", "Yes")}
                      >
                        <span id={`fancyback${data?.sid}`}>{data?.b1 || "0"}</span>
                        <span className="d-sm-none session_rate fs-16">{data?.bs1}</span>
                      </div>

                      {/* Yes Rate */}
                      <div className="d-none d-sm-block bet-val-cent rate_th">
                        <span className="fs-14">{data?.bs1}</span>
                      </div>
                    </div>
                    
                    {/* Suspended/Closed Overlay - BookMaker Style */}
                    {isInactive && (
                      <div className="absolute inset-0 bg-gray-700 text-red-500 font-bold text-center opacity-95 flex items-center justify-center z-10 text-xs uppercase">
                        {statusText}
                      </div>
                    )}
                  </td>

                  {/* Ladder Column */}
                  <td className="bet-place-tbl-td  d-flex justify-content-center bet-val-cent font-sans-serif bg-white"
                  style={{borderStyle:'hidden'}}>
                    <img 
                      src="https://bsf666.co/assets/images/ladder.webp" 
                      width="50px" 
                      className={`ladder_img ${isInactive ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
                      onClick={() => {
                        if (!isInactive) {
                          setShowRunList(!showRunList);
                          setBetName(data?.rname);
                          filterAllRuns(
                            myCurrentBets?.currentBets?.filter(
                              (doc) =>
                                doc.currentBet.oddType === "fancy" &&
                                doc.currentBet.sid === data?.sid
                            )
                          );
                        }
                      }}
                    />
                  </td>
                </tr>

                {/* Remark Row */}
                {/* {data.remark && (
                  <tr>
                    <td colSpan="3" className="p-0">
                      <div className="w-full bg-blue-50 border-t border-blue-200">
                        <marquee className="text-sky-600 text-xs font-semibold py-1 px-3">
                          {data.remark}
                        </marquee>
                      </div>
                    </td>
                  </tr>
                )} */}
              </React.Fragment>
            );
          })
        ) : (
          <tr>
            <td colSpan="3" className="text-center py-4 text-muted">
              No data available
            </td>
          </tr>
        )}
      </tbody>
    </table>
  );

  // Render mobile table
  const renderMobileTable = () => (
    <table className="w-full table table-bordered session-bets-table">
      <tbody>
        {/* Mobile Header Row */}
        <tr className="sessions-header font-sans-serif">
          <th className="fs-12 border-none light-gray match_runner_name_mobile text-uppercase w-40"
           style={{borderStyle:'hidden'}}>Selection</th>
          <th className="fs-12 w-51 light-gray px-0"  style={{borderStyle:'hidden'}}>
            <div className="d-flex justify-content-center">
              <div className="text-center md_widdiv">
                {whiteListData?.whiteListData?.sportsSettings?.oddsName?.normal?.[0] ?? "No"}
              </div>
              <div className="text-center md_widdiv">
                {whiteListData?.whiteListData?.sportsSettings?.oddsName?.normal?.[1] ?? "Yes"}
              </div>
            </div>
          </th>
          <th className="fs-12 w-10 text-center light-gray"  style={{borderStyle:'hidden'}} >P</th>
        </tr>

        {/* Mobile Data Rows */}
        {finalFilteredData?.length > 0 ? (
          finalFilteredData.map((data, index) => {
            const isInactive = isMarketInactive(data?.status);
            const statusText = getStatusText(data?.status);
            
            return (
              <React.Fragment key={index}>
                <tr 
                  id={`fancyOn${data?.sid}`} 
                  style={{ border: "1px solid #ddd" }}
                  className={`${isInactive ? "inactive-market" : ""} ${
                    data.oddChanged ? "bg-yellow-50 transition-colors duration-500" : ""
                  }`}
                >
                  {/* Selection Column */}
                  <td className="pe-0">
                    <div className="d-flex">
                      <span className="match_runner_name match_runner_name_fancy match_runner_name_mobile">{data?.rname ?? "-"}</span>
                      <span className="tooltips ms-auto px-1">
                        <i className="fal fa-info-circle"></i>
                        <span className="tooltiptext">10/200000</span>
                      </span>
                    </div>
                  </td>

                  {/* Odds Column */}
                  <td className="position-relative p-0 fancy_rate">
                    <div className={`d-flex fancy ${isInactive ? "market-inactive" : ""}`}>
                      {/* No Bet */}
                      {/* <div 
                        className={`khai_box_color ${
                          isInactive ? "bg-gray-300 cursor-not-allowed" : 
                          Number(data?.l1) > 0 ? "hover:bg-[#e897a8] cursor-pointer" : "bg-gray-300 cursor-not-allowed"
                        } ${data.oddChanged ? "animate-pulse" : ""}`}
                        style={{ 
                          backgroundColor: isInactive ? "#CBD5E0" : 
                            Number(data?.l1) > 0 ? "#FAA9BA" : "#CBD5E0" 
                        }}
                        onClick={() => !isInactive && Number(data?.l1) > 0 && handleBetClick(data, "No", "l1", "No")}
                      >
                        <span id={`fancylay${data?.sid}`}>{data?.l1 || "0"}</span>
                        <span className="d-sm-none session_rate fs-16">{data?.ls1}</span>
                      </div> */}
                       <div 
                        className={`khai_box_color ${
                          isInactive ? "bg-gray-300 cursor-not-allowed" : 
                          Number(data?.l1) > 0 ? "hover:bg-[#e897a8] cursor-pointer" : "bg-gray-300 cursor-not-allowed"
                        } ${data.oddChanged ? "animate-pulse" : ""}`}
                        style={{ 
                          backgroundColor: isInactive ? "#CBD5E0" : 
                            Number(data?.l1) > 0 ? "#FAA9BA" : "#CBD5E0" 
                        }}
                        onClick={() => !isInactive && Number(data?.l1) > 0 && handleBetClick(data, "No", "l1", "No")}
                      >
                        <span id={`fancylay${data?.sid}`}>{data?.l1 || "0"}</span> <br></br>
                        <span className="d-sm-none session_rate fs-16">{data?.ls1}</span>
                      </div>

                      {/* Yes Bet */}
                      <div 
                        className={`lagai_box_color ${
                          isInactive ? "bg-gray-300 cursor-not-allowed" : 
                          Number(data?.b1) > 0 ? "hover:bg-[#5ca8e0] cursor-pointer" : "bg-gray-300 cursor-not-allowed"
                        } ${data.oddChanged ? "animate-pulse" : ""}`}
                        style={{ 
                          backgroundColor: isInactive ? "#CBD5E0" : 
                            Number(data?.b1) > 0 ? "#72BBEF" : "#CBD5E0" 
                        }}
                        onClick={() => !isInactive && Number(data?.b1) > 0 && handleBetClick(data, "Yes", "b1", "Yes")}
                      >
                        <span id={`fancyback${data?.sid}`}>{data?.b1 || "0"}</span> <br></br>
                        <span className="d-sm-none session_rate fs-16">{data?.bs1}</span>
                      </div>
                    </div>
                    
                    {/* Suspended/Closed Overlay - BookMaker Style */}
                    {isInactive && (
                      <div className="absolute inset-0 bg-gray-700 text-red-500 font-bold text-center opacity-95 flex items-center justify-center z-10 text-xs uppercase">
                        {statusText}
                      </div>
                    )}
                  </td>

                  {/* Ladder Column */}
                  <td className="bet-place-tbl-td bet-val-cent font-sans-serif bg-white">
                    <img 
                      src="https://bsf666.co/assets/images/ladder.webp" 
                      width="50px" 
                      className={`ladder_img ${isInactive ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
                      onClick={() => {
                        if (!isInactive) {
                          setShowRunList(!showRunList);
                          setBetName(data?.rname);
                          filterAllRuns(
                            myCurrentBets?.currentBets?.filter(
                              (doc) =>
                                doc.currentBet.oddType === "fancy" &&
                                doc.currentBet.sid === data?.sid
                            )
                          );
                        }
                      }}
                    />
                  </td>
                </tr>

                {/* Remark Row */}
                {/* {data.remark && (
                  <tr>
                    <td colSpan="3" className="p-0">
                      <div className="w-full bg-blue-50 border-t border-blue-200">
                        <marquee className="text-sky-600 text-xs font-semibold py-1 px-3">
                          {data.remark}
                        </marquee>
                      </div>
                    </td>
                  </tr>
                )} */}
              </React.Fragment>
            );
          })
        ) : (
          <tr>
            <td colSpan="3" className="text-center py-4 text-muted">
              No data available
            </td>
          </tr>
        )}
      </tbody>
    </table>
  );

  return (
    <div className="w-full">
      {normalData?.length > 0 && (
        <>
          <div id="fancy_table_own" className="md:container scroll-form custom-markets-divs">
            
            {/* Market Header */}
            <div className="market_type_row py-1 rounded-bottom-0 d-flex justify-content-between align-items-center"
            style={{textDecoration:'none'}}>
              <div className="fs-12 fw-bold" style={{textDecoration:'none'}}>Fancy Markets</div>
              <div className="pt-1">
                <span className="me-2 bg-white-badge fw-bold">0</span>
              </div>
            </div>

            {/* Main Tabs Navigation */}
            <div className="market_type_row mx-auto rounded-0 pt-1 pb-0 ng-star-inserted">
              <nav className="mx-md-auto all-fancy-category pb-1 ng-star-inserted">
                <div id="nav-tab" role="tablist" className="nav nav-tabs px-1 border-0">
                  <button 
                    id="nav-all-tab"
                    className={`nav-link ${activeMainTab === "all" ? "active" : ""}`}
                    onClick={() => setActiveMainTab("all")}
                  >
                    All
                  </button>
                  <button 
                    id="nav-session-tab"
                    className={`nav-link ${activeMainTab === "session" ? "active" : ""}`}
                    onClick={() => setActiveMainTab("session")}
                  >
                    Session
                  </button>
                  <button 
                    id="nav-result-tab"
                    className={`nav-link ${activeMainTab === "result" ? "active" : ""}`}
                    onClick={() => setActiveMainTab("result")}
                  >
                    Result Waiting
                  </button>
                </div>
              </nav>
            </div>

            {/* Session Sub-tabs - Only show when Session main tab is active */}
            {activeMainTab === "session" && (
              <nav className="overFancy px-0 py-1 p-md-2" style={{backgroundColor:'var(--bg_theme_color)'}}>
                <div id="nav-tab" role="tablist" className="nav nav-tabs flex-nowrap border-0 overflowX-auto justify-content-lg-center">
                  <button 
                    className={`nav-link text-nowrap ${activeSessionTab === "all" ? "active" : ""}`}
                    onClick={() => setActiveSessionTab("all")}
                  >
                    All
                  </button>
                  <button 
                    className={`nav-link text-nowrap ${activeSessionTab === "overRuns" ? "active" : ""}`}
                    onClick={() => setActiveSessionTab("overRuns")}
                  >
                    Over Runs
                  </button>
                  <button 
                    className={`nav-link text-nowrap ${activeSessionTab === "wicket" ? "active" : ""}`}
                    onClick={() => setActiveSessionTab("wicket")}
                  >
                    Wicket
                  </button>
                  <button 
                    className={`nav-link text-nowrap ${activeSessionTab === "playerRun" ? "active" : ""}`}
                    onClick={() => setActiveSessionTab("playerRun")}
                  >
                    Player Run
                  </button>
                  <button 
                    className={`nav-link text-nowrap ${activeSessionTab === "others" ? "active" : ""}`}
                    onClick={() => setActiveSessionTab("others")}
                  >
                    Others
                  </button>
                </div>
              </nav>
            )}

            {/* Desktop View */}
            <div className="hidden md:block">
              {renderDesktopTable()}
            </div>

            {/* Mobile View */}
            <div className="block md:hidden">
              {renderMobileTable()}
            </div>
          </div>
        </>
      )}
      
      {/* Run List Popup */}
      {showRunList && (
        <div className="w-full min-h-full">
          <div className="w-full m-auto md:mx-auto">
            <ShowRunListPopup
              showRunList={showRunList}
              setShowRunList={setShowRunList}
              betName={betName}
              allRuns={allRuns}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default MatchNormal;
// // 2020 proper working designing 
// import React, { useContext, useEffect, useRef, useState } from "react";
// import { PlaceBetUseContext } from "../../Context/placeBetContext";
// import ShowRunListPopup from "../ShowRunListPopup";
// import useWhiteListData from "../../hook/useWhiteListData";
// import { useUserPermissions } from "../../hook/useUserPermissions";

// const MatchNormal = ({ normalData, myCurrentBets, mid, marketName }) => {
//   const {
//     placeBet,
//     setPlaceBet,
//     betData,
//     setBetData,
//     setActiveMarketId
//   } = useContext(PlaceBetUseContext);

//   const [showRunList, setShowRunList] = useState(false);
//   const [betName, setBetName] = useState(false);
//   const [allRuns, setAllRuns] = useState([]);
//   const [activeMainTab, setActiveMainTab] = useState("all");
//   const [activeSessionTab, setActiveSessionTab] = useState("all");

//   // website settings
//   const { whiteListData } = useWhiteListData();


  
//   // GET ACCESS PERMISSIONS
//   const { UserPermissions } = useUserPermissions();



//   // Filter Bet To Show Profit Loss On Expected Run List
//   const filterAllRuns = (allBets) => {
//     const newRuns = [];

//     allBets?.forEach((doc) => {
//       const currentProfitLoss = (run) =>
//         allBets.reduce((acc, bet) => {
//           const isYesCategory =
//             bet?.currentBet?.oddCategory.toLowerCase() === "yes";
//           const matchOdd = Number(bet.currentBet.matchOdd);

//           return (
//             acc +
//             (run < matchOdd
//               ? isYesCategory
//                 ? -Number(bet.currentBet.loss)
//                 : Number(bet.currentBet.profit)
//               : isYesCategory
//               ? Number(bet.currentBet.profit)
//               : -Number(bet.currentBet.loss))
//           );
//         }, 0);

//       const runs = [
//         {
//           run: Number(doc.currentBet.matchOdd) - 1,
//           profitLoss: currentProfitLoss(Number(doc.currentBet.matchOdd) - 1),
//         },
//         {
//           run: Number(doc.currentBet.matchOdd),
//           profitLoss: currentProfitLoss(Number(doc.currentBet.matchOdd)),
//         },
//         {
//           run: Number(doc.currentBet.matchOdd) + 1,
//           profitLoss: currentProfitLoss(Number(doc.currentBet.matchOdd) + 1),
//         },
//       ];

//       runs.forEach((run) => {
//         const index = newRuns.findIndex((key) => key.run === run.run);

//         if (index !== -1) {
//           newRuns.splice(index, 1, run);
//         } else {
//           newRuns.push(run);
//         }
//       });
//     });

//     newRuns.sort((a, b) => a.run - b.run);
//     setAllRuns(newRuns);
//   };

//   // Main Tabs Filtering
//   const getMainFilteredData = () => {
//     if (!normalData?.length) return [];

//     switch (activeMainTab) {
//       case "all":
//         return normalData;
      
//       case "session":
//         // For session tab, we'll further filter by session subtabs
//         return normalData.filter(data => 
//           data?.rname?.toLowerCase().includes('over') || 
//           data?.rname?.toLowerCase().includes('session') ||
//           data?.rname?.toLowerCase().includes('runs') ||
//           data?.rname?.toLowerCase().includes('wicket') ||
//           data?.rname?.toLowerCase().includes('wkt') ||
//           data?.rname?.toLowerCase().includes('player') ||
//           data?.gtype?.toLowerCase().includes('session')
//         );
      
//       case "result":
//         return normalData.filter(data => 
//           data?.status?.toLowerCase().includes('waiting') ||
//           data?.status?.toLowerCase().includes('result')
//         );
      
//       default:
//         return normalData;
//     }
//   };

//   // Session Sub-tabs Filtering
//   const getSessionFilteredData = (mainFilteredData) => {
//     if (!mainFilteredData?.length || activeMainTab !== "session") return mainFilteredData;

//     switch (activeSessionTab) {
//       case "all":
//         return mainFilteredData;
      
//       case "overRuns":
//         return mainFilteredData.filter(data => 
//           data?.rname?.toLowerCase().includes('over') && 
//           data?.rname?.toLowerCase().includes('runs')
//         );
      
//       case "wicket":
//         return mainFilteredData.filter(data => 
//           data?.rname?.toLowerCase().includes('wicket') ||
//           data?.rname?.toLowerCase().includes('wkt')
//         );
      
//       case "playerRun":
//         return mainFilteredData.filter(data => 
//           (data?.rname?.toLowerCase().includes('run') || data?.rname?.toLowerCase().includes('runs')) &&
//           !data?.rname?.toLowerCase().includes('over') &&
//           (data?.rname?.toLowerCase().includes('g harris') || 
//            data?.rname?.toLowerCase().includes('l wolvaardt') || 
//            data?.rname?.toLowerCase().includes('t beaumont') ||
//            data?.rname?.toLowerCase().includes('c knott') ||
//            data?.rname?.toLowerCase().includes('player'))
//         );
      
//       case "others":
//         return mainFilteredData.filter(data => 
//           !data?.rname?.toLowerCase().includes('over') &&
//           !data?.rname?.toLowerCase().includes('wicket') &&
//           !data?.rname?.toLowerCase().includes('wkt') &&
//           !(data?.rname?.toLowerCase().includes('run') && 
//             (data?.rname?.toLowerCase().includes('g harris') || 
//              data?.rname?.toLowerCase().includes('l wolvaardt')))
//         );
      
//       default:
//         return mainFilteredData;
//     }
//   };

//   const mainFilteredData = getMainFilteredData();
//   const finalFilteredData = getSessionFilteredData(mainFilteredData);

//   // Handle bet placement
//   const handleBetClick = (data, betType, matchOddVariant, oddCategory) => {
//     if (Number(data?.[matchOddVariant]) > 0 && 
//         !["CLOSED", "SUSPENDED", "Starting Soon.", "Ball Running"].includes(data?.status)) {
//       setPlaceBet(true);
//       const newBetData = {
//         betName: data?.rname,
//         boxColor: oddCategory === "Yes" ? "bg-[#72BBEF]" : "bg-[#FAA9BA]",
//         matchOddVariant: matchOddVariant,
//         matchOdd: data?.[matchOddVariant],
//         betRate: oddCategory === "Yes" ? data?.bs1 : data?.ls1,
//         stake: 0,
//         sid: data?.sid,
//         oddType: "fancy",
//         oddSubType: "normal",
//         oddCategory: oddCategory,
//         status: data?.status,
//       };
//       setBetData(newBetData);
//       setActiveMarketId(mid);
//     }
//   };

//   // Render desktop table
//   const renderDesktopTable = () => (
//     <table className="w-full table table-bordered session-bets-table" style={{ borderRadius: '5px' }}>
//       <tbody>
//         {/* Header Row */}
//         <tr className="sessions-header font-sans-serif">
//           <th className="fs-12 light-gray text-uppercase w-40">Selection</th>
//           <th className="fs-12 w-51 light-gray px-0">
//             <div className="d-flex justify-content-center">
//               <div className="text-center md_widdiv">
//                 {whiteListData?.whiteListData?.sportsSettings?.oddsName?.normal?.[0] ?? "No"}
//               </div>
//               <div className="text-center rate_th d-none d-sm-block">RATE</div>
//               <div className="text-center md_widdiv">
//                 {whiteListData?.whiteListData?.sportsSettings?.oddsName?.normal?.[1] ?? "Yes"}
//               </div>
//               <div className="text-center rate_th d-none d-sm-block">RATE</div>
//             </div>
//           </th>
//           <th className="fs-12 w-10 text-center light-gray">P</th>
//         </tr>

//         {/* Data Rows */}
//         {finalFilteredData?.length > 0 ? (
//           finalFilteredData.map((data, index) => (
//             <React.Fragment key={index}>
//               <tr id={`fancyOn${data?.sid}`} style={{ border: "1px solid #ddd" }}>
//                 {/* Selection Column */}
//                 <td className="pe-0">
//                   <div className="d-flex">
//                     <span className="match_runner_name">{data?.rname ?? "-"}</span>
//                     <span className="tooltips ms-auto px-1">
//                       <i className="fal fa-info-circle"></i>
//                       <span className="tooltiptext text-dark z-[9999]">10/200000</span>
//                     </span>
//                   </div>
//                 </td>

//                 {/* Odds Column */}
//                 <td className="position-relative p-0 fancy_rate">
//                   <div className="d-flex fancy">
//                     {/* No Bet */}
//                     <div 
//                       className={`khai_box_color cursor-pointer ${
//                         ["CLOSED", "SUSPENDED", "Starting Soon.", "Ball Running"].includes(data?.status) 
//                           ? "close-status" 
//                           : ""
//                       }`}
//                       onClick={() => handleBetClick(data, "No", "l1", "No")}
//                     >
//                       <span id={`fancylay${data?.sid}`}>{data?.l1}</span>
//                       <span className="d-sm-none session_rate fs-16">{data?.ls1}</span>
//                     </div>
                    
//                     {/* No Rate */}
//                     <div className="d-none d-sm-block bet-val-cent rate_th">
//                       <span className="fs-14">{data?.ls1}</span>
//                     </div>

//                     {/* Yes Bet */}
//                     <div 
//                       className={`lagai_box_color cursor-pointer ${
//                         ["CLOSED", "SUSPENDED", "Starting Soon.", "Ball Running"].includes(data?.status) 
//                           ? "close-status" 
//                           : ""
//                       }`}
//                       onClick={() => handleBetClick(data, "Yes", "b1", "Yes")}
//                     >
//                       <span id={`fancyback${data?.sid}`}>{data?.b1}</span>
//                       <span className="d-sm-none session_rate fs-16">{data?.bs1}</span>
//                     </div>

//                     {/* Yes Rate */}
//                     <div className="d-none d-sm-block bet-val-cent rate_th">
//                       <span className="fs-14">{data?.bs1}</span>
//                     </div>
//                   </div>
//                 </td>

//                 {/* Ladder Column */}
//                 <td className="bet-place-tbl-td d-flex justify-content-center bet-val-cent close-status font-sans-serif">
//                   <img 
//                     src="https://bsf666.co/assets/images/ladder.webp" 
//                     width="50px" 
//                     className="ladder_img cursor-pointer"
//                     onClick={() => {
//                       setShowRunList(!showRunList);
//                       setBetName(data?.rname);
//                       filterAllRuns(
//                         myCurrentBets?.currentBets?.filter(
//                           (doc) =>
//                             doc.currentBet.oddType === "fancy" &&
//                             doc.currentBet.sid === data?.sid
//                         )
//                       );
//                     }}
//                   />
//                 </td>
//               </tr>
//             </React.Fragment>
//           ))
//         ) : (
//           <tr>
//             <td colSpan="3" className="text-center py-4 text-muted">
//               No data available
//             </td>
//           </tr>
//         )}
//       </tbody>
//     </table>
//   );

//   // Render mobile table
//   const renderMobileTable = () => (
//     <table className="w-full table table-bordered session-bets-table">
//       <tbody>
//         {/* Mobile Header Row */}
//         <tr className="sessions-header font-sans-serif">
//           <th className="fs-12 light-gray text-uppercase w-40">Selection</th>
//           <th className="fs-12 w-45 light-gray px-0">
//             <div className="d-flex justify-content-center">
//               <div className="text-center md_widdiv">
//                 {whiteListData?.whiteListData?.sportsSettings?.oddsName?.normal?.[0] ?? "No"}
//               </div>
//               <div className="text-center md_widdiv">
//                 {whiteListData?.whiteListData?.sportsSettings?.oddsName?.normal?.[1] ?? "Yes"}
//               </div>
//             </div>
//           </th>
//           <th className="fs-12 w-15 text-center light-gray">P</th>
//         </tr>

//         {/* Mobile Data Rows */}
//         {finalFilteredData?.length > 0 ? (
//           finalFilteredData.map((data, index) => (
//             <React.Fragment key={index}>
//               <tr id={`fancyOn${data?.sid}`} style={{ border: "1px solid #ddd" }}>
//                 {/* Selection Column */}
//                 <td className="pe-0">
//                   <div className="d-flex">
//                     <span className="match_runner_name">{data?.rname ?? "-"}</span>
//                     <span className="tooltips ms-auto px-1">
//                       <i className="fal fa-info-circle"></i>
//                       <span className="tooltiptext">10/200000</span>
//                     </span>
//                   </div>
//                 </td>

//                 {/* Odds Column */}
//                 <td className="position-relative p-0 fancy_rate">
//                   <div className="d-flex fancy">
//                     {/* No Bet */}
//                     <div 
//                       className={`khai_box_color cursor-pointer ${
//                         ["CLOSED", "SUSPENDED", "Starting Soon.", "Ball Running"].includes(data?.status) 
//                           ? "close-status" 
//                           : ""
//                       }`}
//                       onClick={() => handleBetClick(data, "No", "l1", "No")}
//                     >
//                       <span id={`fancylay${data?.sid}`}>{data?.l1}</span>
//                       <span className="d-sm-none session_rate fs-16">{data?.ls1}</span>
//                     </div>

//                     {/* Yes Bet */}
//                     <div 
//                       className={`lagai_box_color cursor-pointer ${
//                         ["CLOSED", "SUSPENDED", "Starting Soon.", "Ball Running"].includes(data?.status) 
//                           ? "close-status" 
//                           : ""
//                       }`}
//                       onClick={() => handleBetClick(data, "Yes", "b1", "Yes")}
//                     >
//                       <span id={`fancyback${data?.sid}`}>{data?.b1}</span>
//                       <span className="d-sm-none session_rate fs-16">{data?.bs1}</span>
//                     </div>
//                   </div>
//                 </td>

//                 {/* Ladder Column */}
//                 <td className="bet-place-tbl-td bet-val-cent close-status font-sans-serif">
//                   <img 
//                     src="https://bsf666.co/assets/images/ladder.webp" 
//                     width="50px" 
//                     className="ladder_img cursor-pointer"
//                     onClick={() => {
//                       setShowRunList(!showRunList);
//                       setBetName(data?.rname);
//                       filterAllRuns(
//                         myCurrentBets?.currentBets?.filter(
//                           (doc) =>
//                             doc.currentBet.oddType === "fancy" &&
//                             doc.currentBet.sid === data?.sid
//                         )
//                       );
//                     }}
//                   />
//                 </td>
//               </tr>
//             </React.Fragment>
//           ))
//         ) : (
//           <tr>
//             <td colSpan="3" className="text-center py-4 text-muted">
//               No data available
//             </td>
//           </tr>
//         )}
//       </tbody>
//     </table>
//   );

//   return (
//     <div className="w-full">
//       {normalData?.length > 0 && (
//         <>
//           <div id="fancy_table_own" className="container scroll-form custom-markets-divs mx-[5px]">
            
//             {/* Market Header */}
//             <div className="market_type_row py-1 rounded-bottom-0 d-flex justify-content-between align-items-center">
//               <div className="fs-12 fw-bold">Fancy Markets</div>
//               <div className="pt-1">
//                 <span className="me-2 bg-white-badge fw-bold">0</span>
//               </div>
//             </div>

//             {/* Main Tabs Navigation */}
//             <div className="market_type_row mx-auto rounded-0 pt-1 pb-0 ng-star-inserted">
//               <nav className="mx-md-auto all-fancy-category pb-1 ng-star-inserted">
//                 <div id="nav-tab" role="tablist" className="nav nav-tabs px-1 border-0">
//                   <button 
//                     id="nav-all-tab"
//                     className={`nav-link ${activeMainTab === "all" ? "active" : ""}`}
//                     onClick={() => setActiveMainTab("all")}
//                   >
//                     All
//                   </button>
//                   <button 
//                     id="nav-session-tab"
//                     className={`nav-link ${activeMainTab === "session" ? "active" : ""}`}
//                     onClick={() => setActiveMainTab("session")}
//                   >
//                     Session
//                   </button>
//                   <button 
//                     id="nav-result-tab"
//                     className={`nav-link ${activeMainTab === "result" ? "active" : ""}`}
//                     onClick={() => setActiveMainTab("result")}
//                   >
//                     Result Waiting
//                   </button>
//                 </div>
//               </nav>
//             </div>

//             {/* Session Sub-tabs - Only show when Session main tab is active */}
//             {activeMainTab === "session" && (
//               <nav className="overFancy px-0 py-1 p-md-2" style={{backgroundColor:'var(--bg_theme_color)'}}>
//                 <div id="nav-tab" role="tablist" className="nav nav-tabs flex-nowrap border-0 overflowX-auto justify-content-lg-center">
//                   <button 
//                     className={`nav-link text-nowrap ${activeSessionTab === "all" ? "active" : ""}`}
//                     onClick={() => setActiveSessionTab("all")}
//                   >
//                     All
//                   </button>
//                   <button 
//                     className={`nav-link text-nowrap ${activeSessionTab === "overRuns" ? "active" : ""}`}
//                     onClick={() => setActiveSessionTab("overRuns")}
//                   >
//                     Over Runs
//                   </button>
//                   <button 
//                     className={`nav-link text-nowrap ${activeSessionTab === "wicket" ? "active" : ""}`}
//                     onClick={() => setActiveSessionTab("wicket")}
//                   >
//                     Wicket
//                   </button>
//                   <button 
//                     className={`nav-link text-nowrap ${activeSessionTab === "playerRun" ? "active" : ""}`}
//                     onClick={() => setActiveSessionTab("playerRun")}
//                   >
//                     Player Run
//                   </button>
//                   <button 
//                     className={`nav-link text-nowrap ${activeSessionTab === "others" ? "active" : ""}`}
//                     onClick={() => setActiveSessionTab("others")}
//                   >
//                     Others
//                   </button>
//                 </div>
//               </nav>
//             )}

//             {/* Desktop View */}
//             <div className="hidden md:block">
//               {renderDesktopTable()}
//             </div>

//             {/* Mobile View */}
//             <div className="block md:hidden">
//               {renderMobileTable()}
//             </div>
//           </div>
//         </>
//       )}
      
//       {/* Run List Popup */}
//       {showRunList && (
//         <div className="w-full  min-h-full">
//           <div className="w-full m-auto md:mx-auto">
//             <ShowRunListPopup
//               showRunList={showRunList}
//               setShowRunList={setShowRunList}
//               betName={betName}
//               allRuns={allRuns}
//             />
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default MatchNormal;




////// bsf666 designing

// // import React, { useContext, useEffect, useRef, useState } from "react";
// // import { PlaceBetUseContext } from "../../Context/placeBetContext";
// // import ShowRunListPopup from "../ShowRunListPopup";
// // import useWhiteListData from "../../hook/useWhiteListData";
// // import { useUserPermissions } from "../../hook/useUserPermissions";

// // const MatchNormal = ({ normalData, myCurrentBets, mid,marketName }) => {
// //   // console.log('normal data',normalData)
// //   const {
// //     placeBet,
// //     setPlaceBet,
// //     betData,
// //     setBetData,
// //     latestBetData,
// //     setLatestBetData,
// //     setActiveMarketId
// //   } = useContext(PlaceBetUseContext);

// //   const [showRunList, setShowRunList] = useState(false);
// //   const [betName, setBetName] = useState(false);
// //   const [allRuns, setAllRuns] = useState([]);

// //   // Filter Bet To Show Profit Loss On Expected Run List
// //   const filterAllRuns = (allBets) => {
// //     const newRuns = [];

// //     allBets?.forEach((doc) => {
// //       const currentProfitLoss = (run) =>
// //         allBets.reduce((acc, bet) => {
// //           const isYesCategory =
// //             bet?.currentBet?.oddCategory.toLowerCase() === "yes";
// //           const matchOdd = Number(bet.currentBet.matchOdd);

// //           return (
// //             acc +
// //             (run < matchOdd
// //               ? isYesCategory
// //                 ? -Number(bet.currentBet.loss)
// //                 : Number(bet.currentBet.profit)
// //               : isYesCategory
// //               ? Number(bet.currentBet.profit)
// //               : -Number(bet.currentBet.loss))
// //           );
// //         }, 0);

// //       const runs = [
// //         {
// //           run: Number(doc.currentBet.matchOdd) - 1,
// //           profitLoss: currentProfitLoss(Number(doc.currentBet.matchOdd) - 1),
// //         },
// //         {
// //           run: Number(doc.currentBet.matchOdd),
// //           profitLoss: currentProfitLoss(Number(doc.currentBet.matchOdd)),
// //         },
// //         {
// //           run: Number(doc.currentBet.matchOdd) + 1,
// //           profitLoss: currentProfitLoss(Number(doc.currentBet.matchOdd) + 1),
// //         },
// //       ];

// //       runs.forEach((run) => {
// //         const index = newRuns.findIndex((key) => key.run === run.run);

// //         if (index !== -1) {
// //           newRuns.splice(index, 1, run);
// //         } else {
// //           newRuns.push(run);
// //         }
// //       });
// //     });

// //     newRuns.sort((a, b) => a.run - b.run);
// //     setAllRuns(newRuns);
// //   };

// //   // website settings
// //   const { baseUrl, whiteListData, isLoading, error } = useWhiteListData();
// // // console.log('vikash',whiteListData.gtype)
// //   // GET ACCESS PERMISSIONS
// //   const { UserPermissions } = useUserPermissions();

// //   return (
// //     <div className="w-full">
// //       {normalData.length > 0 && (
// //         <>
// //           <div id="fancy_table_own" className="row scroll-form custom-markets-divs mx-[5px]">            
// //             {/* Desktop View - Single Table */}
// //             <div className="hidden md:block">
// //               <table className="w-full table table-bordered session-bets-table" style={{borderRadius:'5px',}}>
// //                 <tbody>
// //                   {/* Session Title Row */}
// //                   {/* <tr className=" border-hidden" style={{borderRadius:'5px',borderStyle:'hidden'}} > */}
// //                     {/* <th colSpan="12" className="bet-place-tbl-th  market_type_row market-name-row-color font-sans-serif ls-2"
// //                     style={{borderRadius:'5px !important',padding:'5px !important'}}> */}
// //                     <tr className="border-hidden" style={{borderStyle:'hidden !important',}}>
// //             <th colSpan="12" className="bet-place-tbl-th  market_type_row market-name-row-color font-sans-serif ls-2"
// //                        style={{borderRadius:'5px !important',padding:'5px !important'}}>
// //                       <div style={{display: "flex", justifyContent: "space-between", alignItems: "center",borderRadius:'5px'}}>
// //                         <div style={{fontSize: "12px", display: "flex", alignItems: "center"}}>{normalData[0].gtype.toLowerCase().replace(/_/g, ' ')}</div>
// //                         <div style={{marginLeft: "20px", display: "flex", alignItems: "center", paddingTop: "3px"}}>
// //                           <span className="pull-right font-sans-serif" style={{marginLeft: "20px"}}>
// //                             <p className="highlight-red session_count_right">0</p>
// //                           </span>
// //                           <div className="d-flex">
// //                             <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 1024 1024" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg" style={{marginLeft: "10px"}}>
// //                               <path d="M884 256h-75c-5.1 0-9.9 2.5-12.9 6.6L512 654.2 227.9 262.6c-3-4.1-7.8-6.6-12.9-6.6h-75c-6.5 0-10.3 7.4-6.5 12.7l352.6 486.1c12.8 17.6 39 17.6 51.7 0l352.6-486.1c3.9-5.3.1-12.7-6.4-12.7z"></path>
// //                             </svg>
// //                           </div>
// //                         </div>
// //                       </div>
// //                     </th>
// //                   </tr>

// //                   {/* Header Row */}
// //                   <tr colSpan="12" className="sessions-header font-sans-serif">
// //                     <th colSpan="5" className="bet-place-tbl-th run-pos-rate-amt-run-mod-color font-sans-serif">
// //                       <div className="d-flex limitcolor">Min : 100 | Max : 1L</div>
// //                     </th>
// //                     <th colSpan="2" className="bet-odds-type bet-place-tbl-th not-box-color font-sans-serif">
// //                       {whiteListData?.whiteListData?.sportsSettings?.oddsName?.normal?.[0] ?? "No"}
// //                     </th>
// //                     <th colSpan="1" id="session_bet_row" className="bet-place-tbl-th run-pos-rate-amt-run-mod-color font-sans-serif hideinmob">
// //                       RATE
// //                     </th>
// //                     <th colSpan="2" className="bet-odds-type bet-place-tbl-th yes-box-color font-sans-serif">
// //                       {whiteListData?.whiteListData?.sportsSettings?.oddsName?.normal?.[1] ?? "Yes"}
// //                     </th>
// //                     <th colSpan="1" id="session_bet_row" className="bet-place-tbl-th run-pos-rate-amt-run-mod-color font-sans-serif hideinmob">
// //                       RATE
// //                     </th>
// //                     <th colSpan="1" className="bet-place-tbl-th run-pos-rate-amt-run-mod-color font-sans-serif"></th>
// //                   </tr>

// //                   {/* Data Rows */}
// //                   {normalData?.map((data, index) => (
// //                     <React.Fragment key={index}>
// //                       <tr id={`fancyOn${data?.sid}`}>
// //                         <td colSpan="5" className="bet-place-tbl-td font-sans-serif overflowtext" style={{whiteSpace: "inherit", textAlign: "left"}}>
// //                           <span className="matchnamespanmob">{data?.rname ?? "-"}</span>
// //                         </td>
// //                         <td colSpan="2" className={`fw-80 font-sans-serif open-keyboard-session not-value-box-color SessionTable bet-place-tbl-td first-runner-bet-odds-yes-value cursor-pointer ${["CLOSED", "SUSPENDED", "Starting Soon.", "Ball Running"].includes(data?.status) ? "close-status" : ""} not-box-color`}
// //                           onClick={(e) => {
// //                             e.preventDefault();
// //                             if (Number(data?.l1) > 0 && !["CLOSED", "SUSPENDED", "Starting Soon.", "Ball Running"].includes(data?.status)) {
// //                               setPlaceBet(true);
// //                               const newBetData = {
// //                                 betName: data?.rname,
// //                                 boxColor: "bg-[#FAA9BA]",
// //                                 matchOddVariant: "l1",
// //                                 matchOdd: data?.l1,
// //                                 betRate: data?.ls1,
// //                                 stake: 0,
// //                                 sid: data?.sid,
// //                                 oddType: "fancy",
// //                                 oddSubType: "normal",
// //                                 oddCategory: "No",
// //                                 status: data?.status,
// //                               };
// //                               setBetData(newBetData);
// //                               setActiveMarketId(mid);
// //                             }
// //                           }}
// //                         >
// //                           <span id={`fancylay${data?.sid}`}>{data?.l1}</span>
// //                           <br />
// //                           {/* <p className="hidden-lg hidden-md hidden-sm session_rate">{data?.ls1}</p> */}
// //                         </td>
// //                         <td colSpan="1" id="session_bet_row" className="hideinmob bet-place-tbl-td bet-val-cent font-sans-serif">
// //                           <span style={{fontSize: "14px", fontWeight: "400"}}>{data?.ls1}</span>
// //                         </td>
// //                         <td colSpan="2" className={`fw-80 font-sans-serif open-keyboard-session yes-value-box-color SessionTable bet-place-tbl-td first-runner-bet-odds-no-value cursor-pointer ${["CLOSED", "SUSPENDED", "Starting Soon.", "Ball Running"].includes(data?.status) ? "close-status" : ""} yes-box-color`}
// //                           onClick={(e) => {
// //                             e.preventDefault();
// //                             if (Number(data?.b1) > 0 && !["CLOSED", "SUSPENDED", "Starting Soon.", "Ball Running"].includes(data?.status)) {
// //                               setPlaceBet(true);
// //                               const newBetData = {
// //                                 betName: data?.rname,
// //                                 boxColor: "bg-[#72BBEF]",
// //                                 matchOddVariant: "b1",
// //                                 matchOdd: data?.b1,
// //                                 betRate: data?.bs1,
// //                                 stake: 0,
// //                                 sid: data?.sid,
// //                                 oddType: "fancy",
// //                                 oddSubType: "normal",
// //                                 oddCategory: "Yes",
// //                                 status: data?.status,
// //                               };
// //                               setBetData(newBetData);
// //                               setActiveMarketId(mid);
// //                             }
// //                           }}
// //                         >
// //                           <span id={`fancyback${data?.sid}`}>{data?.b1}</span>
// //                           <br />
// //                           {/* <p className="hidden-lg hidden-md hidden-sm session_rate">{data?.bs1}</p> */}
// //                         </td>
// //                         <td colSpan="1" id="session_bet_row" className="hideinmob bet-place-tbl-td bet-val-cent font-sans-serif">
// //                           <span style={{fontSize: "14px", fontWeight: "400"}}>{data?.bs1}</span>
// //                         </td>
// //                         <td colSpan="1" className="bet-place-tbl-td bet-val-cent font-sans-serif  flex justify-content-center">
// //                           <img 
// //                             src="https://bsf666.co/assets/images/ladder.webp" 
// //                             width="50px" 
// //                             className="ladder_img cursor-pointer"
// //                             onClick={(e) => {
// //                               e.preventDefault();
// //                               setShowRunList(!showRunList);
// //                               setBetName(data?.rname);
// //                               filterAllRuns(
// //                                 myCurrentBets?.currentBets?.filter(
// //                                   (doc) =>
// //                                     doc.currentBet.oddType == "fancy" &&
// //                                     doc.currentBet.sid == data?.sid
// //                                 )
// //                               );
// //                             }}
// //                           />
// //                         </td>
// //                       </tr>
// //                       {/* {data.remark != "" && data.remark != null && data.remark != undefined && (
// //                         <tr>
// //                           <td colSpan="12" className="p-0 text-red-600 text-sm font-bold">
// //                             <marquee>{data?.remark}</marquee>
// //                           </td>
// //                         </tr>
// //                       )} */}
// //                     </React.Fragment>
// //                   ))}
// //                 </tbody>
// //               </table>
// //             </div>
// //           {/* Mobile View - Perfect Structure */}
// //             <div className="block md:hidden">
// //               {normalData?.length > 0 && (
// //                 <table className="w-full table table-bordered session-bets-table">
// //                   <tbody>
// //                     {/* Mobile Session Title Row */}
// //                     <tr className="sessions-title">
// //                       <th colSpan="10" className="bet-place-tbl-th market_type_row market-name-row-color font-sans-serif ls-2">
// //                         <div style={{display: "flex", justifyContent: "space-between", alignItems: "center"}}>
// //                           <div style={{fontSize: "12px", display: "flex", alignItems: "center"}}>{marketName}</div>
// //                           <div style={{marginLeft: "20px", display: "flex", alignItems: "center", paddingTop: "3px"}}>
// //                             <span className="pull-right font-sans-serif" style={{marginLeft: "20px"}}>
// //                               <p className="highlight-red session_count_right">0</p>
// //                             </span>
// //                             <div className="d-flex">
// //                               <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 1024 1024" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg" style={{marginLeft: "10px"}}>
// //                                 <path d="M884 256h-75c-5.1 0-9.9 2.5-12.9 6.6L512 654.2 227.9 262.6c-3-4.1-7.8-6.6-12.9-6.6h-75c-6.5 0-10.3 7.4-6.5 12.7l352.6 486.1c12.8 17.6 39 17.6 51.7 0l352.6-486.1c3.9-5.3.1-12.7-6.4-12.7z"></path>
// //                               </svg>
// //                             </div>
// //                           </div>
// //                         </div>
// //                       </th>
// //                     </tr>

// //                     {/* Mobile Header Row */}
// //                     <tr colSpan="10" className="sessions-header font-sans-serif">
// //                       <th colSpan="5" className="bet-place-tbl-th run-pos-rate-amt-run-mod-color font-sans-serif">
// //                         <div className="d-flex limitcolor">Min : 100 | Max : 1L</div>
// //                       </th>
// //                       <th colSpan="2" className="bet-odds-type bet-place-tbl-th not-box-color font-sans-serif">
// //                         {whiteListData?.whiteListData?.sportsSettings?.oddsName?.normal?.[0] ?? "No"}
// //                       </th>
// //                       <th colSpan="2" className="bet-odds-type bet-place-tbl-th yes-box-color font-sans-serif">
// //                         {whiteListData?.whiteListData?.sportsSettings?.oddsName?.normal?.[1] ?? "Yes"}
// //                       </th>
// //                       <th colSpan="1" className="bet-place-tbl-th run-pos-rate-amt-run-mod-color font-sans-serif"></th>
// //                     </tr>

// //                     {/* Mobile Data Rows */}
// //                     {normalData?.map((data, index) => (
// //                       <React.Fragment key={index}>
// //                         <tr id={`fancyOn${data?.sid}`}>
// //                           <td colSpan="5" className="bet-place-tbl-td font-sans-serif overflowtext" style={{whiteSpace: "inherit", textAlign: "left"}}>
// //                             <span className="matchnamespanmob">{data?.rname ?? "-"}</span>
// //                           </td>
// //                           <td colSpan="2" className={`fw-80 font-sans-serif open-keyboard-session not-value-box-color SessionTable bet-place-tbl-td first-runner-bet-odds-yes-value cursor-pointer ${["CLOSED", "SUSPENDED", "Starting Soon.", "Ball Running"].includes(data?.status) ? "close-status" : ""} not-box-color`}
// //                             onClick={(e) => {
// //                               e.preventDefault();
// //                               if (Number(data?.l1) > 0 && !["CLOSED", "SUSPENDED", "Starting Soon.", "Ball Running"].includes(data?.status)) {
// //                                 setPlaceBet(true);
// //                                 const newBetData = {
// //                                   betName: data?.rname,
// //                                   boxColor: "bg-[#FAA9BA]",
// //                                   matchOddVariant: "l1",
// //                                   matchOdd: data?.l1,
// //                                   betRate: data?.ls1,
// //                                   stake: 0,
// //                                   sid: data?.sid,
// //                                   oddType: "fancy",
// //                                   oddSubType: "normal",
// //                                   oddCategory: "No",
// //                                   status: data?.status,
// //                                 };
// //                                 setBetData(newBetData);
// //                                 setActiveMarketId(mid);
// //                               }
// //                             }}
// //                           >
// //                             <span id={`fancylay${data?.sid}`}>{data?.l1}</span>
// //                             <br />
// //                             <p className="hidden-lg hidden-md hidden-sm session_rate">{data?.ls1}</p>
// //                           </td>
// //                           <td colSpan="2" className={`fw-80 font-sans-serif open-keyboard-session yes-value-box-color SessionTable bet-place-tbl-td first-runner-bet-odds-no-value cursor-pointer ${["CLOSED", "SUSPENDED", "Starting Soon.", "Ball Running"].includes(data?.status) ? "close-status" : ""} yes-box-color`}
// //                             onClick={(e) => {
// //                               e.preventDefault();
// //                               if (Number(data?.b1) > 0 && !["CLOSED", "SUSPENDED", "Starting Soon.", "Ball Running"].includes(data?.status)) {
// //                                 setPlaceBet(true);
// //                                 const newBetData = {
// //                                   betName: data?.rname,
// //                                   boxColor: "bg-[#72BBEF]",
// //                                   matchOddVariant: "b1",
// //                                   matchOdd: data?.b1,
// //                                   betRate: data?.bs1,
// //                                   stake: 0,
// //                                   sid: data?.sid,
// //                                   oddType: "fancy",
// //                                   oddSubType: "normal",
// //                                   oddCategory: "Yes",
// //                                   status: data?.status,
// //                                 };
// //                                 setBetData(newBetData);
// //                                 setActiveMarketId(mid);
// //                               }
// //                             }}
// //                           >
// //                             <span id={`fancyback${data?.sid}`}>{data?.b1}</span>
// //                             <br />
// //                             <p className="hidden-lg hidden-md hidden-sm session_rate">{data?.bs1}</p>
// //                           </td>
// //                           <td colSpan="1" className="bet-place-tbl-td bet-val-cent font-sans-serif">
// //                             <img 
// //                               src="https://bsf666.co/assets/images/ladder.webp" 
// //                               width="50px" 
// //                               className="ladder_img cursor-pointer"
// //                               onClick={(e) => {
// //                                 e.preventDefault();
// //                                 setShowRunList(!showRunList);
// //                                 setBetName(data?.rname);
// //                                 filterAllRuns(
// //                                   myCurrentBets?.currentBets?.filter(
// //                                     (doc) =>
// //                                       doc.currentBet.oddType == "fancy" &&
// //                                       doc.currentBet.sid == data?.sid
// //                                   )
// //                                 );
// //                               }}
// //                             />
// //                           </td>
// //                         </tr>
// //                         {/* {data.remark != "" && data.remark != null && data.remark != undefined && (
// //                           <tr>
// //                             <td colSpan="10" className="p-0 text-red-600 text-sm font-bold">
// //                               <marquee>{data?.remark}</marquee>
// //                             </td>
// //                           </tr>
// //                         )} */}
// //                       </React.Fragment>
// //                     ))}
// //                   </tbody>
// //                 </table>
// //               )}
// //             </div>
// //           </div>
// //         </>
// //       )}
      
// //       {showRunList && (
// //         <div className="w-full bg-black bg-opacity-60 md:bg-opacity-80 fixed top-0 left-0 z-50 min-h-full">
// //           <div className="w-full m-auto md:mx-auto">
// //             <ShowRunListPopup
// //               showRunList={showRunList}
// //               setShowRunList={setShowRunList}
// //               betName={betName}
// //               allRuns={allRuns}
// //             />
// //           </div>
// //         </div>
// //       )}
// //     </div>
// //   );
// // };

// // export default MatchNormal;



