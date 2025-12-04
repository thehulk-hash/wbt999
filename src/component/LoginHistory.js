// components/LoginHistory.jsx
import React, { useMemo } from 'react';
import { useQuery } from "react-query";
import { LoginReport } from '../helpers/LoginReport';
import { useCookies } from 'react-cookie';

const LoginHistory = () => {
  const [cookies] = useCookies(['token']);

  // React Query hook (old version)
  const {
    data: responseData,
    isLoading,
    error,
    refetch,
    isFetching
  } = useQuery(
    ['loginHistory', cookies.token],
    () => LoginReport(cookies),
    {
      retry: 1,
      staleTime: 5 * 60 * 1000,
      onSuccess: (data) => {
        console.log('Query Success:', data);
      },
      onError: (error) => {
        console.log('Query Error:', error);
      }
    }
  );

  console.log('Response Data:', responseData);

  // Safely transform data - FIXED for loginReports
  const loginData = useMemo(() => {
    console.log('Transforming data...', responseData);
    
    if (!responseData) {
      console.log('No response data');
      return [];
    }
    
    // Check for success flag and loginReports array
    if (responseData.success && Array.isArray(responseData.loginReports)) {
      const transformedData = responseData.loginReports.map((item, index) => ({
        id: item.id || item._id || index + 1,
        username: item.username || item.userName || 'N/A',
        device: item.device_info || item.deviceInfo || item.device || 'Desktop',
        ip: item.ip_address || item.ipAddress || item.ip || 'N/A',
        city: item.city || 'N/A',
        region: item.region || item.state || 'N/A',
        organization: item.organization || item.org || item.isp || 'N/A',
        date: item.login_date || item.loginDate || item.date || item.createdAt ? 
          new Date(item.login_date || item.loginDate || item.date || item.createdAt).toLocaleString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
            hour: 'numeric',
            minute: '2-digit',
            second: '2-digit',
            hour12: true
          }) : 'N/A'
      }));
      
      console.log('Transformed Data:', transformedData);
      return transformedData;
    }
    
    // If response structure is different
    console.log('Unexpected response structure:', responseData);
    return [];
  }, [responseData]);

  console.log('Login Data for UI:', loginData);

  // Debug: Check what's rendering
  console.log('Rendering - isLoading:', isLoading, 'error:', error, 'loginData length:', loginData.length);

  if (isLoading) {
    return (
      <div className="content-page m-0">
        <div className="content">
          <div className="container">
            <div className="account-ui">
              <div className="text-center py-5">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
                <p className="mt-2">Loading login history...</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="content-page m-0">
        <div className="content">
          <div className="container">
            <div className="account-ui">
              <div className="alert alert-danger text-center">
                <div className="mb-2">
                  <i className="fas fa-exclamation-triangle me-2"></i>
                  {error.message}
                </div>
                <button 
                  className="btn btn-sm btn-outline-danger"
                  onClick={() => refetch()}
                  disabled={isFetching}
                >
                  {isFetching ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                      Retrying...
                    </>
                  ) : (
                    'Retry'
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="content-page m-0">
      <div className="content">
        <div className="container">
          <div className="account-ui" style={{marginTop:'0px !important'}}>
            {/* Header with refresh button and count */}
            {/* <div className="d-flex justify-content-between align-items-center mb-3">
              <div>
                <h5 className="mb-0">Login History</h5>
                {loginData.length > 0 && (
                  <small className="text-muted">
                    Total {loginData.length} login records found
                  </small>
                )}
              </div>
              <button 
                className="btn btn-outline-primary btn-sm"
                onClick={() => refetch()}
                disabled={isFetching}
              >
                {isFetching ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                    Refreshing
                  </>
                ) : (
                  <>
                    <i className="fas fa-sync-alt me-2"></i>
                    Refresh
                  </>
                )}
              </button>
            </div> */}

            <div className="table-responsive">
              <table className="table table-bordered table-striped" style={{tableLayout:'auto'}}>
                <thead>
                  <tr>
                    <th scope="col">#</th>
                    <th scope="col">Username </th>
                    <th scope="col">Device Info</th>
                    <th scope="col">IP</th>
                    <th scope="col">City</th>
                    <th scope="col">Region</th>
                    <th scope="col">Organization</th>
                    <th scope="col" className="text-center">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {loginData.length > 0 ? (
                    loginData.map((item, index) => (
                      <tr key={item.id || index}>
                        <td className="fw-semibold">{index + 1}</td>
                        <td>
                          {/* <span className="badge bg-primary"> */}
                            {item.username}
                            {/* </span> */}
                        </td>
                        <td>
                          {/* <span className={`badge ${item.device === 'Mobile' ? 'bg-info' : 'bg-secondary'}`}> */}
                            {item.device}
                          {/* </span> */}
                        </td>
                        <td>
                          {/* <code> */}
                            {item.ip}
                            {/* </code> */}
                        </td>
                        <td>{item.city}</td>
                        <td>{item.region}</td>
                        <td>
                       {item.organization}
                        </td>
                        <td className="text-center">
                          {item.date}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="8" className="text-center py-4">
                        <div className="text-muted">
                          <i className="fas fa-inbox fa-2x mb-2"></i>
                          <p>No login records found</p>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Total count footer */}
            {loginData.length > 0 && (
              <div className="mt-3 text-end">
                <small className="text-muted">
                  Showing all {loginData.length} records
                </small>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginHistory;



// import React, { useState, useEffect } from 'react';
// import { LoginReport } from '../helpers/LoginReport';
// import { useCookies } from 'react-cookie';

// const LoginHistory = () => {
//   const [cookies] = useCookies(['token']);
//   const [loginData, setLoginData] = useState([]);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [itemsPerPage] = useState(10);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   useEffect(() => {
//     const fetchLoginHistory = async () => {
//       setLoading(true);
//       setError(null);
//       try {
//         const response = await LoginReport(cookies);
       
//         if (response.success) {
//           const formattedData = response.data.map((item, index) => ({
//             id: item.id || index + 1,
//             username: item.username || 'N/A',
//             device: item.device_info || 'Desktop',
//             ip: item.ip_address || 'N/A',
//             city: item.city || 'N/A',
//             region: item.region || 'N/A',
//             organization: item.organization || 'N/A',
//             date: item.login_date ? new Date(item.login_date).toLocaleString('en-US', {
//               month: 'short',
//               day: 'numeric',
//               year: 'numeric',
//               hour: 'numeric',
//               minute: '2-digit',
//               second: '2-digit',
//               hour12: true
//             }) : 'N/A'
//           }));
          
//           setLoginData(formattedData);
//         } else {
//           setError(response.message || 'Failed to fetch login history');
//         }
//       } catch (error) {
//         console.error('Error fetching login history:', error);
//         setError('An error occurred while fetching login history');
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchLoginHistory();

//   }, [cookies]);

//   // Calculate pagination
//   const indexOfLastItem = currentPage * itemsPerPage;
//   const indexOfFirstItem = indexOfLastItem - itemsPerPage;
//   const currentItems = loginData.slice(indexOfFirstItem, indexOfLastItem);
//   const totalPages = Math.ceil(loginData.length / itemsPerPage);

//   // Change page
//   const paginate = (pageNumber) => setCurrentPage(pageNumber);

//   // Generate page numbers
//   const pageNumbers = [];
//   for (let i = 1; i <= totalPages; i++) {
//     pageNumbers.push(i);
//   }

//   if (loading) {
//     return (
//       <div className="content-page m-0">
//         <div className="content">
//           <div className="container">
//             <div className="account-ui">
//               <div className="text-center py-5">
//                 <div className="spinner-border text-primary" role="status">
//                   <span className="visually-hidden">Loading...</span>
//                 </div>
//                 <p className="mt-2">Loading login history...</p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="content-page m-0">
//         <div className="content">
//           <div className="container">
//             <div className="account-ui">
//               <div className="alert alert-danger text-center">
//                 {error}
//                 <button 
//                   className="btn btn-sm btn-outline-danger ms-3"
//                   onClick={() => window.location.reload()}
//                 >
//                   Retry
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="content-page m-0">
//       <div className="content">
//         <div className="container">
//           <div className="account-ui">
//             <div className="table-responsive">
//               <table className="table table-bordered table-striped">
//                 <thead>
//                   <tr>
//                     <th scope="col">#</th>
//                     <th scope="col">Username</th>
//                     <th scope="col">Device Info</th>
//                     <th scope="col">IP</th>
//                     <th scope="col">City</th>
//                     <th scope="col">Region</th>
//                     <th scope="col">Organization</th>
//                     <th scope="col" className="text-center">Date</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {currentItems.map((item, index) => (
//                     <tr key={item.id}>
//                       <td>{(currentPage - 1) * itemsPerPage + index + 1}</td>
//                       <td>{item.username}</td>
//                       <td>{item.device}</td>
//                       <td>{item.ip}</td>
//                       <td>{item.city}</td>
//                       <td>{item.region}</td>
//                       <td>{item.organization}</td>
//                       <td className="text-center">{item.date}</td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
              
//               {loginData.length === 0 && (
//                 <div className="text-center py-4">
//                   <p>No login history found.</p>
//                 </div>
//               )}
//             </div>
            
//             <br />
            
//             {totalPages > 1 && (
//               <div className="text-center">
//                 <nav aria-label="Login history pagination">
//                   <ul className="pagination justify-content-center">
//                     <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
//                       <button 
//                         className="page-link" 
//                         onClick={() => paginate(currentPage - 1)}
//                         disabled={currentPage === 1}
//                       >
//                         Previous
//                       </button>
//                     </li>
                    
//                     {pageNumbers.map(number => (
//                       <li key={number} className={`page-item ${currentPage === number ? 'active' : ''}`}>
//                         <button 
//                           className="page-link" 
//                           onClick={() => paginate(number)}
//                         >
//                           {number}
//                         </button>
//                       </li>
//                     ))}
                    
//                     <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
//                       <button 
//                         className="page-link" 
//                         onClick={() => paginate(currentPage + 1)}
//                         disabled={currentPage === totalPages}
//                       >
//                         Next
//                       </button>
//                     </li>
//                   </ul>
//                 </nav>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default LoginHistory;