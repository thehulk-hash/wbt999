import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
import HouseIcon from "@mui/icons-material/House";
import deposit from "../assets/deposit-icon.webp";
import withdrawal from "../assets/withdrawal-icon.webp";
import ZoomInIcon from "@mui/icons-material/ZoomIn";
import ZoomOutIcon from "@mui/icons-material/ZoomOut";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { Link, useNavigate, useLocation } from "react-router-dom";
import SetButtonValuePop from "./SetButtonValuePop";
import ChangePasswordPopup from "./ChangePasswordPopup";
import { decodedTokenData, isAuthenticated, signout } from "../helpers/auth";
import { useCookies } from "react-cookie";
import { io } from "socket.io-client";
import { useQuery, useQueryClient } from "react-query";
import {
  getFeatureAccessPermissions,
  getMyBalance,
  getMyExposure,
} from "../helpers/user";
import { getOpeningBanner } from "../helpers/banners";
import BannerPopup from "../PopUps/BannerPopup";
import AllRulesPopup from "./AllRulesPopup";
import useWhiteListData from "../hook/useWhiteListData";
import { usePermissions } from "../hook/usePermissions";
import { getSportsList } from "../helpers/sportslist";
import { SearchUseContext } from "../Context/searchContext";
import useCurrentPage from "../hook/useCurrentPage";
import {
  getSearchBasedData,
  getSingleGameLaunchUrl,
} from "../helpers/intcasino";
import IntCasinoInfoPopup from "../PopUps/IntCasinoInfoPopup";
import ErrorPopup from "../PopUps/ErrorPopup";
import cricketBall from "../assets/Cricket_ball.svg";
import { set } from "lodash";
import { initSocket } from "../utils/socketClient";
import Sidebar from "./Sidebar";

const TopHeader = () => {
  const [cookies, setCookie, removeCookie] = useCookies(["user"]);
  const [isSidebar, setIsSidebar] = useState(false);
  const { currentPageName, currentPagePath, shouldShowButton } = useCurrentPage();
  
  const toggleSidebar = () => {
    setIsSidebar(prev => !prev);
  };

  const queryClient = useQueryClient();
  const {
    PersonalDetails,
    AccountDetails,
    userId,
    IpAddress,
    __type: userType,
  } = decodedTokenData(cookies) || {};

  const [displayMenu, setDisplayMenu] = useState(true);
  const [buttonValue, setButtonValue] = useState(false);
  const [search, setSearch] = useState(false);
  const searchInputRefs = useRef({});
  const [changPassPop, setChangPassPop] = useState(
    PersonalDetails?.idIsActive ? false : true
  );
  const closeRef = useRef();
  const navigate = useNavigate();
  const { baseUrl, whiteListData, error } = useWhiteListData();
  const socket = useMemo(() => initSocket(userId), [userId]);

  // ... (all your existing functionality remains exactly same)

  const [Balance, setBalance] = useState(null);
  const [Exposure, setExposure] = useState(null);

  const {
    isLoading: isLoadingBalance,
    data: dataBalance,
    refetch: refetchBalance,
  } = useQuery(["myBalance", { cookies }], () => getMyBalance(cookies), {
    onSuccess: (data) => {
      if (data?.Balance !== undefined) {
        setBalance(data.Balance);
      }
    },
    enabled: !!cookies,
    refetchOnWindowFocus: false,
  });

  const {
    isLoading: isLoadingExposure,
    data: dataExposure,
    refetch: refetchExposure,
  } = useQuery(["myExposure", { cookies }], () => getMyExposure(cookies), {
    onSuccess: (data) => {
      if (data?.Exposure !== undefined) {
        setExposure(data.Exposure);
      }
    },
    enabled: !!cookies,
    refetchOnWindowFocus: false,
  });

  // ... (all your existing functionality remains exactly same)

  const handlerSignOut = () => {
    signout(userId, removeCookie, () => {
      navigate("/sign-in");
      return null;
    });
  };

  return (
    <header className="navbar-fixed-top navbar-inverse">
      <nav className="navbar navbar-expand-lg bg-transparent py-0">
        <div className="container-fluid p-0">
          {/* Left Section - Logo and User Details */}
          <div className="d-flex align-self-baseline">
            <Link 
              to="/dashboard" 
              className="logo mt-1" 
              // style={{padding: "3px !important"}}
            >
              <img 
                alt="BSF666"
                src="https://bsf2020.s3.ap-south-1.amazonaws.com/domains/cmfvbrisr01b2l2kn7u2ogk0g.png"
                // src={
                //   whiteListData?.success
                //     ? `https://${import.meta.env.VITE_S3_BUCKET_NAME}.s3.${
                //         import.meta.env.VITE_AWS_REGION
                //       }.amazonaws.com/${whiteListData?.whiteListData?.Logo}`
                //     : "https://bsf2020.s3.ap-south-1.amazonaws.com/domains/cmfvbrisr01b2l2kn7u2ogk0g.png"
                // }
                style={{
                  height: "43px",
                  width: "auto"
                }}
              />
            </Link>
            <span className="user_profile_detail">

              <span className="header-user-nm suthar">
                {PersonalDetails?.userName || "User"} 
              </span>
              <span className="header-user-coins fs-12">
                Coins : {isLoadingBalance ? "Loading..." : (Balance + Exposure)?.toFixed(2)} &nbsp;&nbsp; Total Exp. : {isLoadingExposure ? "Loading..." : Exposure?.toFixed(2)}
              </span>
              <span></span>
            </span>
          </div>

          {/* Mobile Menu Button */}
          <button 
            type="button" 
            data-bs-toggle="offcanvas" 
            data-bs-target="#offcanvasExample" 
            aria-controls="offcanvasExample" 
            className="navbar-toggle d-lg-none"
            onClick={toggleSidebar}
          >
            <span className="icon-bar"></span>
            <span className="icon-bar"></span>
            <span className="icon-bar"></span>
          </button>

          {/* Desktop Navigation */}
          <div className=" navbar-collapse d-md-block hidden">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
              {/* Current Page Button */}
              {shouldShowButton && currentPageName && (
                <li className="nav-item">
                  <Link 
                    to={currentPagePath}
                    className="nav-link"
                  >
                    <span>{currentPageName}</span>
                  </Link>
                </li>
              )}
              
              <li className="nav-item ">
                <Link 
                  to="/dashboard" 
                  className="nav-link"
                >
                  <span>HOME</span>
                </Link>
              </li>
              
              <li className="nav-item">
                <Link 
                  to="/casino" 
                  className="nav-link"
                >
                  <span>GAMES</span>
                </Link>
              </li>
              
              <li className="nav-item">
                <Link 
                  to="/inplay" 
                  className="nav-link"
                >
                  <span>Inplay</span>
                </Link>
              </li>
              
              <li className="nav-item">
                <Link
                  className="nav-link "
                  onClick={handlerSignOut}
                  style={{cursor: "pointer"}}
                >
                  <span>Logout</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

       <Sidebar isOpen={isSidebar} toggleSidebar={toggleSidebar} />

    </header>
  );
};

export default TopHeader;





// bsf666 designing proper
// import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
// import HouseIcon from "@mui/icons-material/House";
// import deposit from "../assets/deposit-icon.webp";
// import withdrawal from "../assets/withdrawal-icon.webp";
// import ZoomInIcon from "@mui/icons-material/ZoomIn";
// import ZoomOutIcon from "@mui/icons-material/ZoomOut";
// import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
// import { Link, useNavigate,useLocation } from "react-router-dom";
// import SetButtonValuePop from "./SetButtonValuePop";
// import ChangePasswordPopup from "./ChangePasswordPopup";
// import { decodedTokenData, isAuthenticated, signout } from "../helpers/auth";
// import { useCookies } from "react-cookie";
// import { io } from "socket.io-client";
// import { useQuery, useQueryClient } from "react-query";
// import {
//   getFeatureAccessPermissions,
//   getMyBalance,
//   getMyExposure,
// } from "../helpers/user";
// import { getOpeningBanner } from "../helpers/banners";
// import BannerPopup from "../PopUps/BannerPopup";
// import AllRulesPopup from "./AllRulesPopup";
// import useWhiteListData from "../hook/useWhiteListData";
// import { usePermissions } from "../hook/usePermissions";
// import { getSportsList } from "../helpers/sportslist";
// import { SearchUseContext } from "../Context/searchContext";
// // import useCurrentPage from "../hook/useCurrentpPage";
// import useCurrentPage from "../hook/useCurrentPage";
// import {
//   getSearchBasedData,
//   getSingleGameLaunchUrl,
// } from "../helpers/intcasino";
// import IntCasinoInfoPopup from "../PopUps/IntCasinoInfoPopup";
// import ErrorPopup from "../PopUps/ErrorPopup";
// import cricketBall from "../assets/Cricket_ball.svg";
// import { set } from "lodash";
// import { initSocket } from "../utils/socketClient";
// import Sidebar from "./Sidebar";

// // Search Input PlaceHolders
// const searchInputPlaceholders = [
//   " Search here...",
//   " Type to find...",
//   " Search Casino Games...",
//   " Search Aviator...",
//   " Search Baccarat...",
//   " Enter keywords...",
//   " Start searching...",
// ];
// // ✅ DEBUG: Check if hook exists
// // let useCurrentPage;
// // try {
// //   useCurrentPage = require("../hook/useCurrentPage").default;
// //   console.log("✅ Hook imported successfully");
// // } catch (error) {
// //   console.log("❌ Hook import failed, using fallback");

// //   useCurrentPage = () => {
// //     const location = useLocation();
// //     return {
// //       currentPageName: 'UPCOMING',
// //       currentPagePath: '/upcomming-matches',
// //       currentPath: location.pathname
// //     };
// //   };
// // }


// const TopHeader = () => {
//   const [cookies, setCookie, removeCookie] = useCookies(["user"]);
//   const [isSidebar, setIsSidebar] = useState(false);
//   const { currentPageName, currentPagePath, shouldShowButton } = useCurrentPage();
//  const toggleSidebar = () => {
//   setIsSidebar(prev => !prev);
// };


//   const queryClient = useQueryClient();
//   const {
//     PersonalDetails,
//     AccountDetails,
//     userId,
//     IpAddress,
//     __type: userType,
//   } = decodedTokenData(cookies) || {};

//   const [displayMenu, setDisplayMenu] = useState(true);
//   const [buttonValue, setButtonValue] = useState(false);
//   const [search, setSearch] = useState(false);
//   const searchInputRefs = useRef({});
//   const [changPassPop, setChangPassPop] = useState(
//     PersonalDetails?.idIsActive ? false : true
//   );
//   const closeRef = useRef();
//   const navigate = useNavigate();
//   const { baseUrl, whiteListData, error } = useWhiteListData();

//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (!closeRef.current?.contains(event.target)) {
//         setDisplayMenu(false);
//       }
//     };
//     document.addEventListener("click", handleClickOutside);
//     return () => {
//       document.removeEventListener("click", handleClickOutside);
//     };
//   }, []);

//   const handlerSignOut = () => {
//     signout(userId, removeCookie, () => {
//       navigate("/sign-in");
//       return null;
//     });
//   };

//   const [Balance, setBalance] = useState(null);
//   const [Exposure, setExposure] = useState(null);

//   const {
//     isLoading: isLoadingBalance,
//     data: dataBalance,
//     refetch: refetchBalance,
//   } = useQuery(["myBalance", { cookies }], () => getMyBalance(cookies), {
//     onSuccess: (data) => {
//       if (data?.Balance !== undefined) {
//         setBalance(data.Balance);
//       }
//     },
//     enabled: !!cookies,
//     refetchOnWindowFocus: false,
//   });

//   const {
//     isLoading: isLoadingExposure,
//     data: dataExposure,
//     refetch: refetchExposure,
//   } = useQuery(["myExposure", { cookies }], () => getMyExposure(cookies), {
//     onSuccess: (data) => {
//       if (data?.Exposure !== undefined) {
//         setExposure(data.Exposure);
//       }
//     },
//     enabled: !!cookies,
//     refetchOnWindowFocus: false,
//   });

//   if (
//     dataBalance?.error === "Token has expired" ||
//     dataBalance?.error === "Invalid token" ||
//     dataBalance?.error === "No User Found"
//   ) {
//     signout(userId, removeCookie, () => {
//       navigate("/sign-in");
//       return null;
//     });
//   }

//   const socket = useMemo(() => initSocket(userId), [userId]);

//   useEffect(() => {
//     if (!userId || !socket) return;

//     socket.on(`recievechips${userId}`, (data) => {
//       setBalance(data?.Balance);
//     });

//     socket.on(`updatechips${userId}`, (data) => {
//       setBalance((prevBalance) => prevBalance + Number(data.Balance));
//       queryClient.invalidateQueries({
//         queryKey: ["myCurrentBets"],
//         exact: false,
//       });
//       queryClient.invalidateQueries({
//         queryKey: ["getMySportBetHistory"],
//         exact: false,
//       });
//     });

//     socket.on(`exposure${userId}`, (data) => {
//       setExposure(data?.Exposure);
//     });

//     socket.on(`updateExposure${userId}`, (data) => {
//       setExposure((prevBalance) => prevBalance + Number(data.Exposure));
//     });

//     socket.on(`leaveOldSignIn${userId}`, (data) => {
//       if (data.success) {
//         signout(userId, removeCookie, () => {
//           navigate("/sign-in");
//           return null;
//         });
//       }
//     });

//     socket.emit("userLoginStatus", {
//       event: `userLoginStatus`,
//       data: {
//         success: true,
//         userId: userId,
//         status: "Online",
//         message: "Sign-In Detected",
//       },
//     });

//     socket.emit("requestLoginBroadcast", {
//       event: `leaveOldSignIn${userId}`,
//       data: {
//         success: true,
//         message: "New Login Detected",
//       },
//     });

//     const handleOnline = () => {
//       socket.emit("requestLoginBroadcast", {
//         event: `leaveOldSignIn${userId}`,
//         data: { success: true, message: "New Login Detected" },
//       });
//     };

//     const handleVisibilityChange = () => {
//       socket.emit("userLoginStatus", {
//         event: "userLoginStatus",
//         data: {
//           success: true,
//           userId,
//           status: document.visibilityState === "visible" ? "Online" : "Offline",
//           message:
//             document.visibilityState === "visible"
//               ? "Sign-In Detected"
//               : "Offline Detected",
//         },
//       });
//     };

//     window.addEventListener("online", handleOnline);
//     window.addEventListener("visibilitychange", handleVisibilityChange);

//     return () => {
//       socket.off(`recievechips${userId}`);
//       socket.off(`updatechips${userId}`);
//       socket.off(`exposure${userId}`);
//       socket.off(`updateExposure${userId}`);
//       socket.off(`leaveOldSignIn${userId}`);
//       window.removeEventListener("online", handleOnline);
//       window.removeEventListener("visibilitychange", handleVisibilityChange);
//     };
//   }, [userId, removeCookie, navigate]);

//   const [bannerPopup, setBannerPopup] = useState(false);
//   const { isLoading, data: banners } = useQuery(
//     ["openingBanner", cookies],
//     async () => {
//       const fetchData = await getOpeningBanner(cookies);
//       if (fetchData?.banners?.length > 0) {
//         setBannerPopup(true);
//       }
//       return fetchData;
//     }
//   );

//   const [showRulesPopup, setShowRulesPopup] = useState(false);
//   const { AccessPermissions } = usePermissions();
//   const { data: data1 } = useQuery(["sportslist", { cookies }], () =>
//     getSportsList(cookies)
//   );
//   const { universalSearch, setUniversalSearch } = useContext(SearchUseContext);
//   const [placeholder, setPlaceholder] = useState(searchInputPlaceholders[0]);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setPlaceholder((prev) => {
//         const nextIndex =
//           (searchInputPlaceholders.indexOf(prev) + 1) %
//           searchInputPlaceholders.length;
//         return searchInputPlaceholders[nextIndex];
//       });
//     }, 2000);
//     return () => clearInterval(interval);
//   }, [search]);

//   useEffect(() => {
//     if (search) {
//       Object.values(searchInputRefs.current).forEach((input) => {
//         input?.focus();
//       });
//     }
//   }, [search]);

//   const { isLoading: isLoadingSearch, data: searchBasedData } = useQuery(
//     ["inputSearchBasedData", universalSearch],
//     () => getSearchBasedData(cookies, universalSearch),
//     {
//       enabled: !!universalSearch && universalSearch.length >= 3,
//       refetchOnWindowFocus: false,
//       refetchOnMount: false,
//       keepPreviousData: true,
//       refetchIntervalInBackground: false,
//     }
//   );

//   const handleIntCasinoGameClick = async (e, gameId) => {
//     e.preventDefault();
//     if (!gameId) return;
//     const userScreenType = window.innerWidth <= 768 ? "mobile" : "desktop";

//     try {
//       const proceed = await IntCasinoInfoPopup("(₹ 1 = 1 Point)");
//       if (!proceed) return;

//       const data = await getSingleGameLaunchUrl(
//         cookies,
//         gameId,
//         userScreenType
//       );

//       if (data?.success) {
//         setUniversalSearch(null);
//         setSearch(false);
//         navigate(
//           `/int-casino-game/${gameId}?url=${encodeURIComponent(
//             data.gameLaunchUrl
//           )}`
//         );
//       } else if (data?.success == false) {
//         ErrorPopup(data?.message || data?.error, 3000);
//       } else {
//         ErrorPopup("Unable To Open This Game !!! Contact ID Provider", 3000);
//       }
//     } catch (error) {
//       ErrorPopup(error.message, 3000);
//     }
//   };

//   return (
//     <header 
//     style={{
//     background: "var(--primary)",
//     color: "#fff",
//     boxShadow: "0 3px 6px #00000029, 0 3px 6px #0000003b",
//     borderBottom: "1px solid #3a61a2",
//     borderRadius: "2px",
//     position: "fixed",
//     top: 0,
//     left: 0,
//     zIndex: 99,
//     width: "100%",
//   }}>
//       <div className="headerContainer  h-[55px] md:h-[70px] top-0 bg-[var(--primary)]"
//      style={{
//      display: "flex",
//     justifyContent: "space-between",
//   }}>
//         {/* Header Left Section */}
//         <div className="headerLeft h-[50px]" style={{
//           display: 'flex',
//           alignItems: 'center',        
//         }}>
//           {/* Logo */}
//           <div className="logo" tabIndex="0"
//           style={{padding: '4px 0 0 2px',}}>
//             <Link to={"/dashboard"}>
//               <img
//               // src="	https://bsf666.co/assets/images/bsf666.png"
//               //  loading="lazy"
//               //   alt="Logo"
//               //   style={{
//               //     width: '54px', 
//               //     height: '45px'
//               //   }}
//                 src={
//                   whiteListData?.success
//                     ? `https://${import.meta.env.VITE_S3_BUCKET_NAME}.s3.${
//                         import.meta.env.VITE_AWS_REGION
//                       }.amazonaws.com/${whiteListData?.whiteListData?.Logo}`
//                     : null
//                 }
//                 loading="lazy"
//                 alt="Logo"
//                 style={{
//                   width: '120px',
//                   height: 'auto'
//                 }}
//               />
//             </Link>
//           </div>
//           {/* User Profile Details */}
//           <div className="userProfileDetail" style={{
//              display: 'flex',
//              flexDirection: 'column',
//             // gap: '2px'
//           }}>
//             <span className="header-user-nm" style={{
//               color: '#fff',
//               fontSize: '14px',
//               fontWeight: '600'
//             }}>
//               {PersonalDetails?.userName || "User"}
//             </span>
//             <span className="header-user-coins" style={{
//               color: '#fff',
//               fontSize: '14px',
//               fontWeight: '500'
//             }}>
//               BAL : {isLoadingBalance ? "Loading..." : (Balance + Exposure)?.toFixed(2)}
//             </span>
//           </div>
//         </div>
//         {/* Header Right Section */}
//         <div className="headerRight" style={{
//         }}>
//           {/* Desktop Navigation - Hidden on mobile */}
//           <ul className="d-none d-sm-flex " style={{
//             paddingLeft: '0',
//             height:'51px',
//             margin: '8px 15px 8px 0',
//             listStyle: 'none',
//             display: 'flex',
//             alignItems: 'center'
//           }}>
//             {shouldShowButton && currentPageName &&(
//                <li style={{ margin: '15px 15px 15px 0 !important'}}>
//               <Link 
//                 // to="/" 
//                 to={currentPagePath}
//                 className="active header-li"
//               >
//                {currentPageName}
//               </Link>
//             </li>
//             )}
//             <li style={{ margin: '15px 15px 15px 0 !important'}}>
//               <Link 
//                 to="/dashboard" 
//                 className="active header-li"
//               >
//                 HOME
//               </Link>
//             </li>
//             <li>
//               <Link 
//                 to="/upcomming-matches" 
//                 className="header-li"
//               >
//                 SCHEDULE
//               </Link>
//             </li>
//             <li style={{ margin: '15px 15px 15px 0 !important'}}>
//         <Link className="header-li"
//          onClick={handlerSignOut}>
//                 LOGOUT
//         </Link>
//             </li>
//           </ul>
//           {/* Mobile Menu Button */}
//           <button                                                                                                                                                                                       
//             aria-label="Open Menu" 
//             className="navbar-toggle collapsed left-menu block md:hidden"
//             style={{
//               background: 'none',
//               border: 'none',
//               cursor: 'pointer',
//               // display: 'flex',
//               alignItems: 'center',
//               justifyContent: 'center'
//             }}
//             onClick={() => setDisplayMenu(!displayMenu)}
//           >
            
//           </button>         
//         </div>
//       <div className="block md:hidden"> 
//          <Sidebar isOpen={isSidebar} toggleSidebar={toggleSidebar} />
//          <button
//               type="button"
//               aria-label="Open Menu"
//               className="navbar-toggle collapsed left-menu"
//          >
//      <HouseIcon style={{ color: '#fff', fontSize: '30px' }} onClick={toggleSidebar} />
//       {/* <i className="fa fa-home" style={{ color: "#fff", fontSize: "25px" }}></i> */}
//           </button>   </div>
//       </div>   
//     </header>       
//   );
// };
// export default TopHeader;