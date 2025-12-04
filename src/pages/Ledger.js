import React, { useState } from "react";
import { useCookies } from "react-cookie";
import { useQuery } from "react-query";
import { getSportReport } from "../helpers/accountStatements";
import moment from "moment";
import cricketBall from "../assets/Cricket_ball.svg";
import { Link, useNavigate } from "react-router-dom";

const AccountStatement = () => {
  const [cookies] = useCookies(["user"]);
  const [myData, setMyData] = useState([]);
console.log('police',myData)

  const navigate = useNavigate();
  
  const { isLoading } = useQuery(
    "sport-report",
    async () => {
      const fetchData = await getSportReport(cookies);
      setMyData(fetchData?.data || []);
      return fetchData;
    },
    { enabled: true }
  );

  // Calculate cumulative balance
  const calculateLedgerData = () => {
    let cumulativeBalance = 0;
    
    const processedData = [...myData].map((data) => {
      const profitLoss = data?.profitOrLoss || 0;
      let debit = 0;
      let credit = 0;

      if (profitLoss >= 0) {
        credit = profitLoss;
      } else {
        debit = Math.abs(profitLoss);
      }
      
      cumulativeBalance += profitLoss;
      
      return {
        ...data,
        debit: debit,
        credit: credit,
        cumulativeBalance: cumulativeBalance
      };
    });
    
    return processedData;
  };

  // Sport report ke liye event name show karein
  const getNarrationText = (data) => {
    return data?.eventName || data?.matchName || data?.sportName || data?.narration || 'Sport Bet';
  };

  // Handle ledger details navigation with data
  const handleLedgerClick = (data) => {
    navigate(`/ledger-details/${data?.id || data?.eventId}`, {
      state: {
        ledgerData: data,
        betsData:data?.bets,
      }
    });
  };

  const ledgerData = calculateLedgerData();
  

  return (
    <div className="container p-0 m-[2px]">
      <div id="getStatements" className="ibox-content table-responsive mt-[15px]" style={{ paddingBottom: '15px' }}>

        {isLoading ? (
          <div className="flex justify-center items-center py-8">
            {/* <img src={""} className="w-16 h-16 animate-spin" alt="Loading" /> */}
          </div>
        ) : (
          <table cellSpacing="0" width="100%" className="table table-bordered"
          style={{tableLayout:'auto'}}>
            <thead>
              <tr style={{ background: '#49494a', color: '#fff' }}>
                <th className="ldg-tbl-th match-box-color">DATE</th>
                <th className="ldg-tbl-th match-box-color">ENTRY</th>
                <th className="ldg-tbl-th match-box-color">DEBIT</th>
                <th className="ldg-tbl-th match-box-color">CREDIT</th>
                <th className="ldg-tbl-th match-box-color">BALANCE</th>
              </tr>
            </thead>
            <tbody style={{ background: '#fff' }}>
              {ledgerData && ledgerData.length > 0 ? (
                ledgerData.map((data, index) => (
                  <tr key={index}>
                    <td className="ldg-tbl-td match-value-box-color " style={{ textAlign: 'left',whiteSpace:'nowrap' }}>
                      {moment(data?.createdAt).format("DD MMM YY hh:mm A")}
                    </td>
                    <td className="ldg-tbl-td match-value-box-color" style={{ textAlign: 'left' }}>
                      <Link
                        style={{ color: '#337ab7' }} 
                        to={`/ledger-details/${data?.id || data?.eventId || index}`}
                        state={{ ledgerData: data,betsData:data?.bets, }} 
                      >
                        {getNarrationText(data)}
                      </Link>
                    </td>
                    <td className="ldg-tbl-td match-value-box-color">
                      {data.debit > 0 ? `-${data.debit.toFixed(2)}` : "0.0"}
                    </td>
                    <td className="ldg-tbl-td match-value-box-color">
                      {data.credit > 0 ? `+${data.credit.toFixed(2)}` : "0.0"}
                    </td>
                    <td className="ldg-tbl-td match-value-box-color">
                      {data.cumulativeBalance.toFixed(2)}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="ldg-tbl-td match-value-box-color text-center">
                    No sport transactions found!
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default AccountStatement;


// import React, { useState } from "react";
// import { useCookies } from "react-cookie";
// import { useQuery } from "react-query";
// import { getSportReport } from "../helpers/accountStatements";
// import moment from "moment";
// import cricketBall from "../assets/Cricket_ball.svg";
// import { Link } from "react-router-dom";

// const AccountStatement = () => {
//   const [cookies] = useCookies(["user"]);
//   const [myData, setMyData] = useState([]);
  
//   const { isLoading } = useQuery(
//     "sport-report",
//     async () => {
//       const fetchData = await getSportReport(cookies);
//       setMyData(fetchData?.data || []);
//       return fetchData;
//     },
//     { enabled: true }
//   );

//   // Calculate cumulative balance - Sport Report ke liye optimized
//   const calculateLedgerData = () => {
//     let cumulativeBalance = 0;
    
//     const processedData = [...myData].map((data) => {
//       const profitLoss = data?.profitOrLoss || 0;
//       let debit = 0;
//       let credit = 0;

//       if (profitLoss >= 0) {
//         credit = profitLoss;
//       } else {
//         debit = Math.abs(profitLoss);
//       }
      
//       cumulativeBalance += profitLoss;
      
//       return {
//         ...data,
//         debit: debit,
//         credit: credit,
//         cumulativeBalance: cumulativeBalance
//       };
//     });
    
//     return processedData;
//   };

//   // Sport report ke liye event name show karein
//   const getNarrationText = (data) => {
//     return data?.eventName || data?.matchName || data?.sportName || data?.narration || 'Sport Bet';
//   };

//   const ledgerData = calculateLedgerData();

//   return (
//     <div className="container p-0 m-[2px]">
//       <div id="getStatements" className="ibox-content table-responsive mt-[15px]" style={{ paddingBottom: '15px' }}>
//         {/* <h2 className="mb-4 text-xl py-2 px-4 font-semibold bg-secondaryBackground text-white">
//           Sport Report
//         </h2> */}

//         {isLoading ? (
//           <div className="flex justify-center items-center py-8">
//             {/* <img src={""} className="w-16 h-16 animate-spin" alt="Loading" /> */}
//           </div>
//         ) : (
//           <table cellSpacing="0" width="100%" className="table table-bordered">
//             <thead>
//               <tr style={{ background: '#49494a', color: '#fff' }}>
//                 <th className="ldg-tbl-th match-box-color">DATE</th>
//                 <th className="ldg-tbl-th match-box-color">ENTRY</th>
//                 <th className="ldg-tbl-th match-box-color">DEBIT</th>
//                 <th className="ldg-tbl-th match-box-color">CREDIT</th>
//                 <th className="ldg-tbl-th match-box-color">BALANCE</th>
//               </tr>
//             </thead>
//             <tbody style={{ background: '#fff' }}>
//               {ledgerData && ledgerData.length > 0 ? (
//                 ledgerData.map((data, index) => (
//                   <tr key={index}>
//                     <td className="ldg-tbl-td match-value-box-color" style={{ textAlign: 'left' }}>
//                       {moment(data?.createdAt).format("DD MMM YY hh:mm A")}
//                     </td>
//                     <td className="ldg-tbl-td match-value-box-color" style={{ textAlign: 'left' }}>
//                       <Link
//                         style={{ color: '#337ab7' }} 
//                         to={`/ledger-details/${data?.id || index}`}
//                       >
//                         {getNarrationText(data)}
//                       </Link>
//                     </td>
//                     <td className="ldg-tbl-td match-value-box-color">
//                       {data.debit > 0 ? `-${data.debit.toFixed(2)}` : "0.0"}
//                     </td>
//                     <td className="ldg-tbl-td match-value-box-color">
//                       {data.credit > 0 ? `+${data.credit.toFixed(2)}` : "0.0"}
//                     </td>
//                     <td className="ldg-tbl-td match-value-box-color">
//                       {data.cumulativeBalance.toFixed(2)}
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan="5" className="ldg-tbl-td match-value-box-color text-center">
//                     No sport transactions found!
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         )}
//       </div>
//     </div>
//   );
// };

// export default AccountStatement;

