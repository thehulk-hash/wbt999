import React from "react";

const MyBetPopup = ({ showHeadingTab = true, headingName, myCurrentBets }) => {
  // Helper function: Profit/Loss Badge Class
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

  // Get Badge Class Name
  const getResultBadgeClass = (value) =>
    value >= 0 ? "border-green-600 bg-green-600" : "border-red-600 bg-red-600";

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

  return (
    <>
      {showHeadingTab && (
        <div className="min-w-full  bg-secondaryBackground py-1 px-4 font-semibold mt-3 text-white flex justify-between">
          {headingName}
          <i className="m-auto mr-2 fa-solid fa-circle-info cursor-pointer"></i>
        </div>
      )}

      {headingName == "Completed Bet" ? (
        <div className="mb-0.5 text-end px-2 py-1 text-sm font-semibold text-black">
          P/L {"  "}
          <span
            className={`${
              completedBetsProfitLoss < 0 ? "text-red-500" : "text-green-600"
            } font-bold px-1`}
          >
            {completedBetsProfitLoss}
          </span>
        </div>
      ) : null}

      <div className="min-w-full overflow-x-scroll no-scrollbar">
        <table className="min-w-full divide-y divide-gray-200 bg-gradient-to-r select-none from-primaryBackground from-10% to-primaryBackground90">
          <thead>
            <tr>
              <th className="px-2 py-1 text-left text-sm font-semibold text-white">
                Runner
              </th>
              {myCurrentBets?.betsHistory ? (
                <th className="px-2 py-1 text-center text-sm font-semibold text-white">
                  P&L
                </th>
              ) : null}
              <th className="px-2 py-1 text-center text-sm font-semibold text-white">
                Odds
              </th>
              <th className="px-2 py-1 text-center text-sm font-semibold text-white">
                Result
              </th>
              <th className="px-2 py-1 text-center text-sm font-semibold text-white">
                Position
              </th>
              <th className="px-2 py-1 text-center text-sm font-semibold text-white">
                Amount
              </th>
            </tr>
          </thead>

          <tbody className="bg-white divide-y divide-gray-200">
            {rows && rows?.length > 0 ? (
              rows?.map((doc, index) => {
                const bet = doc?.currentBet || {};
                const betResult = doc?.betResult || "Pending";
                const value = getProfitLossValue(bet);
                const resultLabel = getResultLabel(value);
                const resultClass = getResultBadgeClass(value);

                return (
                  <tr key={index} className={bet.boxColor || "bg-gray-600"}>
                    <td className={`pl-2 py-1 text-black text-sm`}>
                      {bet.betName}
                      {bet.betRate && ` / ${bet.betRate}`}
                    </td>

                    {myCurrentBets?.betsHistory ? (
                      <td className="px-2 py-1 text-center text-black text-sm">
                        <b className={getProfitLossClass(value)}>{value}</b>
                        <br />
                        <span
                          className={`${resultClass} px-2 font-bold text-white`}
                        >
                          {resultLabel}
                        </span>
                      </td>
                    ) : null}

                    <td className="px-2 py-1 text-center text-black text-sm">
                      {bet.matchOdd}
                    </td>
                    <td className="px-2 py-1 text-center text-black text-sm">
                      {betResult}
                    </td>
                    <td className="px-2 py-1 text-center text-black text-sm">
                      {bet.oddCategory == "Back"
                        ? "Lagai"
                        : bet.oddCategory == "Lay"
                        ? "Khai"
                        : bet.oddCategory}
                    </td>
                    <td className="px-2 py-1 text-center text-black text-sm">
                      {bet.stake}
                    </td>
                  </tr>
                );
              })
            ) : (
              <td colSpan={6} className="text-center py-4 bg-gray-100">
                <div className="w-full h-full flex justify-center items-center my-4">
                  No Bets Available
                </div>
              </td>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default MyBetPopup;
