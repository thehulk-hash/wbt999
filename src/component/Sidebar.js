import React, { useEffect, useMemo, useState } from "react";
import Dropdown from "./Dropdown";
import { useCookies } from "react-cookie";
import { useQuery } from "react-query";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { getSportsList } from "../helpers/sportslist";
import { decodedTokenData, signout } from "../helpers/auth";
import { getCasinoGamesList } from "../helpers/casino";
import { getMostPopularIntCasinoGamesList } from "../helpers/intcasino";
import useWhiteListData from "../hook/useWhiteListData";

const Sidebar = ({isOpen,toggleSidebar}) => {
  const [cookies, setCookie, removeCookie] = useCookies(["user"]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Decode token safely
  const { userId } = cookies.user ? decodedTokenData(cookies) || {} : {};

  // website settings
  const { baseUrl, whiteListData, isLoading, error } = useWhiteListData();

  // Fetch sports list
  const {
    isLoading: isLoadingSports,
    data: dataSports,
    refetch: refetchSports,
  } = useQuery(["sportslist", cookies], () => getSportsList(cookies), {
    enabled: !!cookies,
    keepPreviousData: true,
    refetchOnWindowFocus: false,
    refetchIntervalInBackground: false,
    onError: (error) => {
      if (
        error?.message === "Token has expired" ||
        error?.message === "Invalid token"
      ) {
        signout(removeCookie, () => {
          navigate("/sign-in");
        });
      }
    },
  });

  // Fetch casino games
  const {
    isLoading: isLoadingCasino,
    data: dataCasino,
    refetch: refetchCasino,
  } = useQuery(["casinogames", cookies], () => getCasinoGamesList(cookies), {
    enabled: !!cookies,
    keepPreviousData: true,
    refetchOnWindowFocus: false,
    refetchIntervalInBackground: false,
    onError: (error) => {
      if (
        error?.message === "Token has expired" ||
        error?.message === "Invalid token"
      ) {
        signout(removeCookie, () => {
          navigate("/sign-in");
        });
      }
    },
  });

  // Fetch int-casino games list
  const {
    isLoading: isLoadingMostPopularIntCasino,
    data: dataMostPopularIntCasino,
    refetch: refetchMostPopularIntCasino,
  } = useQuery(
    [
      "mostpopularintcasino",
      {
        cookies: JSON.stringify(cookies),
      },
    ],
    () => getMostPopularIntCasinoGamesList(cookies, 50),
    {
      enabled:
        !!whiteListData?.whiteListData?.isDomainWhiteListedForIntCasinoGames,
      keepPreviousData: true,
      refetchOnWindowFocus: false,
      refetchIntervalInBackground: false,
      onError: (error) => {
        if (
          error?.message === "Token has expired" ||
          error?.message === "Invalid token"
        ) {
          signout(removeCookie, () => {
            navigate("/sign-in");
          });
        }
      },
    }
  );

  // Handle token expiration and signout
  useEffect(() => {
    if (
      dataCasino?.error === "Token has expired" ||
      dataCasino?.error === "Invalid token" ||
      dataMostPopularIntCasino?.error === "Token has expired" ||
      dataMostPopularIntCasino?.error === "Invalid token" ||
      dataSports?.error === "Token has expired" ||
      dataSports?.error === "Invalid token"
    ) {
      signout(userId, removeCookie, () => {
        navigate("/sign-in");
      });
    }
  }, [
    dataCasino,
    dataSports,
    dataMostPopularIntCasino,
    userId,
    removeCookie,
    navigate,
  ]);

 
  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  // const handleLogout = () => {
  //   signout(removeCookie, () => {
  //     navigate("/sign-in");
  //   });
  // };
 const handleLogout = (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }    
    // console.log("Logout button clicked");
    // Method 1: Direct cookie removal (temporary fix)
    removeCookie("user", { path: "/" });
    removeCookie("token", { path: "/" });
    localStorage.clear();
    
    // Method 2: Original signout function
    signout(removeCookie, () => {
      // console.log("Signout callback executed");
      navigate("/sign-in");
    });
    
    // Sidebar close karo
    if (toggleSidebar) {
      toggleSidebar();
    }
  };

  // Token expiration handler bhi fix karo
  useEffect(() => {
    const errors = [
      dataCasino?.error,
      dataSports?.error, 
      dataMostPopularIntCasino?.error
    ];
    
    if (errors.some(error => 
      error === "Token has expired" || error === "Invalid token"
    )) {
      // console.log("Token expired, auto logout");
      handleLogout();
    }
  }, [dataCasino, dataSports, dataMostPopularIntCasino]);
  const menuItems = [
    // { path: "/dashboard", id: "homemobile", label: "HOME" },
    { path: "/inplay", id: "inplaymobile", label: "IN PLAY" },
    { path: "/rules", id: "rulemobile", label: "RULES" },
    { path: "/ledger", id: "ledgermobile", label: "LEDGER" },
    { path: "/change-password", id: "pwdmobile", label: "PASSWORD" },
    { path: "/casino", id: "gamemobile2", label: "GAMES" },
    { path: "/setting", id: "settingmobile", label: "SETTINGS" },
    { path: "/tournament", id: "tournamentmobile", label: "TOURNAMENT" },
    // { path: "/upcomming-matches", id: "upcomingmobile", label: "UPCOMING" },
     { path: "/logs", id: "tournamentmobile", label: "Logs" },
     { path: "/reports/account-statement", id: "tournamentmobile", label: "STATEMENT" },
     { path: "/reports/profit-loss", id: "tournamentmobile", label: "Profit Loss" },
     { path: "/bet-history", id: "tournamentmobile", label: "Bet History" },
     { path: "/reports/login-history", id: "tournamentmobile", label: "Login History" },
     { path: "/reports/password-history", id: "tournamentmobile", label: "Password History" },
    // { path: "/casino-list", id: "gamemobile2", label: "LIVE CASINO" },       
  ];

  return (
    <>
      {/* Sidebar Overlay */}
      {isOpen && (
        <div className="sidebar-overlay" onClick={toggleSidebar}></div>
      )}
      {/* Sidebar */}
      <div className={`sidebar  ${isOpen ? "open " : ""}`}>
        <button className="close-btn" onClick={toggleSidebar}>✖</button>
        
        <ul data-menu="main" className="sidebarMenu">
          {menuItems.map((item) => (
            <li key={item.path} className="menu__item">
              <Link
                to={item.path}
                id={item.id}
                className={`menu__link ${
                  location.pathname === item.path ? "active-page" : ""
                }`}
                onClick={toggleSidebar}
              >
                {item.label}
              </Link>
            </li>
          ))}
          
          {/* Dropdown Sections */}
          {/* {dataMostPopularIntCasino?.gameList?.length > 0 && (
            <li className="menu__item">
              <Dropdown
                name={"Popular Games"}
                gamelist={dataMostPopularIntCasino?.gameList}
                dropdownOpen={true}
                onItemClick={toggleSidebar}
              />
            </li>
          )} */}
          
          {/* {dataCasino?.casinoGames?.length > 0 && (
            <li className="menu__item">
              <Dropdown
                name={"Our Casino"}
                gamelist={dataCasino?.casinoGames?.map((item) => item?.casinogame)}
                dropdownOpen={false}
                onItemClick={toggleSidebar}
              />
            </li>
          )} */}
          
          {/* <li className="menu__item">
            <Dropdown
              name={"All Sports"}
              gamelist={dataSports?.sportSetting
                ?.map((item) => item?.sport)
                .slice(0, 3)}
              dropdownOpen={true}
              onItemClick={toggleSidebar}
            />
          </li> */}

          {/* Logout Button */}
          <li className="menu__item">
            <button className="menu__link logout-btn" onClick={handleLogout}>
              LOGOUT
            </button>
          </li>
        </ul>
      </div>
    </>
  );
};

export default Sidebar;


// import React, { useEffect, useMemo, useState } from "react";
// import Dropdown from "./Dropdown";
// import { useCookies } from "react-cookie";
// import { useQuery } from "react-query";
// import { Link, useNavigate, useLocation } from "react-router-dom";
// import { getSportsList } from "../helpers/sportslist";
// import { decodedTokenData, signout } from "../helpers/auth";
// import { getCasinoGamesList } from "../helpers/casino";
// import { getMostPopularIntCasinoGamesList } from "../helpers/intcasino";
// import useWhiteListData from "../hook/useWhiteListData";

// const Sidebar = ({isOpen,toggleSidebar}) => {
//   const [cookies, setCookie, removeCookie] = useCookies(["user"]);
//   const [isSidebarOpen, setIsSidebarOpen] = useState(false);
//   const navigate = useNavigate();
//   const location = useLocation();

//   // Decode token safely
//   const { userId } = cookies.user ? decodedTokenData(cookies) || {} : {};

//   // website settings
//   const { baseUrl, whiteListData, isLoading, error } = useWhiteListData();

//   // Fetch sports list
//   const {
//     isLoading: isLoadingSports,
//     data: dataSports,
//     refetch: refetchSports,
//   } = useQuery(["sportslist", cookies], () => getSportsList(cookies), {
//     enabled: !!cookies,
//     keepPreviousData: true,
//     refetchOnWindowFocus: false,
//     refetchIntervalInBackground: false,
//     onError: (error) => {
//       if (
//         error?.message === "Token has expired" ||
//         error?.message === "Invalid token"
//       ) {
//         signout(removeCookie, () => {
//           navigate("/sign-in");
//         });
//       }
//     },
//   });

//   // Fetch casino games
//   const {
//     isLoading: isLoadingCasino,
//     data: dataCasino,
//     refetch: refetchCasino,
//   } = useQuery(["casinogames", cookies], () => getCasinoGamesList(cookies), {
//     enabled: !!cookies,
//     keepPreviousData: true,
//     refetchOnWindowFocus: false,
//     refetchIntervalInBackground: false,
//     onError: (error) => {
//       if (
//         error?.message === "Token has expired" ||
//         error?.message === "Invalid token"
//       ) {
//         signout(removeCookie, () => {
//           navigate("/sign-in");
//         });
//       }
//     },
//   });

//   // Fetch int-casino games list
//   const {
//     isLoading: isLoadingMostPopularIntCasino,
//     data: dataMostPopularIntCasino,
//     refetch: refetchMostPopularIntCasino,
//   } = useQuery(
//     [
//       "mostpopularintcasino",
//       {
//         cookies: JSON.stringify(cookies),
//       },
//     ],
//     () => getMostPopularIntCasinoGamesList(cookies, 50),
//     {
//       enabled:
//         !!whiteListData?.whiteListData?.isDomainWhiteListedForIntCasinoGames,
//       keepPreviousData: true,
//       refetchOnWindowFocus: false,
//       refetchIntervalInBackground: false,
//       onError: (error) => {
//         if (
//           error?.message === "Token has expired" ||
//           error?.message === "Invalid token"
//         ) {
//           signout(removeCookie, () => {
//             navigate("/sign-in");
//           });
//         }
//       },
//     }
//   );

//   // Handle token expiration and signout
//   useEffect(() => {
//     if (
//       dataCasino?.error === "Token has expired" ||
//       dataCasino?.error === "Invalid token" ||
//       dataMostPopularIntCasino?.error === "Token has expired" ||
//       dataMostPopularIntCasino?.error === "Invalid token" ||
//       dataSports?.error === "Token has expired" ||
//       dataSports?.error === "Invalid token"
//     ) {
//       signout(userId, removeCookie, () => {
//         navigate("/sign-in");
//       });
//     }
//   }, [
//     dataCasino,
//     dataSports,
//     dataMostPopularIntCasino,
//     userId,
//     removeCookie,
//     navigate,
//   ]);

 
//   const closeSidebar = () => {
//     setIsSidebarOpen(false);
//   };

//   const handleLogout = () => {
//     signout(removeCookie, () => {
//       navigate("/sign-in");
//     });
//   };

//   const menuItems = [
//     { path: "/home", id: "homemobile", label: "HOME" },
//     { path: "/inplay", id: "inplaymobile", label: "IN PLAY" },
//     { path: "/tournament", id: "tournamentmobile", label: "TOURNAMENT" },
//     { path: "/upcomingMatches", id: "upcomingmobile", label: "UPCOMING" },
//     { path: "/rules", id: "rulemobile", label: "RULES" },
//     { path: "/ledger", id: "ledgermobile", label: "LEDGER" },
//     { path: "/change-password", id: "pwdmobile", label: "PASSWORD" },
//     { path: "/casino", id: "gamemobile2", label: "LIVE CASINO" },
//     { path: "/settings", id: "settingmobile", label: "SETTINGS" },
//   ];

//   return (
//     <>
//       {/* Sidebar Toggle Button (Mobile) */}
//       {/* <button 
//         className="sidebar-toggle-btn"
//         onClick={toggleSidebar}
//       >
//         ☰
//       </button> */}

//       {/* Sidebar Overlay */}
//       {/* {isSidebarOpen && (
//         <div className="sidebar-overlay" onClick={closeSidebar}></div>
//       )} */}

//       {/* Sidebar */}
//       <div className={`sidebar ${isOpen ? "open" : ""}`}>
//         <button className="close-btn" onClick={toggleSidebar}>
//           ✖
//         </button>
        
//         <ul data-menu="main" className="sidebarMenu">
//           {menuItems.map((item) => (
//             <li key={item.path} className="menu__item">
//               <Link
//                 to={item.path}
//                 id={item.id}
//                 className={`menu__link ${
//                   location.pathname === item.path ? "active-page" : ""
//                 }`}
//                 onClick={closeSidebar}
//               >
//                 {item.label}
//               </Link>
//             </li>
//           ))}
          
//           {/* Dropdown Sections */}
//           {dataMostPopularIntCasino?.gameList?.length > 0 && (
//             <li className="menu__item">
//               <Dropdown
//                 name={"Popular Games"}
//                 gamelist={dataMostPopularIntCasino?.gameList}
//                 dropdownOpen={true}
//                 onItemClick={closeSidebar}
//               />
//             </li>
//           )}
          
//           {dataCasino?.casinoGames?.length > 0 && (
//             <li className="menu__item">
//               <Dropdown
//                 name={"Our Casino"}
//                 gamelist={dataCasino?.casinoGames?.map((item) => item?.casinogame)}
//                 dropdownOpen={false}
//                 onItemClick={closeSidebar}
//               />
//             </li>
//           )}
          
//           <li className="menu__item">
//             <Dropdown
//               name={"All Sports"}
//               gamelist={dataSports?.sportSetting
//                 ?.map((item) => item?.sport)
//                 .slice(0, 3)}
//               dropdownOpen={true}
//               onItemClick={closeSidebar}
//             />
//           </li>

//           {/* Logout Button */}
//           <li className="menu__item">
//             <button className="menu__link logout-btn" onClick={handleLogout}>
//               LOGOUT
//             </button>
//           </li>
//         </ul>

//       </div>

//       <style jsx>{`
//         /* Sidebar Toggle Button */
//         .sidebar-toggle-btn {
//           position: fixed;
//           top: 15px;
//           left: 15px;
//           z-index: 1000;
//           background: #333;
//           color: white;
//           border: none;
//           padding: 10px 15px;
//           border-radius: 4px;
//           cursor: pointer;
//           font-size: 18px;
//         }

//         /* Sidebar Overlay */
//         .sidebar-overlay {
//           position: fixed;
//           top: 0;
//           left: 0;
//           width: 100%;
//           height: 100%;
//           background: rgba(0, 0, 0, 0.5);
//           z-index: 998;
//         }

//         /* Sidebar Styles */
//         .sidebar {
//           position: fixed;
//           top: 0;
//           left: -300px;
//           width: 280px;
//           height: 100%;
//           background: #1a1a1a;
//           transition: left 0.3s ease;
//           z-index: 999;
//           overflow-y: auto;
//           box-shadow: 2px 0 10px rgba(0, 0, 0, 0.3);
//         }

//         .sidebar.open {
//           left: 0;
//         }

//         .close-btn {
//           position: absolute;
//           top: 15px;
//           right: 15px;
//           background: none;
//           border: none;
//           color: white;
//           font-size: 20px;
//           cursor: pointer;
//           padding: 5px;
//           z-index: 1001;
//         }

//         .sidebarMenu {
//           list-style: none;
//           padding: 60px 0 20px 0;
//           margin: 0;
//         }

//         .menu__item {
//           border-bottom: 1px solid #333;
//         }

//         .menu__link {
//           display: block;
//           padding: 15px 20px;
//           color: #ccc;
//           text-decoration: none;
//           transition: all 0.3s ease;
//           font-weight: 500;
//           text-transform: uppercase;
//           font-size: 14px;
//           border: none;
//           background: none;
//           width: 100%;
//           text-align: left;
//           cursor: pointer;
//         }

//         .menu__link:hover {
//           background: #333;
//           color: white;
//         }

//         .menu__link.active-page {
//           background: #007bff;
//           color: white;
//         }

//         .logout-btn {
//           color: #ff6b6b;
//         }

//         .logout-btn:hover {
//           background: #ff6b6b;
//           color: white;
//         }

//         /* Responsive Design */
//         @media (min-width: 768px) {
//           .sidebar-toggle-btn {
//             display: none;
//           }
          
//           .sidebar {
//             position: relative;
//             left: 0;
//             width: 100%;
//             height: auto;
//             background: #2a2a2a;
//           }
          
//           .close-btn {
//             display: none;
//           }
          
//           .sidebarMenu {
//             padding: 20px 0;
//             display: flex;
//             flex-direction: column;
//           }
//         }

//         @media (max-width: 767px) {
//           .sidebar {
//             width: 280px;
//           }
//         }
//       `}</style>
//     </>
//   );
// };

// export default Sidebar;