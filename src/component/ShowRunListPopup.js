import React, { useEffect, useState } from "react";

const ShowRunListPopup = ({
  showRunList,
  setShowRunList,
  allRuns,
  betName,
}) => {
  return (
    <div 
      className="modal fade show" 
      style={{ display: 'block' }} 
      id="runListModal" 
      tabIndex="-1" 
      role="dialog" 
      aria-labelledby="scrollableModalTitle" 
      aria-hidden="true"
    >
      <div className="modal-dialog modal-dialog-scrollable matched-unmatched-table">
        <div className="modal-content">
          {/* Modal Header */}
          <div className="modal-header bg-light py-1">
            <h4 className="modal-title text-center text-dark fs-14 w-100">
              {/* {betName} */} Session Book
            </h4>
            <button 
              type="button" 
              onClick={() => setShowRunList(!showRunList)}
              className="btn btn-light btn-sm rounded-circle"
            >
              <i className="fal fa-times-circle fs-18"></i>
            </button>
          </div>

          {/* Modal Body */}
          <div className="modal-body p-0">
            <div className="panel-body">
              <div className="tab-content pt-0">
                <div className="tab-pane match-unmatch-table active">
                  <div className="table-responsive">
                    <table className="table mb-0 table-bordered">
                      <thead>
                        <tr>
                          <th className="w-50 bg-transparent">Runs</th>
                          <th className="w-50 bg-transparent">AMOUNT</th>
                        </tr>
                      </thead>
                      <tbody>
                        {allRuns?.length > 0 ? (
                          allRuns?.map((run, index) => (
                            <tr key={index}>
                              <td>{run.run}</td>
                              <td className={run.profitLoss >= 0 ? "text-green-600" : "text-red-600"}>
                                {run.profitLoss}
                              </td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan="4" className="text-center">
                              No real-time records found
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShowRunListPopup;



// // bsf666 modal designing
// import React, { useEffect, useState } from "react";

// const ShowRunListPopup = ({
//   showRunList,
//   setShowRunList,
//   allRuns,
//   betName,
// }) => {
//   return (
//     <div className="w-full h-full" id="runListModal">
//       <div className="w-full flex justify-center items-center">
//         <div className="w-full md:w-1/3">
//           <form>
//             <div className="w-full py-2 px-4 bg-primaryBackground text-lg font-bold text-white flex justify-between items-center">
//               <h3>{betName}</h3>
//               <i
//                 onClick={() => setShowRunList(!showRunList)}
//                 className="cursor-pointer fa-solid fa-xmark"
//               ></i>
//             </div>

//             <table className="bg-white w-full border text-lg">
//               <thead className="border-b fw-bold">
//                 <tr>
//                   <th className="border-r">Run</th>
//                   <th className="border-r">Amount</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {allRuns?.length > 0 &&
//                   allRuns?.map((run, index) => (
//                     <tr className="text-center border-b" key={index}>
//                       <td className="border-r">{run.run}</td>
//                       <td
//                         className={`border-r ${
//                           run.profitLoss >= 0
//                             ? "text-green-600"
//                             : "text-red-600"
//                         }`}
//                       >
//                         {run.profitLoss}
//                       </td>
//                     </tr>
//                   ))}
//               </tbody>
//             </table>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ShowRunListPopup;
