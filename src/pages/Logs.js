import React, { useState } from "react";

const LogsComponent = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 12;

  // Minimal static data - only 3 rows
  const staticLogsData = [
    { id: 1, matchName: "India v South Africa", marketName: "Bookmaker", selectionName: "", logType: "", type: "RESULT", date: "Nov 25, 2025, 11:12:14 PM", balance: "", beforeBalance: "100.8", afterBalance: "256.8", liability: "", beforeLiability: "-100", afterLiability: "0" },
    { id: 2, matchName: "Limbo", marketName: "", selectionName: "N/A", logType: "Update Liability Ended", type: "RESULT", date: "Nov 24, 2025, 4:58:38 AM", balance: "", beforeBalance: "100.8", afterBalance: "100.8", liability: "", beforeLiability: "-600", afterLiability: "-100" },
    { id: 3, matchName: "India v South Africa", marketName: "Bookmaker", selectionName: "South Africa", logType: "Update Liability Ended", type: "BET PLACE for 100", date: "Nov 23, 2025, 11:29:12 PM", balance: "", beforeBalance: "1000.8", afterBalance: "900.8", liability: "", beforeLiability: "0", afterLiability: "-100" },
  ];

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const renderPagination = () => {
    const pages = [];
    
    // Previous Button
    pages.push(
      <li key="prev" className={`pagination-previous ng-star-inserted ${currentPage === 1 ? 'disabled' : ''}`}>
        {currentPage === 1 ? (
          <span aria-disabled="true">Previous <span className="show-for-sr">page</span></span>
        ) : (
          <a onClick={() => handlePageChange(currentPage - 1)}>Previous <span className="show-for-sr">page</span></a>
        )}
      </li>
    );

    // Page numbers with ellipsis
    if (totalPages <= 7) {
      // Show all pages if total pages are less than or equal to 7
      for (let i = 1; i <= totalPages; i++) {
        pages.push(
          <li key={i} className={currentPage === i ? 'current' : ''}>
            {currentPage === i ? (
              <span aria-live="polite">
                <span className="show-for-sr">You're on page </span>
                <span>{i}</span>
              </span>
            ) : (
              <a onClick={() => handlePageChange(i)}>
                <span className="show-for-sr">page </span>
                <span>{i}</span>
              </a>
            )}
          </li>
        );
      }
    } else {
      // Complex pagination with ellipsis for many pages
      if (currentPage <= 4) {
        // Show first 5 pages, then ellipsis, then last page
        for (let i = 1; i <= 5; i++) {
          pages.push(renderPageItem(i));
        }
        pages.push(
          <li key="ellipsis1" className="ellipsis">
            <a>
              <span className="show-for-sr">page </span>
              <span>...</span>
            </a>
          </li>
        );
        pages.push(renderPageItem(totalPages));
      } else if (currentPage >= totalPages - 3) {
        // Show first page, ellipsis, then last 5 pages
        pages.push(renderPageItem(1));
        pages.push(
          <li key="ellipsis2" className="ellipsis">
            <a>
              <span className="show-for-sr">page </span>
              <span>...</span>
            </a>
          </li>
        );
        for (let i = totalPages - 4; i <= totalPages; i++) {
          pages.push(renderPageItem(i));
        }
      } else {
        // Show first page, ellipsis, current-1, current, current+1, ellipsis, last page
        pages.push(renderPageItem(1));
        pages.push(
          <li key="ellipsis3" className="ellipsis">
            <a>
              <span className="show-for-sr">page </span>
              <span>...</span>
            </a>
          </li>
        );
        for (let i = currentPage - 1; i <= currentPage + 1; i++) {
          pages.push(renderPageItem(i));
        }
        pages.push(
          <li key="ellipsis4" className="ellipsis">
            <a>
              <span className="show-for-sr">page </span>
              <span>...</span>
            </a>
          </li>
        );
        pages.push(renderPageItem(totalPages));
      }
    }

    // Next Button
    pages.push(
      <li key="next" className={`pagination-next ${currentPage === totalPages ? 'disabled' : ''}`}>
        {currentPage === totalPages ? (
          <span aria-disabled="true">Next <span className="show-for-sr">page</span></span>
        ) : (
          <a onClick={() => handlePageChange(currentPage + 1)}>Next <span className="show-for-sr">page</span></a>
        )}
      </li>
    );

    return pages;
  };

  const renderPageItem = (pageNum) => (
    <li key={pageNum} className={currentPage === pageNum ? 'current' : ''}>
      {currentPage === pageNum ? (
        <span aria-live="polite">
          <span className="show-for-sr">You're on page </span>
          <span>{pageNum}</span>
        </span>
      ) : (
        <a onClick={() => handlePageChange(pageNum)}>
          <span className="show-for-sr">page </span>
          <span>{pageNum}</span>
        </a>
      )}
    </li>
  );

  return (
    <div className="container">
      <div className="account-ui">
        <div className="table-responsive">
          <table className="table table-bordered table-striped" style={{tableLayout:'auto'}}>
            <thead>
              <tr>
                <th scope="col"className="logs-th">#</th>
                <th scope="col" className="logs-th">Match Name</th>
                <th scope="col" className="logs-th">Market Name</th>
                <th scope="col" className="logs-th">Selection Name</th>
                <th scope="col" className="logs-th" >Log Type</th>
                <th scope="col" className="logs-th" >Type</th>
                <th scope="col" className="logs-th" >Date</th>
                <th scope="col" className="logs-th" >Balance</th>
                <th scope="col" className="logs-th">Before Balance</th>
                <th scope="col" className="logs-th">After Balance</th>
                <th scope="col" className="logs-th">Liability</th>
                <th scope="col" className="logs-th">Before Liability</th>
                <th scope="col" className="logs-th">After Liability</th>
              </tr>
            </thead>
            <tbody>
              {staticLogsData.map((log, index) => (
                <tr key={log.id}>
                  <td className="logs-th">{(currentPage - 1) * 50 + index + 1}</td>
                  <td className="logs-th">{log.matchName}</td>
                  <td className="logs-th">{log.marketName}</td>
                  <td className="logs-th">{log.selectionName || " "}</td>
                  <td className="logs-th">{log.logType}</td>
                  <td className="logs-th">{log.type}</td>
                  <td className="logs-th">{log.date}</td>
                  <td className="logs-th">{log.balance}</td>
                  <td >{log.beforeBalance}</td>
                  <td className="logs-th">{log.afterBalance}</td>
                  <td className="logs-th">{log.liability}</td>
                  <td className="logs-th">{log.beforeLiability}</td>
                  <td className="logs-th">{log.afterLiability}</td>
                </tr>
              ))}
            </tbody>
          </table>
          
          <br />
          <br />
          
          {/* Exact same pagination as your HTML */}
          <div className="text-center">
            <nav role="navigation" aria-label="Pagination">
              <ul className="ngx-pagination ng-star-inserted">
                {renderPagination()}
              </ul>
            </nav>
          </div>
        </div>
      </div>


      {/* <style jsx>{`
        .container {
          padding: 20px;
        }
        .account-ui {
          background: #fff;
          border-radius: 8px;
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
          padding: 20px;
        }
        .table-responsive {
          border-radius: 8px;
          overflow: hidden;
        }
        .table {
          margin-bottom: 0;
        }
        .table th {
          background-color: #f8f9fa;
          border-bottom: 2px solid #dee2e6;
          font-weight: 600;
          padding: 12px 8px;
          font-size: 14px;
        }
        .table td {
          padding: 10px 8px;
          font-size: 13px;
          vertical-align: middle;
        }
        .table-striped tbody tr:nth-of-type(odd) {
          background-color: rgba(0,0,0,.02);
        }
    
        .ngx-pagination {
          display: flex;
          padding-left: 0;
          list-style: none;
          border-radius: 0.25rem;
          justify-content: center;
          align-items: center;
          margin: 0;
        }
        .ngx-pagination li {
          margin: 0 2px;
        }
        .ngx-pagination a,
        .ngx-pagination span {
          position: relative;
          display: block;
          padding: 0.5rem 0.75rem;
          margin-left: -1px;
          line-height: 1.25;
          color: #007bff;
          background-color: #fff;
          border: 1px solid #dee2e6;
          text-decoration: none;
          cursor: pointer;
          font-size: 14px;
        }
        .ngx-pagination .current {
          background-color: #007bff;
          border-color: #007bff;
          color: #fff;
        }
        .ngx-pagination .current span {
          background-color: transparent;
          border: none;
          color: #fff;
        }
        .ngx-pagination .disabled span,
        .ngx-pagination .disabled a {
          color: #6c757d;
          pointer-events: none;
          background-color: #fff;
          border-color: #dee2e6;
          cursor: not-allowed;
        }
        .ngx-pagination .pagination-previous,
        .ngx-pagination .pagination-next {
          font-weight: 600;
        }
        .ngx-pagination .ellipsis {
          padding: 0.5rem 0.75rem;
          color: #6c757d;
        }
        .show-for-sr {
          position: absolute !important;
          width: 1px;
          height: 1px;
          padding: 0;
          margin: -1px;
          overflow: hidden;
          clip: rect(0,0,0,0);
          white-space: nowrap;
          border: 0;
        }
      `}</style> */}
    </div>
  );
};

export default LogsComponent;