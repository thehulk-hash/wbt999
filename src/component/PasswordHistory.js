// components/PasswordHistory.jsx
import React, { useMemo } from 'react';
import { useQuery } from "react-query"; 
import { getPasswordHistory } from '../helpers/PassHistory';
import { useCookies } from 'react-cookie';

const PasswordHistory = () => {
  const [cookies] = useCookies(['token']);

  // React Query hook
  const {
    data: responseData,
    isLoading,
    error,
    refetch,
    isFetching
  } = useQuery(
    ['passwordHistory', cookies.token],
    () => getPasswordHistory(cookies),
    {
      retry: 1,
      staleTime: 5 * 60 * 1000,
      onSuccess: (data) => {
        console.log('Password History Success:', data);
      },
      onError: (error) => {
        console.log('Password History Error:', error);
      }
    }
  );

  console.log('Password Response Data:', responseData);

  // Safely transform data
  const passwordData = useMemo(() => {
    console.log('Transforming password data...', responseData);
    
    if (!responseData) {
      console.log('No response data');
      return [];
    }
    
    // Adjust according to your API response structure
    if (responseData.success && Array.isArray(responseData.data)) {
      const transformedData = responseData.data.map((item, index) => ({
        id: item.id || item._id || index + 1,
        username: item.username || item.userName || 'N/A',
        changerName: item.changer_name || item.changerName || item.changed_by || 'N/A',
        ip: item.ip_address || item.ipAddress || item.ip || 'N/A',
        date: item.change_date || item.password_change_date || item.date || item.createdAt ? 
          new Date(item.change_date || item.password_change_date || item.date || item.createdAt).toLocaleString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
            hour: 'numeric',
            minute: '2-digit',
            second: '2-digit',
            hour12: true
          }) : 'N/A'
      }));
      
      console.log('Transformed Password Data:', transformedData);
      return transformedData;
    }
    
    // If response structure is different but has passwordHistory array
    if (responseData.success && Array.isArray(responseData.passwordHistory)) {
      const transformedData = responseData.passwordHistory.map((item, index) => ({
        id: item.id || item._id || index + 1,
        username: item.username || item.userName || 'N/A',
        changerName: item.changer_name || item.changerName || item.changed_by || 'N/A',
        ip: item.ip_address || item.ipAddress || item.ip || 'N/A',
        date: item.change_date || item.password_change_date || item.date || item.createdAt ? 
          new Date(item.change_date || item.password_change_date || item.date || item.createdAt).toLocaleString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
            hour: 'numeric',
            minute: '2-digit',
            second: '2-digit',
            hour12: true
          }) : 'N/A'
      }));
      
      console.log('Transformed Password Data:', transformedData);
      return transformedData;
    }
    
    // If response structure is different
    console.log('Unexpected password response structure:', responseData);
    return [];
  }, [responseData]);

  console.log('Password Data for UI:', passwordData);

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
                <p className="mt-2">Loading password history...</p>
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
          <div className="account-ui">
            {/* Header with refresh button and count */}
            <div className="d-flex justify-content-between align-items-center mb-3">
              <div>
                <h5 className="mb-0">Password History</h5>
                {passwordData.length > 0 && (
                  <small className="text-muted">
                    Total {passwordData.length} password change records found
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
            </div>

            <div className="table-responsive">
              <table className="table table-bordered table-striped">
                <thead>
                  <tr>
                    <th scope="col">#</th>
                    <th scope="col">Username</th>
                    <th scope="col">Changer Name</th>
                    <th scope="col">IP</th>
                    <th scope="col" className="text-center">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {passwordData.length > 0 ? (
                    passwordData.map((item, index) => (
                      <tr key={item.id || index}>
                        <td className="fw-semibold">{index + 1}</td>
                        <td>
                          <span className="badge bg-primary">{item.username}</span>
                        </td>
                        <td>
                          <span className="badge bg-info">{item.changerName}</span>
                        </td>
                        <td>
                          <code>{item.ip}</code>
                        </td>
                        <td className="text-center">
                          <small className="text-muted">{item.date}</small>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5" className="text-center py-4">
                        <div className="text-muted">
                          <i className="fas fa-key fa-2x mb-2"></i>
                          <p>No password change history found</p>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Simple Pagination-like Display */}
            <br />
            <div className="text-center">
              <nav aria-label="Password history pagination">
                <ul className="pagination justify-content-center">
                  <li className="pagination-previous disabled">
                    <span aria-disabled="true">
                      Previous <span className="show-for-sr">page</span>
                    </span>
                  </li>
                  
                  <li className="small-screen">1 / 1</li>
                  
                  <li className="current">
                    <span aria-live="polite">
                      <span className="show-for-sr">You're on page </span>
                      <span>1</span>
                    </span>
                  </li>
                  
                  <li className="pagination-next disabled">
                    <span aria-disabled="true">
                      Next <span className="show-for-sr">page</span>
                    </span>
                  </li>
                </ul>
              </nav>
            </div>

            {/* Total count footer */}
            {passwordData.length > 0 && (
              <div className="mt-3 text-end">
                <small className="text-muted">
                  Showing all {passwordData.length} records
                </small>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PasswordHistory;