
import React, { useState, useEffect } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { useCookies } from "react-cookie";
import { useQuery } from "react-query";

const LedgerDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [cookies] = useCookies(["user"]);
  
  const [data, setData] = useState({
    tossBets: [],
    matchWinnerBets: [], 
    fancyBets: [], 
    summary: {
      tossPnl: 0,
      matchPnl: 0,
      fancyPnl: 0,
      matchPlusMinus: 0,
      commission: 0,
      amountAfterCommission: 0,
      mobileCharges: 0,
      netPnl: 0
    },
    matchInfo: {}
  });

  // Location state se data process karna
  useEffect(() => {
    if (location.state) {
      const { ledgerData, betsData } = location.state;      
      processSimpleData(ledgerData, betsData);
    }
  }, [location.state]);

  const processSimpleData = (ledgerData, betsData) => {
    if (!ledgerData && !betsData) return;

    const bets = betsData || ledgerData?.bets || [];

    let tossBets = []; // Sirf toss
    let matchWinnerBets = []; // Baaki sab match odds
    let fancyBets = []; // Sirf fancy

    // Simple categorization - aapke data ke hisaab se
    bets.forEach((betObj) => {
      const bet = betObj.currentBet || betObj;
      if (!bet) return;

      // Simple bet type determination - UPDATED FILTER LOGIC
      const betType = getSimpleBetType(bet);
      
      const processedBet = {
        date: formatDate(betObj.betPlacedAt || betObj.createdAt),
        rate: bet.betRate || bet.odds || '-',
        amount: bet.stake || ledgerData?.stake || '-',
        mode: getSimpleBetMode(bet),
        team: getTeamName(bet), // Updated function
        result: getSimpleBetResult(bet, ledgerData?.profitOrLoss),
        pnl: getSimplePnl(bet),
        runs: betObj.betResult || '-',
        fancy: bet.betName || ledgerData?.eventName || 'Bet'
      };

      // Categorize bets
      if (betType === 'TOSS') {
        tossBets.push(processedBet);
      } else if (betType === 'FANCY') {
        fancyBets.push(processedBet);
      } else {
        matchWinnerBets.push(processedBet); // Baaki sab match winner me
      }
    });

    // Simple summary calculation
    const summary = calculateSimpleSummary(tossBets, matchWinnerBets, fancyBets, ledgerData);

    setData({
      tossBets,
      matchWinnerBets,
      fancyBets,
      summary,
      matchInfo: {
        eventName: ledgerData?.eventName || 'Match',
        eventId: ledgerData?.eventId || id,
        narration: ledgerData?.narration,
        profitOrLoss: ledgerData?.profitOrLoss || 0,
        stake: ledgerData?.stake || 0
      }
    });
  };

  // UPDATED FILTER LOGIC - API response ke according
  const getSimpleBetType = (bet) => {
    const betName = (bet.betName || '').toLowerCase();    
    const oddType = (bet.oddType || '').toLowerCase();

    // Pehle toss check karo
    if (betName.includes('toss') || betName.includes('टॉस')) {
      return 'TOSS';
    }
    
    // Phir fancy check karo - oddType 'fancy' hai to fancy
    if (oddType === 'fancy') {
      return 'FANCY';
    }
    
    // Baaki sab match winner market
    return 'MATCH';
  };

  const getSimpleBetMode = (bet) => {
    if (bet.oddCategory === 'Yes' || bet.oddCategory === 'No') return bet.oddCategory;
    return 'LGAI';
  };

  // SIMPLE TEAM NAME FUNCTION - bet name se first word le raha hai
  const getTeamName = (bet) => {
    const betName = bet.betName || '';
    const words = betName.split(' ');
    return words[0] || 'Team';
  };

  const getSimpleBetResult = (bet, overallPnl) => {
    if (bet.profit && parseFloat(bet.profit) > 0) return 'WON';
    if (bet.loss && parseFloat(bet.loss) > 0) return 'LOST';
    
    if (overallPnl > 0) return 'WON';
    if (overallPnl < 0) return 'LOST';
    
    return 'ACTIVE';
  };

  const getSimplePnl = (bet) => {
    if (bet.profit && parseFloat(bet.profit) > 0) {
      return `+${parseFloat(bet.profit).toFixed(2)}`;
    }
    if (bet.loss && parseFloat(bet.loss) > 0) {
      return `-${parseFloat(bet.loss).toFixed(2)}`;
    }
    return "0.00";
  };

  const calculateSimpleSummary = (tossBets, matchBets, fancyBets, ledgerData) => {
    const tossPnl = tossBets.reduce((sum, bet) => {
      const pnlValue = parseFloat(bet.pnl.replace('+', '').replace('-', '')) || 0;
      return bet.pnl.startsWith('+') ? sum + pnlValue : sum - pnlValue;
    }, 0);
    
    const matchPnl = matchBets.reduce((sum, bet) => {
      const pnlValue = parseFloat(bet.pnl.replace('+', '').replace('-', '')) || 0;
      return bet.pnl.startsWith('+') ? sum + pnlValue : sum - pnlValue;
    }, 0);
    
    const fancyPnl = fancyBets.reduce((sum, bet) => {
      const pnlValue = parseFloat(bet.pnl.replace('+', '').replace('-', '')) || 0;
      return bet.pnl.startsWith('+') ? sum + pnlValue : sum - pnlValue;
    }, 0);
    
    const matchPlusMinus = tossPnl + matchPnl + fancyPnl;
    const commission = ledgerData?.commission || 0;
    const amountAfterCommission = matchPlusMinus - commission;
    const mobileCharges = ledgerData?.mobileCharges || 0;
    const netPnl = amountAfterCommission - mobileCharges;

    return {
      tossPnl,
      matchPnl,
      fancyPnl,
      matchPlusMinus,
      commission,
      amountAfterCommission,
      mobileCharges,
      netPnl
    };
  };

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    try {
      const date = new Date(dateString);
      return date.toLocaleString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (e) {
      return '-';
    }
  };

  const getPnlColor = (pnl) => {
    if (!pnl) return "";
    if (pnl.startsWith('+')) return "gx-text-blue font-weight-bold";
    if (pnl.startsWith('-')) return "text-danger font-weight-bold";
    return "";
  };

  const getResultColor = (result) => {
    switch(result) {
      case "WON": return "text-success";
      case "LOST": return "text-danger";
      case "ACTIVE": return "text-warning";
      default: return "";
    }
  };

  const renderPnlValue = (pnl) => {
    if (!pnl) return "";
    return pnl;
  };

  const getWinLoseText = (amount) => {
    if (amount > 0) return "Won";
    if (amount < 0) return "Lost";
    return "No Change";
  };

  const getAmountColor = (amount) => {
    if (amount > 0) return "green";
    if (amount < 0) return "red";
    return "black";
  };

  return (
    <div className="container">
      {data.tossBets && (
        <div className="row content-top-padding">
          <table className="table table-bordered mb-0" style={{ margin: "0" }}>
            <thead>
              <tr>
                <th className="bet-place-tbl-th bg-[var(--primary)!important] text-white">
                  Match Toss Bets
                </th>
              </tr>
            </thead>
          </table>

          {data.tossBets.length > 0 && (
            <>
              <div className="table-responsive mb-0" style={{ border: "none", margin: "0" }}>
                <table className="table table-bordered header-top-spacing  mb-0"
                style={{tableLayout:'auto',whiteSpace:'nowrap'}}>
                  <thead>
                    <tr>
                      <th className="bet-place-tbl-th bg-[var(--primary)!important] text-white">Date</th>
                      <th className="bet-place-tbl-th bg-[var(--primary)!important] text-white">Rate</th>
                      <th className="bet-place-tbl-th bg-[var(--primary)!important] text-white">Amt.</th>
                      <th className="bet-place-tbl-th bg-[var(--primary)!important] text-white">Mode</th>
                      <th className="bet-place-tbl-th bg-[var(--primary)!important] text-white">Team</th>
                      <th className="bet-place-tbl-th bg-[var(--primary)!important] text-white">Result</th>
                      <th className="bet-place-tbl-th bg-[var(--primary)!important] text-white">P&L</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.tossBets.map((bet, index) => (
                      <tr key={index}>
                        <td className="bet-place-tbl-td">{bet.date}</td>
                        <td className="bet-place-tbl-td">{bet.rate}</td>
                        <td className="bet-place-tbl-td">{bet.amount}</td>
                        <td className="bet-place-tbl-td">{bet.mode}</td>
                        <td className="bet-place-tbl-td">{bet.team}</td>
                        <td className={`bet-place-tbl-td ${getResultColor(bet.result)}`}>
                          {bet.result}
                        </td>
                        <td className="bet-place-tbl-td">
                          <span className={`float-right ${getPnlColor(bet.pnl)}`}>
                            {renderPnlValue(bet.pnl)}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>           
            </>
          )}
          <div className="row bet-place-tbl-td mb-0" style={{
                color: getAmountColor(data.summary.tossPnl),
                marginBottom: "0px",
                border: "5px solid #E9E9E9",
                boxShadow: "0 0 3px #0000001f, 0 1px 2px #0000003d",
              }}>
                <span>
                  You <span>{getWinLoseText(data.summary.tossPnl)}</span>{" "}
                  {Math.abs(data.summary.tossPnl).toFixed(2)}/- Coins.
                </span>
              </div>
        </div>
      )}
      {data.matchWinnerBets && (
        <div className="row content-top-padding">
          <table className="table table-bordered" style={{ margin: "0 !important", marginBottom: '0px',tableLayout:'auto' }}>
            <thead>
              <tr>
                <th className="bet-place-tbl-th bg-[var(--primary)!important] text-white">Match Winner Market Bets</th>
              </tr>
            </thead>
          </table>
          
          {data.matchWinnerBets.length > 0 && (
            <>
              <div className="table-responsive mb-0" style={{ border: "none", margin: "0", marginBottom: '0px !important' }}>
                <table className="table table-bordered header-top-spacing mb-0"
                 style={{ marginBottom: "0px !important",tableLayout:'auto',whiteSpace:'nowrap' }}>
                  <thead>
                    <tr>
                      <th className="bet-place-tbl-th bg-[var(--primary)!important] text-white">Date</th>
                      <th className="bet-place-tbl-th bg-[var(--primary)!important] text-white">Rate</th>
                      <th className="bet-place-tbl-th bg-[var(--primary)!important] text-white">Amt.</th>
                      <th className="bet-place-tbl-th bg-[var(--primary)!important] text-white">Mode</th>
                      <th className="bet-place-tbl-th bg-[var(--primary)!important] text-white">Team</th>
                      <th className="bet-place-tbl-th bg-[var(--primary)!important] text-white">Result</th>
                      <th className="bet-place-tbl-th bg-[var(--primary)!important] text-white">P&amp;L</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.matchWinnerBets.map((bet, index) => (
                      <tr key={index}>
                        <td className="bet-place-tbl-td">{bet.date}</td>
                        <td className="bet-place-tbl-td">{bet.rate}</td>
                        <td className="bet-place-tbl-td">{bet.amount}</td>
                        <td className="bet-place-tbl-td">{bet.mode}</td>
                        <td className="bet-place-tbl-td">{bet.team}</td>
                        <td className={`bet-place-tbl-td ${getResultColor(bet.result)}`}>
                          {bet.result}
                        </td>
                        <td className="bet-place-tbl-td">
                          <span className={`float-right ${getPnlColor(bet.pnl)}`}>
                            {renderPnlValue(bet.pnl)}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
          <div className="row bet-place-tbl-td" 
            style={{ 
              color: getAmountColor(data.summary.matchPnl),
              boxShadow: '0 0 3px #0000001f, 0 1px 2px #0000003d ',
              border: '5px solid #E9E9E9' 
            }}>
            <span>
              You <span>{getWinLoseText(data.summary.matchPnl)}</span> {Math.abs(data.summary.matchPnl).toFixed(2)}/- Coins.
            </span>
          </div>
        </div>
      )}
      {data.fancyBets && (
        <div className="row content-top-padding">
          <table className="table table-bordered"
           style={{ margin: "0 !important", marginBottom: '0px',tableLayout:'auto' }}>
            <thead>
              <tr>
                <th className="bet-place-tbl-th bg-[var(--primary)!important] text-white">Fancy Bets</th>
              </tr>
            </thead>
          </table>
          
          {data.fancyBets.length > 0 && (
            <>
              <div className="table-responsive mb-0" style={{ border: "none", margin: "0", marginBottom: '0px' }}>
                <table className="table table-bordered header-top-spacing" style={{ marginBottom: '0px',tableLayout:'auto',whiteSpace:'nowrap' }}>
                  <thead>
                    <tr>
                      <th className="bet-place-tbl-th bg-[var(--primary)!important] text-white">Date</th>
                      <th className="bet-place-tbl-th bg-[var(--primary)!important] text-white">Fancy</th>
                      <th className="bet-place-tbl-th bg-[var(--primary)!important] text-white">Runs</th>
                      <th className="bet-place-tbl-th bg-[var(--primary)!important] text-white">Rate</th>
                      <th className="bet-place-tbl-th bg-[var(--primary)!important] text-white">Amt.</th>
                      <th className="bet-place-tbl-th bg-[var(--primary)!important] text-white">Mode</th>
                      <th className="bet-place-tbl-th bg-[var(--primary)!important] text-white">Result</th>
                      <th className="bet-place-tbl-th bg-[var(--primary)!important] text-white">P&amp;L</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.fancyBets.map((bet, index) => (
                      <tr key={index}>
                        <td className="bet-place-tbl-td">{bet.date}</td>
                        <td className="bet-place-tbl-td">{bet.fancy}</td>
                        <td className="bet-place-tbl-td">{bet.runs}</td>
                        <td className="bet-place-tbl-td">{bet.rate}</td>
                        <td className="bet-place-tbl-td">{bet.amount}</td>
                        <td className="bet-place-tbl-td">{bet.mode}</td>
                        <td className={`bet-place-tbl-td ${getResultColor(bet.result)}`}>
                          {bet.result}
                        </td>
                        <td className="bet-place-tbl-td">
                          <span className={`float-right ${getPnlColor(bet.pnl)}`}>
                            {renderPnlValue(bet.pnl)}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
          <div className="bet-place-tbl-td" style={{ 
                color: getAmountColor(data.summary.fancyPnl),
                boxShadow: '0 0 3px #0000001f, 0 1px 2px #0000003d',
                border: '5px solid #E9E9E9'
              }}>
                <span>
                  You <span>{getWinLoseText(data.summary.fancyPnl)}</span> {Math.abs(data.summary.fancyPnl).toFixed(2)}/- Coins.
                </span>
              </div>
        </div>
      )}

      <div className="bet-place-tbl-th" style={{ margin: "0px", border: '5px solid #E9E9E9', boxShadow: '0 0 3px #0000001f, 0 1px 2px #0000003d' }}>
        Match Plus Minus
      </div>
      <div className="bet-place-tbl-td" style={{ margin: "0% 0% 4%", border: '5px solid #E9E9E9', boxShadow: '0 0 3px #0000001f, 0 1px 2px #0000003d', color: getAmountColor(data.summary.matchPlusMinus) }}>
        <span>
          You <span>{getWinLoseText(data.summary.matchPlusMinus)}</span> {Math.abs(data.summary.matchPlusMinus).toFixed(2)}/- Coins.
        </span>
      </div>

      <div className="bet-place-tbl-th" style={{ margin: "0px", border: '5px solid #E9E9E9', boxShadow: '0 0 3px #0000001f, 0 1px 2px #0000003d' }}>
        My Commission
      </div>
      <div className="bet-place-tbl-td" style={{ color: getAmountColor(data.summary.commission), margin: "0% 0% 4%", border: '5px solid #E9E9E9', boxShadow: '0 0 3px #0000001f, 0 1px 2px #0000003d' }}>
        You {getWinLoseText(data.summary.commission)} {Math.abs(data.summary.commission).toFixed(2)}/- Coins
      </div>

      <div className="bet-place-tbl-th" style={{ margin: "0px", border: '5px solid #E9E9E9', boxShadow: '0 0 3px #0000001f, 0 1px 2px #0000003d' }}>
        Amount After Comm. &amp; Share
      </div>
      <div className="bet-place-tbl-td" style={{ margin: "0% 0% 4%", border: '5px solid #E9E9E9', boxShadow: '0 0 3px #0000001f, 0 1px 2px #0000003d', color: getAmountColor(data.summary.amountAfterCommission) }}>
        <span>
          You <span>{getWinLoseText(data.summary.amountAfterCommission)}</span> {Math.abs(data.summary.amountAfterCommission).toFixed(2)}/- Coins.
        </span>
      </div>

      <div className="bet-place-tbl-th" style={{ margin: "0px", border: '5px solid #E9E9E9', boxShadow: '0 0 3px #0000001f, 0 1px 2px #0000003d' }}>
        Mob. App. Charges
      </div>
      <div className="bet-place-tbl-td" style={{ color: getAmountColor(data.summary.mobileCharges), margin: "0% 0% 4% 0%", border: '5px solid #E9E9E9', boxShadow: '0 0 3px #0000001f, 0 1px 2px #0000003d' }}>
        You {getWinLoseText(data.summary.mobileCharges)} {Math.abs(data.summary.mobileCharges).toFixed(2)}/- Coins
      </div>

      <div className="bet-place-tbl-th" style={{ margin: "0px", border: '5px solid #E9E9E9', boxShadow: '0 0 3px #0000001f, 0 1px 2px #0000003d' }}>
        Net Plus Minus
      </div>
      <div className="bet-place-tbl-td" style={{ margin: "0% 0% 4%", border: '5px solid #E9E9E9', boxShadow: '0 0 3px #0000001f, 0 1px 2px #0000003d', color: getAmountColor(data.summary.netPnl) }}>
        <span>
          You <span>{getWinLoseText(data.summary.netPnl)}</span> {Math.abs(data.summary.netPnl).toFixed(2)}/- Coins.
        </span>
      </div>

      {/* Back Button */}
      <div 
        className="bet-place-tbl-th" 
        style={{ margin: "0% 0% 8% 0%", cursor: "pointer", color: "#337ab7", border: '5px solid #E9E9E9', boxShadow: '0 0 3px #0000001f, 0 1px 2px #0000003d' }} 
        onClick={() => navigate(-1)}
      >
        Back to List
      </div>
    
    </div>
  );
};

export default LedgerDetails;

// import React, { useState, useEffect } from "react";
// import { useParams, useNavigate, useLocation } from "react-router-dom";
// import { useCookies } from "react-cookie";
// import { useQuery } from "react-query";

// const LedgerDetails = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const location = useLocation();
//   const [cookies] = useCookies(["user"]);
  
//   const [data, setData] = useState({
//     tossBets: [],
//     matchWinnerBets: [],
//     fancyBets: [],
//     summary: {
//       tossPnl: 0,
//       matchPnl: 0,
//       fancyPnl: 0,
//       matchPlusMinus: 0,
//       commission: 0,
//       amountAfterCommission: 0,
//       mobileCharges: 0,
//       netPnl: 0
//     },
//     matchInfo: {}
//   });

//   // Location state se data process karna
//   useEffect(() => {
//     if (location.state) {
//       const { ledgerData, betsData } = location.state;      
//       processSimpleData(ledgerData, betsData);
//     }
//   }, [location.state]);

//   const processSimpleData = (ledgerData, betsData) => {
//     if (!ledgerData && !betsData) return;

//     const bets = betsData || ledgerData?.bets || [];

//     let tossBets = [];
//     let matchWinnerBets = [];
//     let fancyBets = [];

//     // Simple categorization - aapke data ke hisaab se
//     bets.forEach((betObj) => {
//       const bet = betObj.currentBet || betObj;
//       if (!bet) return;

//       // Simple bet type determination
//       const betType = getSimpleBetType(bet);
      
//       const processedBet = {
//         date: formatDate(betObj.betPlacedAt || betObj.createdAt),
//         rate: bet.betRate || bet.odds || '-',
//         amount: bet.stake || ledgerData?.stake || '-',
//         mode: getSimpleBetMode(bet),
//         team: getSimpleTeamName(bet),
//         result: getSimpleBetResult(bet, ledgerData?.profitOrLoss),
//         pnl: getSimplePnl(bet),
//         runs: betObj.betResult || '-',
//         fancy: bet.betName || ledgerData?.eventName || 'Bet'
//       };

//       // Categorize bets
//       if (betType === 'TOSS') {
//         tossBets.push(processedBet);
//       } else if (betType === 'MATCH') {
//         matchWinnerBets.push(processedBet);
//       } else {
//         fancyBets.push(processedBet);
//       }
//     });

//   // Simple summary calculation
//     const summary = calculateSimpleSummary(tossBets, matchWinnerBets, fancyBets, ledgerData);

//     setData({
//       tossBets,
//       matchWinnerBets,
//       fancyBets,
//       summary,
//       matchInfo: {
//         eventName: ledgerData?.eventName || 'Match',
//         eventId: ledgerData?.eventId || id,
//         narration: ledgerData?.narration,
//         profitOrLoss: ledgerData?.profitOrLoss || 0,
//         stake: ledgerData?.stake || 0
//       }
//     });
//   };

//   // Simple bet type determination
//   const getSimpleBetType = (bet) => {
//     const betName = (bet.betName || '').toLowerCase();
    
//     if (betName.includes('toss')) return 'TOSS';
//     if (betName.includes('match') || betName.includes('winner')) return 'MATCH';
    
//     return 'FANCY';
//   };

//   // Simple bet mode
//   const getSimpleBetMode = (bet) => {
//     if (bet.oddCategory === 'Yes' || bet.oddCategory === 'No') return bet.oddCategory;
//     return 'LGAI';
//   };

//   // Simple team name
//   const getSimpleTeamName = (bet) => {
//     const betName = bet.betName || '';
//     // Extract team name from bet name
//     if (betName.includes('HK')) return 'Hong Kong';
//     if (betName.includes('SL')) return 'Sri Lanka';
//     if (betName.includes('VIC')) return 'Victoria';
//     if (betName.includes('TAS')) return 'Tasmania';
//     if (betName.includes('IND')) return 'India';
//     if (betName.includes('AUS')) return 'Australia';
//     if (betName.includes('WAR')) return 'Warwickshire';
//     if (betName.includes('NOTTS')) return 'Nottinghamshire';
    
//     return betName.split(' ')[0] || 'Team';
//   };

//   // Simple bet result
//   const getSimpleBetResult = (bet, overallPnl) => {
//     if (bet.profit && parseFloat(bet.profit) > 0) return 'WON';
//     if (bet.loss && parseFloat(bet.loss) > 0) return 'LOST';
    
//     if (overallPnl > 0) return 'WON';
//     if (overallPnl < 0) return 'LOST';
    
//     return 'ACTIVE';
//   };

//   // Simple PnL calculation
//   const getSimplePnl = (bet) => {
//     if (bet.profit && parseFloat(bet.profit) > 0) {
//       return `+${parseFloat(bet.profit).toFixed(2)}`;
//     }
//     if (bet.loss && parseFloat(bet.loss) > 0) {
//       return `-${parseFloat(bet.loss).toFixed(2)}`;
//     }
//     return "0.00";
//   };

//   // Simple summary calculation
//   const calculateSimpleSummary = (tossBets, matchBets, fancyBets, ledgerData) => {
//     const tossPnl = tossBets.reduce((sum, bet) => {
//       const pnlValue = parseFloat(bet.pnl.replace('+', '').replace('-', '')) || 0;
//       return bet.pnl.startsWith('+') ? sum + pnlValue : sum - pnlValue;
//     }, 0);
    
//     const matchPnl = matchBets.reduce((sum, bet) => {
//       const pnlValue = parseFloat(bet.pnl.replace('+', '').replace('-', '')) || 0;
//       return bet.pnl.startsWith('+') ? sum + pnlValue : sum - pnlValue;
//     }, 0);
    
//     const fancyPnl = fancyBets.reduce((sum, bet) => {
//       const pnlValue = parseFloat(bet.pnl.replace('+', '').replace('-', '')) || 0;
//       return bet.pnl.startsWith('+') ? sum + pnlValue : sum - pnlValue;
//     }, 0);
    
//     const matchPlusMinus = tossPnl + matchPnl + fancyPnl;
//     const commission = ledgerData?.commission || 0;
//     const amountAfterCommission = matchPlusMinus - commission;
//     const mobileCharges = ledgerData?.mobileCharges || 0;
//     const netPnl = amountAfterCommission - mobileCharges;

//     return {
//       tossPnl,
//       matchPnl,
//       fancyPnl,
//       matchPlusMinus,
//       commission,
//       amountAfterCommission,
//       mobileCharges,
//       netPnl
//     };
//   };

//   // Date format karna
//   const formatDate = (dateString) => {
//     if (!dateString) return '-';
//     try {
//       const date = new Date(dateString);
//       return date.toLocaleString('en-US', {
//         year: 'numeric',
//         month: 'short',
//         day: 'numeric',
//         hour: '2-digit',
//         minute: '2-digit'
//       });
//     } catch (e) {
//       return '-';
//     }
//   };

//   // Agar location state me data nahi hai toh API call
//   // const { isLoading } = useQuery(
//   //   ["ledger-details", id],
//   //   async () => {
//   //     if (!location.state) {        
//   //       console.log("API call would happen here for ledger:", id);
//   //     }
//   //   },
//   //   { 
//   //     enabled: !location.state,
//   //     refetchOnWindowFocus: false 
//   //   }
//   // );

//   const getPnlColor = (pnl) => {
//     if (!pnl) return "";
//     if (pnl.startsWith('+')) return "gx-text-blue font-weight-bold";
//     if (pnl.startsWith('-')) return "text-danger font-weight-bold";
//     return "";
//   };

//   const getResultColor = (result) => {
//     switch(result) {
//       case "WON": return "text-success";
//       case "LOST": return "text-danger";
//       case "ACTIVE": return "text-warning";
//       default: return "";
//     }
//   };

//   const renderPnlValue = (pnl) => {
//     if (!pnl) return "";
//     return pnl;
//   };

//   const getWinLoseText = (amount) => {
//     if (amount > 0) return "Won";
//     if (amount < 0) return "Lost";
//     return "No Change";
//   };

//   const getAmountColor = (amount) => {
//     if (amount > 0) return "green";
//     if (amount < 0) return "red";
//     return "black";
//   };

//   // if (isLoading && !location.state) {
//   //   return (
//   //     <div className="container">
//   //       <div className="flex justify-center items-center py-8">
//   //         Loading...
//   //       </div>
//   //     </div>
//   //   );
//   // }

//   return (
//     <div className="container">
//       {/* Match Info Header */}
//       {/* <div className="row content-top-padding">
//         <div className="bet-place-tbl-th bg-[var(--primary)!important] text-white text-center">
//           {data.matchInfo.eventName || 'Match Details'}
//         </div>
//         <div className="bet-place-tbl-td text-center" style={{ border: '5px solid #E9E9E9', boxShadow: '0 0 3px #0000001f, 0 1px 2px #0000003d' }}>
//           <strong>Event:</strong> {data.matchInfo.narration || data.matchInfo.eventName} | 
//           <strong> Profit/Loss:</strong> {data.matchInfo.profitOrLoss >= 0 ? '+' : ''}{data.matchInfo.profitOrLoss} | 
//           <strong> Stake:</strong> {data.matchInfo.stake}
//         </div>
//       </div> */}

//       {/* Match Toss Bets Section */}
//     {data.tossBets && (
//           <div className="row content-top-padding">
//         <table className="table table-bordered mb-0" style={{ margin: "0" }}>
//           <thead>
//             <tr>
//               <th className="bet-place-tbl-th bg-[var(--primary)!important] text-white">
//                 Match Toss Bets
//               </th>
//             </tr>
//           </thead>
//         </table>

//         {data.tossBets.length > 0 && (
//           <>
//             <div className="table-responsive mb-0" style={{ border: "none", margin: "0" }}>
//               <table className="table table-bordered header-top-spacing border border-danger mb-0">
//                 <thead>
//                   <tr>
//                     <th className="bet-place-tbl-th bg-[var(--primary)!important] text-white">Date</th>
//                     <th className="bet-place-tbl-th bg-[var(--primary)!important] text-white">Rate</th>
//                     <th className="bet-place-tbl-th bg-[var(--primary)!important] text-white">Amt.</th>
//                     <th className="bet-place-tbl-th bg-[var(--primary)!important] text-white">Mode</th>
//                     <th className="bet-place-tbl-th bg-[var(--primary)!important] text-white">Team</th>
//                     <th className="bet-place-tbl-th bg-[var(--primary)!important] text-white">Result</th>
//                     <th className="bet-place-tbl-th bg-[var(--primary)!important] text-white">P&L</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {data.tossBets.map((bet, index) => (
//                     <tr key={index}>
//                       <td className="bet-place-tbl-td">{bet.date}</td>
//                       <td className="bet-place-tbl-td">{bet.rate}</td>
//                       <td className="bet-place-tbl-td">{bet.amount}</td>
//                       <td className="bet-place-tbl-td">{bet.mode}</td>
//                       <td className="bet-place-tbl-td">{bet.team}</td>
//                       <td className={`bet-place-tbl-td ${getResultColor(bet.result)}`}>
//                         {bet.result}
//                       </td>
//                       <td className="bet-place-tbl-td">
//                         <span className={`float-right ${getPnlColor(bet.pnl)}`}>
//                           {renderPnlValue(bet.pnl)}
//                         </span>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>           
            
//           </>
//         )}
//         <div className="row bet-place-tbl-td mb-0" style={{
//               color: getAmountColor(data.summary.tossPnl),
//               marginBottom: "0px",
//               border: "5px solid #E9E9E9",
//               boxShadow: "0 0 3px #0000001f, 0 1px 2px #0000003d",
//             }}>
//               <span>
//                 You <span>{getWinLoseText(data.summary.tossPnl)}</span>{" "}
//                 {Math.abs(data.summary.tossPnl).toFixed(2)}/- Coins.
//               </span>
//             </div>
//       </div>
//     )}

//       {/* Match Winner Market Bets Section */}
// {data.matchWinnerBets && (
//         <div className="row content-top-padding">
//         <table className="table table-bordered" style={{ margin: "0 !important", marginBottom: '0px' }}>
//           <thead>
//             <tr>
//               <th className="bet-place-tbl-th bg-[var(--primary)!important] text-white">Match Winner Market Bets</th>
//             </tr>
//           </thead>
//         </table>
        
//         {data.matchWinnerBets.length > 0 && (
//           <>
//             <div className="table-responsive mb-0" style={{ border: "none", margin: "0", marginBottom: '0px !important' }}>
//               <table className="table table-bordered header-top-spacing mb-0 border border-danger" style={{ marginBottom: "0px !important" }}>
//                 <thead>
//                   <tr>
//                     <th className="bet-place-tbl-th bg-[var(--primary)!important] text-white">Date</th>
//                     <th className="bet-place-tbl-th bg-[var(--primary)!important] text-white">Rate</th>
//                     <th className="bet-place-tbl-th bg-[var(--primary)!important] text-white">Amt.</th>
//                     <th className="bet-place-tbl-th bg-[var(--primary)!important] text-white">Mode</th>
//                     <th className="bet-place-tbl-th bg-[var(--primary)!important] text-white">Team</th>
//                     <th className="bet-place-tbl-th bg-[var(--primary)!important] text-white">Result</th>
//                     <th className="bet-place-tbl-th bg-[var(--primary)!important] text-white">P&amp;L</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {data.matchWinnerBets.map((bet, index) => (
//                     <tr key={index}>
//                       <td className="bet-place-tbl-td">{bet.date}</td>
//                       <td className="bet-place-tbl-td">{bet.rate}</td>
//                       <td className="bet-place-tbl-td">{bet.amount}</td>
//                       <td className="bet-place-tbl-td">{bet.mode}</td>
//                       <td className="bet-place-tbl-td">{bet.team}</td>
//                       <td className={`bet-place-tbl-td ${getResultColor(bet.result)}`}>
//                         {bet.result}
//                       </td>
//                       <td className="bet-place-tbl-td">
//                         <span className={`float-right ${getPnlColor(bet.pnl)}`}>
//                           {renderPnlValue(bet.pnl)}
//                         </span>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
            
           
//           </>
//         )}
//     <div className="row bet-place-tbl-td" 
//       style={{ 
//         color: getAmountColor(data.summary.matchPnl),
//         boxShadow: '0 0 3px #0000001f, 0 1px 2px #0000003d ',
//         border: '5px solid #E9E9E9' 
//       }}>
//       <span>
//         You <span>{getWinLoseText(data.summary.matchPnl)}</span> {Math.abs(data.summary.matchPnl).toFixed(2)}/- Coins.
//       </span>
//      </div>
//       </div>
 
// )}

//       {/* Fancy Bets Section */}
//     {data.fancyBets && (
//             <div className="row content-top-padding">
//         <table className="table table-bordered" style={{ margin: "0 !important", marginBottom: '0px' }}>
//           <thead>
//             <tr>
//               <th className="bet-place-tbl-th bg-[var(--primary)!important] text-white">Fancy Bets</th>
//             </tr>
//           </thead>
//         </table>
        
//         {data.fancyBets.length > 0 && (
//           <>
//             <div className="table-responsive mb-0" style={{ border: "none", margin: "0", marginBottom: '0px' }}>
//               <table className="table table-bordered header-top-spacing" style={{ marginBottom: '0px' }}>
//                 <thead>
//                   <tr>
//                     <th className="bet-place-tbl-th bg-[var(--primary)!important] text-white">Date</th>
//                     <th className="bet-place-tbl-th bg-[var(--primary)!important] text-white">Fancy</th>
//                     <th className="bet-place-tbl-th bg-[var(--primary)!important] text-white">Runs</th>
//                     <th className="bet-place-tbl-th bg-[var(--primary)!important] text-white">Rate</th>
//                     <th className="bet-place-tbl-th bg-[var(--primary)!important] text-white">Amt.</th>
//                     <th className="bet-place-tbl-th bg-[var(--primary)!important] text-white">Mode</th>
//                     <th className="bet-place-tbl-th bg-[var(--primary)!important] text-white">Result</th>
//                     <th className="bet-place-tbl-th bg-[var(--primary)!important] text-white">P&amp;L</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {data.fancyBets.map((bet, index) => (
//                     <tr key={index}>
//                       <td className="bet-place-tbl-td">{bet.date}</td>
//                       <td className="bet-place-tbl-td">{bet.fancy}</td>
//                       <td className="bet-place-tbl-td">{bet.runs}</td>
//                       <td className="bet-place-tbl-td">{bet.rate}</td>
//                       <td className="bet-place-tbl-td">{bet.amount}</td>
//                       <td className="bet-place-tbl-td">{bet.mode}</td>
//                       <td className={`bet-place-tbl-td ${getResultColor(bet.result)}`}>
//                         {bet.result}
//                       </td>
//                       <td className="bet-place-tbl-td">
//                         <span className={`float-right ${getPnlColor(bet.pnl)}`}>
//                           {renderPnlValue(bet.pnl)}
//                         </span>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
            
           
//           </>
//         )}
//          <div className="bet-place-tbl-td" style={{ 
//               color: getAmountColor(data.summary.fancyPnl),
//               boxShadow: '0 0 3px #0000001f, 0 1px 2px #0000003d',
//               border: '5px solid #E9E9E9'
//             }}>
//               <span>
//                 You <span>{getWinLoseText(data.summary.fancyPnl)}</span> {Math.abs(data.summary.fancyPnl).toFixed(2)}/- Coins.
//               </span>
//             </div>
//       </div>
//     )}

//       {/* Summary Section */}
//       <div className="bet-place-tbl-th" style={{ margin: "0px", border: '5px solid #E9E9E9', boxShadow: '0 0 3px #0000001f, 0 1px 2px #0000003d' }}>
//         Match Plus Minus
//       </div>
//       <div className="bet-place-tbl-td" style={{ margin: "0% 0% 4%", border: '5px solid #E9E9E9', boxShadow: '0 0 3px #0000001f, 0 1px 2px #0000003d', color: getAmountColor(data.summary.matchPlusMinus) }}>
//         <span>
//           You <span>{getWinLoseText(data.summary.matchPlusMinus)}</span> {Math.abs(data.summary.matchPlusMinus).toFixed(2)}/- Coins.
//         </span>
//       </div>

//       <div className="bet-place-tbl-th" style={{ margin: "0px", border: '5px solid #E9E9E9', boxShadow: '0 0 3px #0000001f, 0 1px 2px #0000003d' }}>
//         My Commission
//       </div>
//       <div className="bet-place-tbl-td" style={{ color: getAmountColor(data.summary.commission), margin: "0% 0% 4%", border: '5px solid #E9E9E9', boxShadow: '0 0 3px #0000001f, 0 1px 2px #0000003d' }}>
//         You {getWinLoseText(data.summary.commission)} {Math.abs(data.summary.commission).toFixed(2)}/- Coins
//       </div>

//       <div className="bet-place-tbl-th" style={{ margin: "0px", border: '5px solid #E9E9E9', boxShadow: '0 0 3px #0000001f, 0 1px 2px #0000003d' }}>
//         Amount After Comm. &amp; Share
//       </div>
//       <div className="bet-place-tbl-td" style={{ margin: "0% 0% 4%", border: '5px solid #E9E9E9', boxShadow: '0 0 3px #0000001f, 0 1px 2px #0000003d', color: getAmountColor(data.summary.amountAfterCommission) }}>
//         <span>
//           You <span>{getWinLoseText(data.summary.amountAfterCommission)}</span> {Math.abs(data.summary.amountAfterCommission).toFixed(2)}/- Coins.
//         </span>
//       </div>

//       <div className="bet-place-tbl-th" style={{ margin: "0px", border: '5px solid #E9E9E9', boxShadow: '0 0 3px #0000001f, 0 1px 2px #0000003d' }}>
//         Mob. App. Charges
//       </div>
//       <div className="bet-place-tbl-td" style={{ color: getAmountColor(data.summary.mobileCharges), margin: "0% 0% 4% 0%", border: '5px solid #E9E9E9', boxShadow: '0 0 3px #0000001f, 0 1px 2px #0000003d' }}>
//         You {getWinLoseText(data.summary.mobileCharges)} {Math.abs(data.summary.mobileCharges).toFixed(2)}/- Coins
//       </div>

//       <div className="bet-place-tbl-th" style={{ margin: "0px", border: '5px solid #E9E9E9', boxShadow: '0 0 3px #0000001f, 0 1px 2px #0000003d' }}>
//         Net Plus Minus
//       </div>
//       <div className="bet-place-tbl-td" style={{ margin: "0% 0% 4%", border: '5px solid #E9E9E9', boxShadow: '0 0 3px #0000001f, 0 1px 2px #0000003d', color: getAmountColor(data.summary.netPnl) }}>
//         <span>
//           You <span>{getWinLoseText(data.summary.netPnl)}</span> {Math.abs(data.summary.netPnl).toFixed(2)}/- Coins.
//         </span>
//       </div>

//       {/* Back Button */}
//       <div 
//         className="bet-place-tbl-th" 
//         style={{ margin: "0% 0% 8% 0%", cursor: "pointer", color: "#337ab7", border: '5px solid #E9E9E9', boxShadow: '0 0 3px #0000001f, 0 1px 2px #0000003d' }} 
//         onClick={() => navigate(-1)}
//       >
//         Back to List
//       </div>
//     </div>
//   );
// };

// export default LedgerDetails;
