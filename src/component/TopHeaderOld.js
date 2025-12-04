import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
import HouseIcon from "@mui/icons-material/House";
import deposit from "../assets/deposit-icon.webp";
import withdrawal from "../assets/withdrawal-icon.webp";
import ZoomInIcon from "@mui/icons-material/ZoomIn";
import ZoomOutIcon from "@mui/icons-material/ZoomOut";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { Link, useNavigate } from "react-router-dom";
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
import {
  getSearchBasedData,
  getSingleGameLaunchUrl,
} from "../helpers/intcasino";
import IntCasinoInfoPopup from "../PopUps/IntCasinoInfoPopup";
import ErrorPopup from "../PopUps/ErrorPopup";
import cricketBall from "../assets/Cricket_ball.svg";
import { set } from "lodash";
import { initSocket } from "../utils/socketClient";

// Search Input PlaceHolders
const searchInputPlaceholders = [
  " Search here...",
  " Type to find...",
  " Search Casino Games...",
  " Search Aviator...",
  " Search Baccarat...",
  " Enter keywords...",
  " Start searching...",
];

const TopHeader = () => {
  const [cookies, setCookie, removeCookie] = useCookies(["user"]);

  const queryClient = useQueryClient();
  const {
    PersonalDetails,
    AccountDetails,
    userId,
    IpAddress,
    __type: userType,
  } = decodedTokenData(cookies) || {};

  const [displayMenu, setDisplayMenu] = useState(false);
  const [buttonValue, setButtonValue] = useState(false);

  // Search Functionality
  const [search, setSearch] = useState(false);

  // Search Input Ref
  const searchInputRefs = useRef({});

  const [changPassPop, setChangPassPop] = useState(
    PersonalDetails?.idIsActive ? false : true
  );
  const closeRef = useRef();

  const navigate = useNavigate();

  // Custom hook for white list data
  const { baseUrl, whiteListData, error } = useWhiteListData();

  // handle click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!closeRef.current?.contains(event.target)) {
        setDisplayMenu(false);
      }
    };

    document.addEventListener("click", handleClickOutside);

    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);

  const handlerSignOut = () => {
    signout(userId, removeCookie, () => {
      navigate("/sign-in");
      return null;
    });
  };

  // My Balance State
  const [Balance, setBalance] = useState(null);

  // My Exposure State
  const [Exposure, setExposure] = useState(null);

  // MY BALANCE API
  const {
    isLoading: isLoadingBalance,
    data: dataBalance,
    refetch: refetchBalance,
  } = useQuery(["myBalance", { cookies }], () => getMyBalance(cookies), {
    onSuccess: (data) => {
      if (data?.Balance !== undefined) {
        setBalance(data.Balance); // Only set if Balance is available
      }
    },
    // Add an additional check to refetch if cookies change or if data is invalid
    enabled: !!cookies, // Ensures the query only runs when cookies are valid
    refetchOnWindowFocus: false,
  });

  // MY EXPOSURE API
  const {
    isLoading: isLoadingExposure,
    data: dataExposure,
    refetch: refetchExposure,
  } = useQuery(["myExposure", { cookies }], () => getMyExposure(cookies), {
    onSuccess: (data) => {
      if (data?.Exposure !== undefined) {
        setExposure(data.Exposure); // Only set if Exposure is available
      }
    },
    enabled: !!cookies, // Ensures the query only runs when cookies are valid
    refetchOnWindowFocus: false,
  });

  if (
    dataBalance?.error === "Token has expired" ||
    dataBalance?.error === "Invalid token" ||
    dataBalance?.error === "No User Found"
  ) {
    signout(userId, removeCookie, () => {
      navigate("/sign-in");
      return null;
    });
  }

  // memoize socket
  const socket = useMemo(() => initSocket(userId), [userId]);

  // SOCKET OPERATIONS EFFECT
  useEffect(() => {
    if (!userId || !socket) return;

    // register listeners...
    socket.on(`recievechips${userId}`, (data) => {
      setBalance(data?.Balance);
    });

    socket.on(`updatechips${userId}`, (data) => {
      setBalance((prevBalance) => prevBalance + Number(data.Balance));

      // Invalidate queries to ensure the latest data is fetched
      queryClient.invalidateQueries({
        queryKey: ["myCurrentBets"],
        exact: false,
      });

      // Invalidate queries to ensure the latest data is fetched
      queryClient.invalidateQueries({
        queryKey: ["getMySportBetHistory"],
        exact: false,
      });
    });

    socket.on(`exposure${userId}`, (data) => {
      setExposure(data?.Exposure);
    });

    socket.on(`updateExposure${userId}`, (data) => {
      setExposure((prevBalance) => prevBalance + Number(data.Exposure));
    });

    // Get the leaveOldSignIn event  if any one else logged in with this id --------------------------------
    socket.on(`leaveOldSignIn${userId}`, (data) => {
      if (data.success) {
        signout(userId, removeCookie, () => {
          navigate("/sign-in");
          return null;
        });
      }
    });

    // Emit to server to broadcast to others for login status change  ------------------------------
    socket.emit("userLoginStatus", {
      event: `userLoginStatus`,
      data: {
        success: true,
        userId: userId,
        status: "Online",
        message: "Sign-In Detected",
      },
    });

    // Emit to server to broadcast to others
    socket.emit("requestLoginBroadcast", {
      event: `leaveOldSignIn${userId}`,
      data: {
        success: true,
        message: "New Login Detected",
      },
    });

    // ✅ define handlers so we can clean them up later
    const handleOnline = () => {
      socket.emit("requestLoginBroadcast", {
        event: `leaveOldSignIn${userId}`,
        data: { success: true, message: "New Login Detected" },
      });
    };

    const handleVisibilityChange = () => {
      socket.emit("userLoginStatus", {
        event: "userLoginStatus",
        data: {
          success: true,
          userId,
          status: document.visibilityState === "visible" ? "Online" : "Offline",
          message:
            document.visibilityState === "visible"
              ? "Sign-In Detected"
              : "Offline Detected",
        },
      });
    };

    // ✅ attach listeners
    window.addEventListener("online", handleOnline);
    window.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      socket.off(`recievechips${userId}`);
      socket.off(`updatechips${userId}`);
      socket.off(`exposure${userId}`);
      socket.off(`updateExposure${userId}`);
      socket.off(`leaveOldSignIn${userId}`);

      // remove listeners -------------------->>>>>>>>>>>>>
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [userId, removeCookie, navigate]);

  // for all banners  ---------->>>>>>>>>>>>>
  const [bannerPopup, setBannerPopup] = useState(false);

  const { isLoading, data: banners } = useQuery(
    ["openingBanner", cookies],
    async () => {
      const fetchData = await getOpeningBanner(cookies);

      if (fetchData?.banners?.length > 0) {
        setBannerPopup(true);
      }

      return fetchData;
    }
  );

  // ALL RULES POPUP STATE ----------------
  const [showRulesPopup, setShowRulesPopup] = useState(false);

  // SHOW DEPOSIT/WITHDRAW ----------------
  const { AccessPermissions } = usePermissions();

  // Get Active List Of Sports Allowed  --------------------------------
  const { data: data1 } = useQuery(["sportslist", { cookies }], () =>
    getSportsList(cookies)
  );

  // SEARCH CONTEXT ----------------------------
  const { universalSearch, setUniversalSearch } = useContext(SearchUseContext);

  // AUTO CHANGING SEARCH PLACEHOLDER --------------------------------

  // Search Input PlaceHolders State
  const [placeholder, setPlaceholder] = useState(searchInputPlaceholders[0]);

  useEffect(() => {
    const interval = setInterval(() => {
      setPlaceholder((prev) => {
        const nextIndex =
          (searchInputPlaceholders.indexOf(prev) + 1) %
          searchInputPlaceholders.length;
        return searchInputPlaceholders[nextIndex];
      });
    }, 2000); // Change every second

    return () => clearInterval(interval);
  }, [search]);

  // FOCUS ON SEARCH INPUT WHEN SEARCH IS TRUE ------------------------
  useEffect(() => {
    if (search) {
      Object.values(searchInputRefs.current).forEach((input) => {
        input?.focus();
      });
    }
  }, [search]);

  // Fetch data based on search term
  const { isLoading: isLoadingSearch, data: searchBasedData } = useQuery(
    ["inputSearchBasedData", universalSearch],
    () => getSearchBasedData(cookies, universalSearch),
    {
      enabled: !!universalSearch && universalSearch.length >= 3, // Fetch only if universalSearch exist
      refetchOnWindowFocus: false, // Disable refetch on window focus
      refetchOnMount: false, // Disable refetch on mount
      keepPreviousData: true, // Keep previous data while loading new data
      refetchIntervalInBackground: false,
    }
  );

  // Handle Int. Casino Game Click  -------------------------------->>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
  const handleIntCasinoGameClick = async (e, gameId) => {
    e.preventDefault(); // Prevent the default link behavior

    if (!gameId) return;

    // Detect if the user is on mobile or desktop using screen width
    const userScreenType = window.innerWidth <= 768 ? "mobile" : "desktop";

    try {
      const proceed = await IntCasinoInfoPopup("(₹ 1 = 1 Point)");

      if (!proceed) return; // Stop if the popup was closed

      const data = await getSingleGameLaunchUrl(
        cookies,
        gameId,
        userScreenType
      );

      if (data?.success) {
        setUniversalSearch(null); // Clear the search input field
        setSearch(false); // Close the search input box

        // ✅ Programmatic navigation with state
        navigate(
          `/int-casino-game/${gameId}?url=${encodeURIComponent(
            data.gameLaunchUrl
          )}`
        );
      } else if (data?.success == false) {
        ErrorPopup(data?.message || data?.error, 3000);
      } else {
        ErrorPopup("Unable To Open This Game !!! Contact ID Provider", 3000);
      }
    } catch (error) {
      ErrorPopup(error.message, 3000);
    }
  };

  return (
    <div className="w-full bg-primaryBackground text-white p-[10px_8px] lg:p-[10px_18px] select-none">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-1 justify-center cursor-pointer">
          <div className="lg:hidden text-3xl lg:text-3xl">
            <HouseIcon fontSize="inherit" onClick={() => navigate("/")} />
          </div>
          <Link to={"/"}>
            <img
              src={
                whiteListData?.success
                  ? `https://${import.meta.env.VITE_S3_BUCKET_NAME}.s3.${
                      import.meta.env.VITE_AWS_REGION
                    }.amazonaws.com/${whiteListData?.whiteListData?.Logo}`
                  : null
              }
              loading="lazy"
              alt="logo"
              className="w-[110px] lg:min-w-[168px] transition-all"
            />
          </Link>
        </div>
        {PersonalDetails?.idIsActive == true &&
        bannerPopup &&
        !cookies?.hasPopupBeenShown ? (
          <BannerPopup banners={banners} setBannerPopup={setBannerPopup} />
        ) : null}

        <div className="flex gap-2 lg:gap-8 items-end lg:items-center">
          {AccessPermissions?.featureAccessPermissions?.depositWithdrawl && (
            <div className="hidden md:block">
              <div className="flex gap-4">
                <Link to={"/deposit"}>
                  <button className="px-4 py-1 rounded-md border border-white greengradient">
                    <img
                      src={deposit}
                      className="mr-2 w-[22px] h-[22px] inline-block object-contain"
                      style={{ filter: "invert(1)" }}
                    />
                    DEPOSIT
                  </button>
                </Link>
                <Link to={"/withdrawal"}>
                  <button className="px-4 py-1 rounded-md border border-white redgradient">
                    <img
                      src={withdrawal}
                      className="mr-2 w-[22px] h-[22px] inline-block object-contain"
                      style={{ filter: "invert(1)" }}
                    />
                    WITHDRAW
                  </button>
                </Link>
              </div>
            </div>
          )}

          <div className="flex justify-center items-center relative">
            <input
              ref={(el) => (searchInputRefs.current["desktop"] = el)}
              onChange={(e) => setUniversalSearch(e.target.value)}
              value={universalSearch || ""}
              type="text"
              className={`hidden lg:block transition-all duration-500 focus:outline-none focus:ring-0 focus:border-transparent 
               active:outline-none active:ring-0 active:border-transparent ease-in-out border border-gray-300 px-2 py-1 
            ${
              search
                ? "w-[280px] opacity-100"
                : "w-0 opacity-0  pointer-events-none"
            } 
            bg-white text-black overflow-hidden`}
              placeholder={placeholder}
            />
            {universalSearch && (
              <div class="absolute top-full left-0 min-w-[280px] bg-white text-black flex flex-wrap p-1 z-[2] mt-1 max-h-[500px] overflow-x-hidden overflow-y-auto shadow-2xl drop-shadow-xl hidden lg:block">
                {isLoadingSearch ? (
                  <span
                    className={`${
                      isLoadingSearch ? "block" : "hidden"
                    } flex-auto w-64 text-center`}
                  >
                    <img
                      src={cricketBall}
                      className="w-7 h-10 animate-spin m-auto"
                    />
                  </span>
                ) : searchBasedData?.data?.length > 0 ? (
                  searchBasedData?.data?.map((item, index) => (
                    <div key={index} className="w-full mb-0.5">
                      <div className="text-white p-1 bg-primaryBackground w-full text-sm mb-0.5">
                        {item?.category?.toUpperCase()}
                      </div>

                      {item?.games?.length > 0 &&
                        item?.games?.map((game, gameIndex) => (
                          <a
                            href="#"
                            onClick={(e) =>
                              handleIntCasinoGameClick(e, game.id)
                            }
                            className="text-black w-full text-sm flex hover:bg-secondaryBackground hover:text-white"
                            key={game.id}
                          >
                            <img
                              src={`https://ik.imagekit.io/0y8ndf2ljw/${encodeURIComponent(
                                game?.images?.find(
                                  (key) => key.type === "logo-round"
                                )?.url
                              )}?tr=w-300,h-300`}
                              alt={game?.name}
                              loading="eager"
                              className={`w-12 h-12 object-cover rounded-b-lg`}
                            />
                            <h1 className="font-extrabold tracking-tight text-[10px] md:text-sm uppercase text-start w-full px-2 py-1 m-auto">
                              {game?.name}
                            </h1>
                          </a>
                        ))}
                    </div>
                  ))
                ) : null}
              </div>
            )}
            <div className="text-lg hidden lg:block cursor-pointer">
              {search ? (
                <ZoomOutIcon
                  onClick={() => {
                    return setUniversalSearch(false), setSearch(!search);
                  }}
                  fontSize="medium"
                />
              ) : (
                <ZoomInIcon
                  onClick={() => {
                    return setUniversalSearch(false), setSearch(!search);
                  }}
                  fontSize="medium"
                />
              )}
              <span
                className="ml-2 font-medium"
                onClick={() => setShowRulesPopup(!showRulesPopup)}
              >
                Rules
              </span>
              {showRulesPopup && (
                <div className="fixed top-0 left-0 bg-black md:w-full z-50 h-full bg-opacity-60 md:bg-opacity-80 w-full">
                  <div className="w-[90%] m-auto md:h-fit md:mx-auto">
                    <AllRulesPopup
                      showRulesPopup={showRulesPopup}
                      setShowRulesPopup={setShowRulesPopup}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="text-sm lg:text-lg">
            <p className="hidden md:block">
              Balance:
              <span className="font-bold">
                {isLoadingBalance
                  ? "Loading..."
                  : (Balance + Exposure)?.toFixed(0)}
              </span>
            </p>
            <p className="hidden md:block">
              Exp:
              <span className="font-bold">
                {isLoadingExposure ? "Loading..." : Exposure?.toFixed(0)}
              </span>
            </p>
          </div>

          <div className="relative" ref={closeRef}>
            <div className="flex gap-2 md:hidden justify-center px-2">
              <p className="text-sm text-center">
                Exp:
                <span className="font-bold">
                  {isLoadingExposure ? "Loading..." : Exposure?.toFixed(0)}
                </span>
              </p>
              <p className="text-sm text-center">
                Balance:
                <span className="font-bold">
                  {isLoadingBalance
                    ? "Loading..."
                    : (Balance + Exposure)?.toFixed(0)}
                </span>
              </p>
            </div>
            <div
              className="cursor-pointer text-sm lg:text-lg text-end"
              onClick={() => setDisplayMenu(!displayMenu)}
            >
              <span>{PersonalDetails?.userName}</span>
              <KeyboardArrowDownIcon />
            </div>

            {/* // for checking first time login */}
            {PersonalDetails?.idIsActive == false ? (
              <div className="absolute z-30 top-6 right-8 bg-white text-black p-[10px_20px] shadow-lg rounded-lg">
                <ul className="whitespace-nowrap flex flex-col gap-2">
                  <li
                    onClick={() => setButtonValue(!buttonValue)}
                    className="hover:underline cursor-pointer font-normal hover:text-black"
                  >
                    Set Button Values
                  </li>
                  {buttonValue && (
                    <div className="fixed top-0 left-0 bg-gray-800 md:bg-black md:w-screen z-50  h-full md:bg-opacity-80 w-full	md:overflow-scroll ">
                      <div className="w-full md:w-fit md:h-fit  md:mx-auto">
                        <SetButtonValuePop
                          buttonValue={buttonValue}
                          setButtonValue={setButtonValue}
                        />
                      </div>
                    </div>
                  )}
                  {userType != "DemoClient" && (
                    <li
                      onClick={() => setChangPassPop(!changPassPop)}
                      className="hover:underline cursor-pointer font-normal hover:text-black"
                    >
                      Change Password
                    </li>
                  )}
                  {changPassPop && (
                    <div className="fixed top-0 left-0 bg-black md:w-full z-50 h-full bg-opacity-60 md:bg-opacity-80 w-full">
                      <div className="w-[90%] m-auto md:h-fit md:mx-auto">
                        <ChangePasswordPopup
                          changPassPop={changPassPop}
                          setChangPassPop={setChangPassPop}
                        />
                      </div>
                    </div>
                  )}

                  <li
                    onClick={handlerSignOut}
                    className="hover:underline cursor-pointer font-semibold text-red-600 hover:text-red-700"
                  >
                    Log-Out <i class="ri-logout-box-r-line ml-1"></i>
                  </li>
                </ul>
              </div>
            ) : displayMenu ? (
              <div className="absolute z-30 top:10 md:top-6 right-4 md:right-8 bg-white text-black p-[10px_20px] shadow-lg rounded-lg">
                {/* // after changing password future login's */}
                <ul className="whitespace-nowrap flex flex-col gap-2">
                  <li
                    onClick={() => setDisplayMenu(!displayMenu)}
                    className="hover:underline cursor-pointer font-normal hover:text-black"
                  >
                    <Link to={"/reports/account-statement"}>
                      Account Statement
                    </Link>
                  </li>
                  <li
                    onClick={() => setDisplayMenu(!displayMenu)}
                    className="hover:underline cursor-pointer font-normal hover:text-black"
                  >
                    <Link to={"/reports/profit-loss"}>Profit Loss Report</Link>
                  </li>
                  <li
                    onClick={() => setDisplayMenu(!displayMenu)}
                    className="hover:underline cursor-pointer font-normal hover:text-black"
                  >
                    <Link to={"/reports/bet-history"}>Bet History</Link>
                  </li>
                  <li
                    onClick={() => setDisplayMenu(!displayMenu)}
                    className="hover:underline cursor-pointer font-normal hover:text-black"
                  >
                    <Link to={"/reports/current-bet"}>Current Bet</Link>
                  </li>
                  {data1?.sportSetting?.some((doc) =>
                    doc?.sport?.sportName?.includes("casino")
                  ) && (
                    <li
                      onClick={() => setDisplayMenu(!displayMenu)}
                      className="hover:underline cursor-pointer font-normal hover:text-black"
                    >
                      <Link to={"/reports/casino-results"}>Casino Results</Link>
                    </li>
                  )}
                  {/* <li
                    onClick={() => setDisplayMenu(!displayMenu)}
                    className="hover:underline cursor-pointer font-normal hover:text-gray-700"
                  >
                    <Link to={"/reports/unsetteled-bet"}>Unsetteled Bet</Link>
                  </li> */}

                  <li
                    onClick={() => setButtonValue(!buttonValue)}
                    className="hover:underline cursor-pointer font-normal hover:text-black"
                  >
                    Set Button Values
                  </li>
                  {buttonValue && (
                    <div className="fixed top-0 left-0 bg-gray-800 md:bg-black md:w-screen z-50  h-full md:bg-opacity-80 w-full	md:overflow-scroll ">
                      <div className="w-full md:w-fit md:h-fit  md:mx-auto">
                        <SetButtonValuePop
                          buttonValue={buttonValue}
                          setButtonValue={setButtonValue}
                        />
                      </div>
                    </div>
                  )}
                  {userType != "DemoClient" && (
                    <li
                      onClick={() => setChangPassPop(!changPassPop)}
                      className="hover:underline cursor-pointer font-normal hover:text-black"
                    >
                      Change Password
                    </li>
                  )}
                  {changPassPop && (
                    <div className="fixed top-0 left-0 bg-black md:w-full z-50 h-full bg-opacity-60 md:bg-opacity-80 w-full">
                      <div className="w-[90%] m-auto md:h-fit md:mx-auto">
                        <ChangePasswordPopup
                          changPassPop={changPassPop}
                          setChangPassPop={setChangPassPop}
                        />
                      </div>
                    </div>
                  )}
                  <hr className="w-full border-1" />
                  <li
                    onClick={handlerSignOut}
                    className="hover:underline cursor-pointer font-semibold text-red-600 hover:text-red-700"
                  >
                    Log-Out <i class="ri-logout-box-r-line ml-1"></i>
                  </li>
                </ul>
              </div>
            ) : null}
          </div>
        </div>
      </div>

      {AccessPermissions?.featureAccessPermissions?.depositWithdrawl && (
        <div className="w-full md:hidden">
          <div className="text-center flex gap-2 justify-center my-4 mx-2">
            <Link to={"/deposit"} className="w-full">
              <button className="px-2  py-2 rounded-md border border-white w-full greengradient">
                <img
                  src={deposit}
                  className="mr-3 text-white  w-[22px] h-[22px] inline-block object-contain"
                  style={{ filter: "invert(1)" }}
                />
                DEPOSIT
              </button>
            </Link>
            <Link to={"/withdrawal"} className="w-full">
              <button className="px-2 py-2 text-sm rounded-md border border-white w-full redgradient">
                <img
                  src={withdrawal}
                  className="w-[22px] h-[22px] inline-block mr-3 text-white object-contain"
                  style={{ filter: "invert(1)" }}
                />
                WITHDRAW
              </button>
            </Link>
          </div>
        </div>
      )}

      <div className="md:hidden">
        <div className="text-2xl font-semibold normal-case item-center justify-center lg:hidden flex mt-2">
          <div className="flex justify-center items-center relative">
            <input
              ref={(el) => (searchInputRefs.current["mobile"] = el)}
              onChange={(e) => setUniversalSearch(e.target.value)}
              value={universalSearch || ""}
              type="text"
              className={`block lg:hidden transition-all duration-500 focus:outline-none focus:ring-0 focus:border-transparent 
                active:outline-none active:ring-0 active:border-transparent ease-in-out border border-gray-300
              ${
                search
                  ? "w-[200px] opacity-100"
                  : "w-0 opacity-0  pointer-events-none"
              } 
            bg-white text-black overflow-hidden`}
              placeholder={placeholder}
            />
            {universalSearch && (
              <div class="absolute top-full left-0 min-w-[280px] bg-white text-black flex flex-wrap p-1 z-[2] mt-1 max-h-[500px] overflow-x-hidden overflow-y-auto shadow-2xl drop-shadow-xl">
                {isLoadingSearch ? (
                  <span
                    className={`${
                      isLoadingSearch ? "block" : "hidden"
                    } flex-auto w-64 text-center`}
                  >
                    <img
                      src={cricketBall}
                      className="w-7 h-10 animate-spin m-auto"
                    />
                  </span>
                ) : searchBasedData?.data?.length > 0 ? (
                  searchBasedData?.data?.map((item, index) => (
                    <div key={index} className="w-full mb-0.5">
                      <div className="text-white p-1 bg-primaryBackground w-full text-sm mb-0.5">
                        {item?.category?.toUpperCase()}
                      </div>

                      {item?.games?.length > 0 &&
                        item?.games?.map((game, gameIndex) => (
                          <a
                            href="#"
                            onClick={(e) =>
                              handleIntCasinoGameClick(e, game.id)
                            }
                            className="text-black w-full text-sm flex hover:bg-secondaryBackground hover:text-white"
                            key={game.id}
                          >
                            <img
                              src={`https://ik.imagekit.io/0y8ndf2ljw/${encodeURIComponent(
                                game?.images?.find(
                                  (key) => key.type === "logo-round"
                                )?.url
                              )}?tr=w-300,h-300`}
                              alt={game?.name}
                              loading="eager"
                              className={`w-12 h-12 object-cover rounded-b-lg shadow-[0_25px_20px_-20px_rgba(0,0,0,0.99)]`}
                            />
                            <h1 className="font-extrabold tracking-tight text-[10px] md:text-sm uppercase text-start w-full px-2 py-1 m-auto">
                              {game?.name}
                            </h1>
                          </a>
                        ))}
                    </div>
                  ))
                ) : null}
              </div>
            )}
            <div className="text-lg lg:block cursor-pointer m-auto">
              {search ? (
                <ZoomOutIcon
                  onClick={() => {
                    return setUniversalSearch(false), setSearch(!search);
                  }}
                  fontSize="medium"
                />
              ) : (
                <ZoomInIcon
                  onClick={() => {
                    return setUniversalSearch(false), setSearch(!search);
                  }}
                  fontSize="medium"
                />
              )}
            </div>
          </div>
          <span className="text-sm flex justify-center items-center">
            <marquee className="text-sm">
              Take A Chance Embrace The Thrill. Unleash The Excitement With Our{" "}
              {whiteListData?.success
                ? whiteListData?.whiteListData?.CommonName || ""
                : null}{" "}
              Gaming....
            </marquee>
          </span>
        </div>
      </div>
    </div>
  );
};

export default TopHeader;
