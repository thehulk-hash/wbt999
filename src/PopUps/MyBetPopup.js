import React from "react";

const MyBetPopup = ({ showHeadingTab = true, headingName, myCurrentBets,bets, }) => {
  // Helper function: Profit/Loss Badge Class
    // console.log("myCurrentBets:", myCurrentBets);
  const getProfitLossClass = (value) =>
    value >= 0 ? "text-green-800" : "text-red-800";
  
  // Get Profit Loss Values
  const getProfitLossValue = (bet) => {
    if (bet?.profit !== "" && bet?.profit !== undefined) return bet.profit;
    if (bet?.loss !== undefined) return -bet.loss;
    if (bet?.credit !== undefined) return bet.credit;
    if (bet?.debit !== undefined) return -bet.debit;
    return null;
  };

  // Get Result Label
  const getResultLabel = (value) => {
    if (value > 0) return "Won";
    if (value < 0) return "Lost";
    return "Tie";
  };

  // Table Rows
  const rows = myCurrentBets?.currentBets || myCurrentBets?.betsHistory || [];

  // Completed Bets Profit/Loss
  const completedBetsProfitLoss = myCurrentBets?.betsHistory?.reduce(
    (acc, doc) =>
      acc +
      (doc?.currentBet?.loss != ""
        ? -Number(doc?.currentBet?.loss)
        : Number(doc.currentBet.profit)),
    0
  );

  // Filter bets by type
  const matchBets = rows.filter(bet => 
    bet?.currentBet?.oddType === "match_odds" || bet?.currentBet?.oddType === "bookmaker"
  );
  
  const sessionBets = rows.filter(bet => 
    bet?.currentBet?.oddType === "fancy"
  );

  // Check if it's completed bets (has P&L column)
  const isCompletedBets = headingName === "Completed Bet";

  // Common Table Component
  const BetTable = ({ bets, tableTitle, showPL = false, showRuns = false }) => (

    //  console.log('bet rates',bets),
    <div className="container p-0 scroll-form custom-markets-divs sessionBetTable" style={{marginBottom: '15px'}}>
      <table className="table table-bordered bg-[pink]">
        <thead>
          <tr className="border-hidden" style={{borderStyle:'hidden'}}>
           <th colSpan={showPL ? (showRuns ? "7" : "6") : (showRuns ? "5" : "4")} className="bet-place-tbl-th market_type_row market-name-row-color border-hidden">
            {/* <th colSpan={showPL ? "6" : "5"} className="bet-place-tbl-th market_type_row market-name-row-color"> */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div className="" style={{ fontSize: '12px', display: 'flex', alignItems: 'center' }}>
                  {tableTitle} 
                </div>
                <div className="d-flex">
                  <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 1024 1024" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg" style={{ marginLeft: '10px' }}>
                    <path d="M884 256h-75c-5.1 0-9.9 2.5-12.9 6.6L512 654.2 227.9 262.6c-3-4.1-7.8-6.6-12.9-6.6h-75c-6.5 0-10.3 7.4-6.5 12.7l352.6 486.1c12.8 17.6 39 17.6 51.7 0l352.6-486.1c3.9-5.3.1-12.7-6.4-12.7z"></path>
                  </svg>
                </div>
              </div>
            </th>
          </tr>
          <tr>
            <th className="bet-place-tbl-th mob-col-width-ch run-pos-rate-amt-run-mod-color text-dark">RUNNER</th>
            {showRuns && (
              <th className="bet-place-tbl-th mob-col-width-ch run-pos-rate-amt-run-mod-color text-dark">RUNS</th>
            )}
            {/* <th className="bet-place-tbl-th mob-col-width-ch run-pos-rate-amt-run-mod-color">RUNS</th> */}
            {showPL && (
              <>
                <th className="bet-place-tbl-th run-pos-rate-amt-run-mod-color text-dark">P&L</th>
                <th className="bet-place-tbl-th run-pos-rate-amt-run-mod-color text-dark">RESULT</th>
              </>
            )}
            <th className="bet-place-tbl-th run-pos-rate-amt-run-mod-color text-dark">RATE</th>
            <th className="bet-place-tbl-th run-pos-rate-amt-run-mod-color text-dark">AMOUNT</th>
            <th className="bet-place-tbl-th run-pos-rate-amt-run-mod-color text-dark">MODE</th>
          </tr>
        </thead>
        <tbody>
          {bets && bets.length > 0 ? (
            bets.map((doc, index) => {
              const bet = doc?.currentBet || {};
              const betResult = doc?.betResult || "Pending";
              const value = getProfitLossValue(bet);
              const resultLabel = getResultLabel(value);
              // console.log("Bet data:", bet); 
              // console.log("BoxColor:", bet.boxColor); 
              return (
                <tr key={index}
                //  className={`bet.boxColor || ''`}
              className="bg-[pink]"
            //  className={bet.boxColor ? bet.boxColor.replace('bg-', '') : ''}
                 >
                  <td className="bet-place-tbl-td mob-col-width-ch text-dark">
                    {bet.betName}
                    {bet.betRate && ` / ${bet.betRate}`}
                  </td>
                  {showRuns && (
                    <td className="bet-place-tbl-td mob-col-width-ch text-dark">
                    {bet.matchOdd}                   
                  </td>
                  )}
                  
                  {showPL && (
                    <>
                      <td className="bet-place-tbl-td text-dark">
                        <span className={getProfitLossClass(value)}>
                          <b>{value}</b>
                        </span>
                      </td>
                      <td className="bet-place-tbl-td text-dark">
                        {resultLabel}
                      </td>
                    </>
                  )}
                  
                  <td className="bet-place-tbl-td text-dark"> 
                    {bet.matchOdd || 0}
                  </td>
                  
                  <td className="bet-place-tbl-td text-dark">
                    {bet.stake}
                  </td>
                  
                  <td className="bet-place-tbl-td ">
                    {bet.oddCategory === "Back" ? (
                      <span className="lagai-box-color">Lagai</span>
                    ) : bet.oddCategory === "Lay" ? (
                      <span className="khai-box-color">Khai</span>
                    ) : bet.oddCategory === "Yes" ? (
                      <span className="yes-box-color">Yes</span>
                    ) : bet.oddCategory === "No" ? (
                      <span className="not-box-color ">No</span>
                    ) : (
                      bet.oddCategory
                    )}
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              {/* <td colSpan={showPL ? "6" : "4"} className="bet-place-tbl-td text-center"> */}
                <td colSpan={showPL ? (showRuns ? "7" : "6") : (showRuns ? "5" : "4")} className="bet-place-tbl-td text-center">
                No bet found!
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );

  return (
    <div className="m-0 p-0 w-full">
      {/* MATCH BETS Table */}
      {bets && bets.length > 0 ? (
      <BetTable 
        bets={matchBets} 
        tableTitle="BOOKMAKER" 
        showPL={isCompletedBets}
        showRuns={false}
      />
):(
null
)}

      {/* SESSION BETS Table */}
       {bets && bets.length > 0 ? (
      <BetTable 
        bets={sessionBets} 
        tableTitle="SESSION BETS" 
        showPL={isCompletedBets}
        showRuns={true}
      />):(
        null
      )}

      {/* Completed Bets Profit/Loss Display */}
      {isCompletedBets && completedBetsProfitLoss !== undefined && (
        <div className="mt-2 p-2 bg-gray-100 rounded text-end">
          <span className="text-sm font-semibold text-black">
            Total P/L:{" "}
            <span className={completedBetsProfitLoss < 0 ? "text-red-500 font-bold" : "text-green-600 font-bold"}>
              {completedBetsProfitLoss}
            </span>
          </span>
        </div>
      )}
    </div>
  );
};

export default MyBetPopup;

