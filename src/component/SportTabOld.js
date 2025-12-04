import React, { useState, useRef, useEffect, useContext } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useCookies } from "react-cookie";
import { useQuery } from "react-query";
import cricketBall from "../assets/Cricket_ball.svg";
import {
  getCricketMatchesList,
  getSoccerMatchesList,
  getTennisMatchesList,
} from "../helpers/cricket";
import { decodedTokenData, signout } from "../helpers/auth";
import moment from "moment";
import tvIcon from "../assets/smart-tv.png";
import fancyIcon from "../assets/ic_fancy.png";
import cricketBatIcon from "../assets/cricket-bat.png";
import SoccerBallIcon from "../assets/soccer-ball.png";
import ESoccerBallIcon from "../assets/e-football.png";
import TennisBallIcon from "../assets/tennis-ball.png";
import HorseRacingIcon from "../assets/horse-racing.png";
import GreyhoundRacingIcon from "../assets/greyhound.png";
import TableTennisIcon from "../assets/table-tennis.png";
import BasketBallIcon from "../assets/basketball.png";
import BoxingIcon from "../assets/boxing-gloves.png";
import AmericanFootballIcon from "../assets/american-football.png";
import VolleyBallIcon from "../assets/volleyball.png";
import BadmintonIcon from "../assets/badminton.png";
import snookerIcon from "../assets/snooker.png";
import { getCasinoGamesList } from "../helpers/casino";
import CasinoFooterList from "./CasinoFooter";
import CasinoSlider from "./CasinoSlider";
import { isArray } from "lodash";
import { getSportsList } from "../helpers/sportslist";
import {
  getIntCasinoGamesList,
  getSingleGameLaunchUrl,
} from "../helpers/intcasino";
import ErrorPopup from "../PopUps/ErrorPopup";
import IntCasinoInfoPopup from "../PopUps/IntCasinoInfoPopup";
import { SearchUseContext } from "../Context/searchContext";
import SkeletonLoader1 from "../loaders/SkeletonLoader1";
import SkeletonLoader2 from "../loaders/SkeletonLoader2";

const tabs = [
  { name: "Cricket", icon: cricketBatIcon, index: 0 },
  { name: "Football", icon: SoccerBallIcon, index: 1 },
  { name: "Tennis", icon: TennisBallIcon, index: 2 },
  { name: "Casino", icon: TennisBallIcon, index: 3 },
  { name: "Esoccer", icon: ESoccerBallIcon, index: 15 },
  { name: "Horse Racing", icon: HorseRacingIcon, index: 16 },
  { name: "Greyhound Racing", icon: GreyhoundRacingIcon, index: 17 },
  { name: "Table tennis", icon: TableTennisIcon, index: 18 },
  { name: "Basketball", icon: BasketBallIcon, index: 19 },
  { name: "Boxing", icon: BoxingIcon, index: 20 },
  { name: "Mixed Martial Arts", icon: BoxingIcon, index: 21 },
  { name: "American Football", icon: AmericanFootballIcon, index: 22 },
  { name: "Volleyball", icon: VolleyBallIcon, index: 23 },
  { name: "Badminton", icon: BadmintonIcon, index: 24 },
  { name: "Snooker", icon: snookerIcon, index: 25 },
];

const SportTab = ({ showTabs }) => {
  // All Cookies
  const [cookies, setCookie, removeCookie] = useCookies(["user"]);

  // Navigate
  const navigate = useNavigate();

  // State for active tab and API data
  const [activeTab, setActiveTab] = useState(
    showTabs == "Cricket"
      ? 0
      : showTabs == "Soccer"
      ? 1
      : showTabs == "Tennis"
      ? 2
      : showTabs == "Casino"
      ? 3
      : showTabs == "Int. Casino"
      ? 4
      : showTabs == "Slots"
      ? 5
      : showTabs == "Fantasy"
      ? 6
      : showTabs == "Crash"
      ? 7
      : showTabs == "Shooting"
      ? 8
      : showTabs == "TableGames"
      ? 9
      : 0
  );

  // Refs for scrolling and error handling
  const tabsContainerRef = useRef(null);
  const activeTabRef = useRef(null);
  const errorRef = useRef(null); 

  // Fetches data for the initial tab and scrolls when tab changes
  useEffect(() => {
    if (activeTabRef.current) {
      activeTabRef.current.scrollIntoView({
        behavior: "smooth",
        inline: "center",
      });
    }
  }, [activeTab]);

  // Decode token safely
  const { userId } = cookies.user ? decodedTokenData(cookies) || {} : {};

  // FETCH DATA
  const fetchMatchData = async (tab, cookies, page = 1) => {
    switch (tab) {
      case 0:
        return await getCricketMatchesList(cookies);
      case 1:
        return await getSoccerMatchesList(cookies);
      case 2:
        return await getTennisMatchesList(cookies);
      case 3:
        return await getCasinoGamesList(cookies);
      case 4:
        return await getIntCasinoGamesList(
          cookies,
          "LIVECASINO",
          50,
          page,
          "popularity"
        );
      case 5:
        return await getIntCasinoGamesList(
          cookies,
          "SLOT",
          50,
          page,
          "popularity"
        );
      case 6:
        return await getIntCasinoGamesList(
          cookies,
          "INSTANTWIN",
          50,
          page,
          "popularity"
        );
      case 7:
        return await getIntCasinoGamesList(
          cookies,
          "CRASH",
          50,
          page,
          "popularity"
        );
      case 8:
        return await getIntCasinoGamesList(
          cookies,
          "SHOOTING",
          50,
          page,
          "popularity"
        );
      case 9:
        return await getIntCasinoGamesList(
          cookies,
          "TABLEGAME",
          50,
          page,
          "popularity"
        );
      default:
        return [];
    }
  };

  // Get Active List Of Sports Allowed
  const { data: data1 } = useQuery(["sportslist", { cookies }], () =>
    getSportsList(cookies)
  );

  // Handle Int. Casino Configuration -------------------------------->>>>>>>>>>>>>>>>>>>>>>>>>>>>
  const [intGamelist, setIntGameList] = useState({
    gameList: [],
    page: null,
  });

  // Fetch data and handle errors using react-query -------------------------------->>>>>>>>>>>>>>>>
  const {
    isLoading,
    isError,
    data: GameListData,
    refetch,
  } = useQuery(
    ["matches", { cookies, activeTab, page: intGamelist?.page }],
    () => fetchMatchData(activeTab, cookies, intGamelist?.page), // Query function
    {
      keepPreviousData: true, // Keeps previous data while fetching new data
      refetchOnWindowFocus: false,
      refetchInterval:
        activeTab == 0 || activeTab == 1 || activeTab == 2 ? 5000 : false, // Refetch data every 5 seconds
      retry: 3, // Retry on failure 3 times
    }
  );

  // HANDLE DEPOSIT REQUESTS ERROR  -------------------------------->>>>>>>>>>>>>>>>>>>>>>>>>>>
  if (
    GameListData?.error === "Token has expired" ||
    GameListData?.error === "Invalid token"
  ) {
    signout(userId, removeCookie, () => {
      navigate("/sign-in");
      return null;
    });
  }

  // Refetch data when activeTab changes
  useEffect(() => {
    refetch();
  }, [activeTab]);

  // LOAD MORE INT.CASINO GAMES ---------------------------------->>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY; // Current vertical scroll position
      const windowHeight = window.innerHeight; // Viewport height
      const documentHeight = document.documentElement.scrollHeight; // Total document height

      // Preload threshold: Trigger when user is within 20% of the document height from the bottom
      const preloadThreshold = documentHeight * 0.2; // 20% of document height
      const distanceFromBottom =
        documentHeight - (scrollPosition + windowHeight);

      // Check if user is close to the bottom (within preload threshold)
      if (distanceFromBottom <= preloadThreshold) {
        // console.log("Approaching bottom, preloading data...");

        // Fetch more data if page exists and refetch is available
        if (GameListData?.page && refetch) {
          setIntGameList((prevState) => ({
            ...prevState,
            page: GameListData?.page + 1, // Update nextPageLink
          }));
          // Trigger refetch to load more data
          refetch();
        }
      }
    };

    // Attach scroll event listener
    window.addEventListener("scroll", handleScroll);

    // Clean up the event listener on component unmount
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [GameListData, refetch, setIntGameList]); // Dependencies for re-running effect

  // APPENDD NEW INT.CASINO GAME DATA ADDED ------------------------------->>>>>>>>>>>>>>>>>>>>>>>>>
  useEffect(() => {
    if (
      GameListData &&
      activeTab != undefined &&
      activeTab != 0 &&
      activeTab != 1 &&
      activeTab != 2 &&
      activeTab != 3 &&
      activeTab != 15 &&
      activeTab != 16 &&
      activeTab != 17 &&
      activeTab != 18 &&
      activeTab != 19 &&
      activeTab != 20 &&
      activeTab != 21 &&
      activeTab != 22 &&
      activeTab != 23 &&
      activeTab != 24 &&
      activeTab != 25
    ) {
      setIntGameList((prevState) => ({
        ...prevState,
        gameList: [
          ...intGamelist?.gameList,
          ...GameListData?.gameList, // Append new gameList to the previous state
        ],
      }));
    }
  }, [GameListData]);

  // Handle Int. Casino Game Click  -------------------------------->>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
  const [myIntCasinoFilteredGameListData, setMyIntCasinoFilteredGameListData] =
    useState([]);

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

  // Handle Int-Casino Image Loaded ------------------------------------------------
  const [loadedIntImages, setLoadedIntImages] = useState([]);

  const handleIntImageLoad = (index) => {
    setLoadedIntImages((prev) => {
      const updated = [...prev];
      updated[index] = true;
      return updated;
    });
  };

  return (
    <div className="w-full">
      {/* FOR ALL OTHER TABS EXCEPT ALL */}
      {showTabs ? (
        <div className="flex w-full mt-1.5 text-center">
          {(showTabs == "Int. Casino" ||
            showTabs == "Slots" ||
            showTabs == "Fantasy" ||
            showTabs == "Crash" ||
            showTabs == "Shooting" ||
            showTabs == "TableGames") && (
            <div className="w-full">
              <div className="overflow-x-scroll md:overflow-x-hidden no-scrollbar bg-secondaryBackground md:bg-white md:border-b-2 md:border-t-2 md:border-gray-300 shadow-[0_-4px_6px_0px_rgba(0,0,0,0.35)] md:shadow-none">
                <div className="inline-flex divide-x-1" ref={tabsContainerRef}>
                  <button
                    key="ALL"
                    ref={activeTabRef}
                    className={`text-center py-2 px-4 transition duration-300 font-semibold md:font-normal uppercase text-xs md:text-sm  whitespace-nowrap ${
                      myIntCasinoFilteredGameListData?.length < 1
                        ? "bg-primaryBackground md:bg-secondaryBackground text-white"
                        : "text-white md:text-black hover:text-primaryBackground90"
                    }`}
                    onClick={() => setMyIntCasinoFilteredGameListData([])}
                  >
                    ALL
                  </button>
                  {[
                    ...new Map(
                      (intGamelist?.gameList || []).map((doc) => [
                        doc?.provider?.name,
                        doc,
                      ])
                    ).values(),
                  ]?.map((tab, index) => (
                    <button
                      key={index}
                      ref={
                        intGamelist?.gameList?.[0]?.provider?.name ===
                        tab?.provider?.name
                          ? activeTabRef
                          : null
                      }
                      className={`text-center py-2 px-4 transition duration-300 font-semibold md:font-normal uppercase text-xs md:text-sm  whitespace-nowrap ${
                        myIntCasinoFilteredGameListData?.filtereGameList?.[0]
                          ?.provider?.name === tab?.provider?.name
                          ? "bg-primaryBackground md:bg-secondaryBackground text-white"
                          : "text-white md:text-black hover:text-primaryBackground90"
                      }`}
                      onClick={() =>
                        setMyIntCasinoFilteredGameListData((prevState) => ({
                          ...prevState,
                          filtereGameList: (
                            intGamelist?.gameList || []
                          )?.filter(
                            (doc) => doc.provider.name === tab?.provider?.name
                          ),
                        }))
                      }
                    >
                      {tab?.provider?.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
        //  FOR ALL TAB ONLY
        <div className="w-full">
          <div className="overflow-x-scroll md:overflow-x-hidden no-scrollbar bg-secondaryBackground md:bg-white md:border-b-2 md:border-t-2 md:border-gray-300 shadow-[0_-4px_6px_0px_rgba(0,0,0,0.35)] md:shadow-none">
            <div className="inline-flex divide-x-1" ref={tabsContainerRef}>
              {tabs?.map((tab, index) => (
                <button
                  key={index}
                  ref={activeTab === tab?.index ? activeTabRef : null}
                  className={`text-center py-2 px-4 transition duration-300 font-semibold md:font-normal uppercase text-xs md:text-sm  whitespace-nowrap ${
                    activeTab === index
                      ? "bg-primaryBackground md:bg-secondaryBackground text-white"
                      : "text-white md:text-black hover:text-primaryBackground90"
                  }`}
                  onClick={() => setActiveTab(tab?.index)}
                >
                  <span className="md:hidden">
                    <img
                      src={tab?.icon}
                      className="w-5 h-5 m-auto text-white"
                      alt="icon"
                    />
                  </span>
                  {tab?.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="w-full">
        <div>
          {/* For Desktop */} {/* For Cricket Soccer and Tennis only */}
          {(activeTab == 0 || activeTab == 1 || activeTab == 2) && (
            <div className="hidden md:block">
              <div className=" ">
                {isLoading ? (
                  [1, 2, 3, 4, 5, 6, 7, 8].map((_, index) => (
                    <div
                      key={index}
                      className="flex-shrink-0 py-2 px-4 md:py-2 text-white rounded-md text-sm cursor-pointer w-full"
                    >
                      <SkeletonLoader1 />
                    </div>
                  ))
                ) : GameListData && GameListData?.length == 0 ? (
                  <div className="w-full">
                    <table className="w-full">
                      <thead className="w-full">
                        <tr className="w-full border-b">
                          <th className="text-left">Game</th>
                          <th className="text-center"></th>
                          <th className="text-center">1</th>
                          <th className="text-center">X</th>
                          <th className="text-center">2</th>
                        </tr>
                      </thead>
                      <tbody className="w-full">
                        <tr className="text-center items-center h-16">
                          <td colSpan="10">No Records Founds</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                ) : isError ? (
                  <tr className="text-center items-center h-16">
                    <td colSpan="10">Network Error</td>
                  </tr>
                ) : GameListData?.error === "Token has expired" ||
                  GameListData?.error === "Invalid token" ? (
                  signout(userId, removeCookie, () => {
                    navigate("/sign-in");
                    return null;
                  })
                ) : (
                  <div className="w-full">
                    <table className="w-full">
                      <thead className="w-full">
                        <tr className="w-full border-b">
                          <th className="text-left">Game</th>
                          <th className="text-center"></th>
                          <th className="text-center">1</th>
                          <th className="text-center">X</th>
                          <th className="text-center">2</th>
                        </tr>
                      </thead>
                      <tbody className="w-full font-semibold text-sm">
                        {isArray(GameListData) &&
                          GameListData?.map((item, index) => (
                            <tr key={index} className="border-b w-full">
                              <td className="w-full flex items-center text-sm">
                                {/* <Link
                                  to={`/gamedetails/${
                                    activeTab == 0
                                      ? "cricket"
                                      : activeTab == 1
                                      ? "soccer"
                                      : "tennis"
                                  }/${item.eventId}/${
                                    activeTab == 0
                                      ? "4"
                                      : activeTab == 1
                                      ? "1"
                                      : "2" // {0:cricket, 1:soccer, 2:tennis}
                                  }/?isPlayFlag=${encodeURIComponent(
                                    item?.isPlayFlag || item?.matchOdds?.isPlay
                                  )}&eventName=${encodeURIComponent(
                                    item?.eventName
                                  )}&seriesName=${encodeURIComponent(
                                    item?.seriesName
                                  )}&marketId=${encodeURIComponent(
                                    item?.marketId
                                  )}&eventDateOrEventTime=${encodeURIComponent(
                                    item?.eventDate || item?.eventTime
                                  )}`}
                                  state={{
                                    item: item,
                                  }}
                                  className="text-sm font-medium"
                                >
                                  {item?.eventName}
                                </Link> */}
                                <Link 
                                to={`/gamedetails/${getSportName()}/${item.eventId}/${getSportTypeId()}/?isPlayFlag=${encodeURIComponent(
                                item?.isPlayFlag || item?.matchOdds?.isPlay || false
                                )}&eventName=${encodeURIComponent(
                                item?.eventName || item?.matchName || ""
                                )}&seriesName=${encodeURIComponent(
                                item?.seriesName || item?.tournamentName || ""
                                )}&marketId=${encodeURIComponent(
                                item?.marketId || item?.mainMarketId || ""
                                )}&eventDateOrEventTime=${encodeURIComponent(
                                item?.eventDate || item?.eventTime || item?.startTime || ""
                                )}`}
                                state={{ 
                                item: item 
                                }}
                                className="block cursor-pointer no-underline"
                                ></Link>
                                &nbsp; / &nbsp;
                                <span className="block ">
                                  {moment(
                                    item?.eventDate || item?.eventTime
                                  ).format("lll")}{" "}
                                  (IST)
                                </span>
                              </td>
                              <td className="w-[5%]">
                                <div className="flex justify-end items-center space-x-4 pr-2">
                                  {/* Play Flag Indicator */}
                                  <span className="relative flex h-3 w-3">
                                    {item?.isPlayFlag ? (
                                      <>
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
                                        <span className="relative inline-flex rounded-full h-3 w-3 bg-green-600"></span>
                                      </>
                                    ) : (
                                      <span className="inline-flex rounded-full h-3 w-3 bg-transparent"></span>
                                    )}
                                  </span>

                                  {/* TV Icon */}
                                  <div className="w-4 h-4 flex items-center justify-center">
                                    {item?.tv ? (
                                      <img
                                        src={tvIcon}
                                        alt="TV"
                                        className="w-full h-full"
                                      />
                                    ) : null}
                                  </div>

                                  {/* fancy Icon */}
                                  <div className="w-4 h-4 flex items-center justify-center">
                                    {item?.f == "1" ? (
                                      <img
                                        src={fancyIcon}
                                        alt="TV"
                                        className="w-full h-3"
                                      />
                                    ) : null}
                                  </div>

                                  {/* BM Text */}
                                  <div className="w-6 text-xs font-bold text-center">
                                    {item?.bm === true ? "BM" : ""}
                                  </div>
                                </div>
                              </td>

                              <td className="relative w-[15%]">
                                <div className="flex text-center w-full">
                                  <span className="bg-[#72BBEF] p-[2px_4px] w-full h-6">
                                    {item?.matchOdds?.oddDatas?.[0]?.b1 ||
                                      item?.b1 ||
                                      "-"}
                                  </span>
                                  <span className="bg-[#FAA9BA] p-[2px_4px] w-full h-6">
                                    {item?.matchOdds?.oddDatas?.[0]?.l1 ||
                                      item?.l1 ||
                                      "-"}
                                  </span>
                                </div>
                              </td>

                              <td className="w-[15%]">
                                <div className="flex text-center w-full">
                                  <span className="bg-[#72BBEF] p-[2px_4px] w-full h-6">
                                    {item?.matchOdds?.oddDatas[2]?.b1 ||
                                      item?.b3 ||
                                      "-"}
                                  </span>
                                  <span className="bg-[#FAA9BA] p-[2px_4px] w-full h-6">
                                    {item?.matchOdds?.oddDatas?.[2]?.l1 ||
                                      item?.l3 ||
                                      "-"}
                                  </span>
                                </div>
                              </td>

                              <td className="relative w-[15%]">
                                <div className="flex text-center w-full">
                                  <span className="bg-[#72BBEF] p-[2px_4px] w-full h-6">
                                    {item?.matchOdds?.oddDatas?.[1]?.b1 ||
                                      item?.b2 ||
                                      "-"}
                                  </span>
                                  <span className="bg-[#FAA9BA] p-[2px_4px] w-full h-6">
                                    {item?.matchOdds?.oddDatas?.[1]?.l1 ||
                                      item?.l2 ||
                                      "-"}
                                  </span>
                                </div>
                              </td>
                            </tr>
                          ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}
          {/* For Mobiles */} {/* For Cricket Soccer and Tennis only */}
          {(activeTab == 0 || activeTab == 1 || activeTab == 2) && (
            <div className="md:hidden w-full">
              <div
                className={`p-1 overflow-y-auto box-content ${
                  data1?.sportSetting?.some(
                    (doc) =>
                      doc?.sport?.sportName?.includes("casino") ||
                      doc?.sport?.sportName?.includes("LIVE CASINO") ||
                      doc?.sport?.sportName?.includes("SLOTS") ||
                      doc?.sport?.sportName?.includes("INSTANT WIN") ||
                      doc?.sport?.sportName?.includes("CRASH") ||
                      doc?.sport?.sportName?.includes("SHOOTING") ||
                      doc?.sport?.sportName?.includes("TABLE GAMES")
                  )
                    ? "h-80"
                    : "h-fit"
                }`}
              >
                {isLoading ? (
                  [1, 2, 3, 4, 5, 6, 7, 8].map((_, index) => (
                    <div
                      key={index}
                      className="flex-shrink-0 py-2 px-4 md:py-2 text-white rounded-md text-sm cursor-pointer w-full"
                    >
                      <SkeletonLoader1 />
                    </div>
                  ))
                ) : GameListData && GameListData?.length == 0 ? (
                  <div className="w-full">
                    <table className="w-full">
                      <thead className="w-full">
                        <tr className="w-full border-b">
                          <th className="text-left">Game</th>
                          <th className="text-center"></th>
                          <th className="text-center">1</th>
                          <th className="text-center">X</th>
                          <th className="text-center">2</th>
                        </tr>
                      </thead>
                      <tbody className="w-full">
                        <tr className="text-center items-center h-16">
                          <td colSpan="10">No Records Found</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                ) : isError ? (
                  <tr className="text-center items-center h-16">
                    <td colSpan="10">Network Error</td>
                  </tr>
                ) : GameListData?.error === "Token has expired" ||
                  GameListData?.error === "Invalid token" ? (
                  signout(userId, removeCookie, () => {
                    navigate("/sign-in");
                    return null;
                  })
                ) : (
                  isArray(GameListData) &&
                  GameListData?.map((item, index) => (
                    <div
                      key={index}
                      className="w-full border-b bg-gray-100 scroll-smooth"
                    >
                      <div
                        key={item.eventId}
                        className="flex w-full items-center justify-between"
                      >
                        <div className="">
                          <Link
                            to={`/gamedetails/${
                              activeTab == 0
                                ? "cricket"
                                : activeTab == 1
                                ? "soccer"
                                : "tennis"
                            }/${item.eventId}/${
                              activeTab == 0 ? "4" : activeTab == 1 ? "1" : "2" // {0:cricket, 1:soccer, 2:tennis}
                            }/?isPlayFlag=${encodeURIComponent(
                              item?.isPlayFlag || item?.matchOdds?.isPlay
                            )}&eventName=${encodeURIComponent(
                              item?.eventName
                            )}&seriesName=${encodeURIComponent(
                              item?.seriesName
                            )}&marketId=${encodeURIComponent(
                              item?.marketId
                            )}&eventDateOrEventTime=${encodeURIComponent(
                              item?.eventDate || item?.eventTime
                            )}`}
                            state={{
                              item: item,
                            }}
                            className="text-sm font-bold"
                          >
                            {item?.eventName}
                          </Link>
                          <span className="block text-xs">
                            {moment(item?.eventDate || item?.eventTime).format(
                              "lll"
                            )}{" "}
                            (IST)
                          </span>
                        </div>

                        <div className="flex justify-end items-center space-x-2 pr-2">
                          {/* Play Flag Indicator */}
                          <span className="relative flex h-3 w-3">
                            {item?.isPlayFlag ? (
                              <>
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-600"></span>
                              </>
                            ) : (
                              <span className="inline-flex rounded-full h-3 w-3 bg-transparent"></span>
                            )}
                          </span>

                          {/* TV Icon */}
                          <div className="w-4 h-4 flex items-center justify-center">
                            {item?.tv ? (
                              <img
                                src={tvIcon}
                                alt="TV"
                                className="w-full h-full"
                              />
                            ) : null}
                          </div>

                          {/* fancy Icon */}
                          <div className="w-4 h-4 flex items-center justify-center">
                            {item?.f == "1" ? (
                              <img
                                src={fancyIcon}
                                alt="TV"
                                className="w-full h-3"
                              />
                            ) : null}
                          </div>

                          {/* BM Text */}
                          <div className="w-6 text-xs font-bold text-center">
                            {item?.bm === true ? "BM" : ""}
                          </div>

                          <div className="w-6 text-xs font-bold text-center">
                            {item?.seriesName.includes("Virtual") ? (
                              <i className=" text-xs fa-solid fa-gamepad"></i>
                            ) : (
                              ""
                            )}
                          </div>
                        </div>
                      </div>

                      <table className="border-b mb-2 w-full">
                        <thead>
                          <tr className="w-full">
                            <td className="text-center font-semibold">1</td>
                            <td className="text-center font-semibold">X</td>
                            <td className="text-center font-semibold">2</td>
                          </tr>
                        </thead>
                        <tbody className="w-full font-semibold text-sm">
                          <tr className="w-full">
                            <td className="relative">
                              <div className="grid grid-cols-2 text-center items-center w-full">
                                <span className="bg-[#72BBEF] w-[3.9rem] m-auto p-[2px]">
                                  {item?.matchOdds?.oddDatas?.[0]?.b1 ||
                                    item?.b1 ||
                                    "-"}
                                </span>
                                <span className="bg-[#FAA9BA] w-[3.9rem] m-auto p-[2px]">
                                  {item?.matchOdds?.oddDatas?.[0]?.l1 ||
                                    item?.l1 ||
                                    "-"}
                                </span>
                              </div>
                            </td>

                            <td className="relative">
                              <div className="grid grid-cols-2 text-center items-center w-full">
                                <span className="bg-[#72BBEF] w-[3.9rem] m-auto p-[2px]">
                                  {item?.matchOdds?.oddDatas[2]?.b1 ||
                                    item?.b3 ||
                                    "-"}
                                </span>
                                <span className="bg-[#FAA9BA] w-[3.9rem] m-auto p-[2px]">
                                  {item?.matchOdds?.oddDatas?.[2]?.l1 ||
                                    item?.l3 ||
                                    "-"}
                                </span>
                              </div>
                            </td>

                            <td className="relative">
                              <div className="grid grid-cols-2 text-center items-center w-full">
                                <span className="bg-[#72BBEF] w-[3.9rem] m-auto p-[2px]">
                                  {item?.matchOdds?.oddDatas?.[1]?.b1 ||
                                    item?.b2 ||
                                    "-"}
                                </span>
                                <span className="bg-[#FAA9BA] w-[3.9rem] m-auto p-[2px]">
                                  {item?.matchOdds?.oddDatas?.[1]?.l1 ||
                                    item?.l2 ||
                                    "-"}
                                </span>
                              </div>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
          {/* For Casino Only */}
          {activeTab == 3 && <CasinoSlider />}
          {activeTab == 3 && (
            <div className="overflow-y-auto box-content">
              {isLoading ? (
                <div className="w-full h-full flex justify-center items-center my-4">
                  <img src={cricketBall} className="w-16 h-16 animate-spin" />
                </div>
              ) : GameListData?.casinoGames?.length == 0 ? (
                <div className="w-full">
                  <table className="w-full">
                    <tbody className="w-full">
                      <tr className="text-center items-center h-fit w-full">
                        <td colSpan="12" className="">
                          No Casino Games Found
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              ) : isError ? (
                <tr className="text-center items-center h-16">
                  <td colSpan="10">Network Error</td>
                </tr>
              ) : GameListData?.error === "Token has expired" ||
                GameListData?.error === "Invalid token" ? (
                signout(userId, removeCookie, () => {
                  navigate("/sign-in");
                  return null;
                })
              ) : (
                <div className="w-full h-fit grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 px-1 gap-2 pb-2 mb-2">
                  {GameListData?.casinoGames?.map((item, index) => (
                    <div
                      key={index}
                      className="item w-full h-fit bg-cover bg-no-repeat bg-center relative"
                    >
                      <Link
                        to={`/casino-game/${item?.casinogame?.slug}`}
                        state={{
                          item: item?.casinogame,
                        }}
                      >
                        <img
                          src={item?.casinogame?.gameIcon}
                          alt={item?.casinogame?.gameName}
                          loading="eager"
                          className="w-full h-full object-cover rounded-b-lg shadow-[0_25px_20px_-20px_rgba(0,0,0,0.99)]"
                        />
                      </Link>
                      <div className="bg-gradient-to-b from-primaryBackground to-secondaryBackground absolute bottom-0 w-full flex items-end rounded-b-lg">
                        <h1 className="font-extrabold tracking-tight text-[10px] md:text-sm uppercase text-white text-center w-full px-2 py-1">
                          {item?.casinogame?.gameName}
                        </h1>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
          {/* For Int. Casino, Slots, Fantasy Only */}{" "}
          {(activeTab == 4 ||
            activeTab == 5 ||
            activeTab == 6 ||
            activeTab == 7 ||
            activeTab == 8 ||
            activeTab == 9) && <CasinoSlider />}
          {(activeTab == 4 ||
            activeTab == 5 ||
            activeTab == 6 ||
            activeTab == 7 ||
            activeTab == 8 ||
            activeTab == 9) && (
            <div className="overflow-y-auto box-content">
              {isLoading ? (
                <div className="w-full min-h-[500px] overflow-y-auto grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 px-1 gap-2 pb-2 mb-2">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((_, index) => (
                    <div
                      key={index} // Use a unique key for each item
                      className="item w-full h-fit bg-cover bg-no-repeat bg-center relative"
                    >
                      <SkeletonLoader2 />
                    </div>
                  ))}
                </div>
              ) : intGamelist?.gameList?.length == 0 ? (
                <div className="w-full">
                  <table className="w-full">
                    <tbody className="w-full">
                      <tr className="text-center items-center h-fit w-full">
                        <td colSpan="12" className="">
                          No Casino Games Found
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              ) : isError ? (
                <tr className="text-center items-center h-16">
                  <td colSpan="10">Network Error</td>
                </tr>
              ) : GameListData?.error === "Token has expired" ||
                GameListData?.error === "Invalid token" ? (
                signout(userId, removeCookie, () => {
                  navigate("/sign-in");
                  return null;
                })
              ) : (
                <div className="w-full min-h-[500px] overflow-y-auto grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 px-1 gap-2 pb-2 mb-2">
                  {(myIntCasinoFilteredGameListData?.filtereGameList?.length > 0
                    ? myIntCasinoFilteredGameListData?.filtereGameList
                    : intGamelist?.gameList
                  )?.map((item, index) => (
                    <div
                      key={index}
                      className="item w-full h-fit bg-cover bg-no-repeat bg-center relative"
                    >
                      <a
                        href="#"
                        onClick={(e) => handleIntCasinoGameClick(e, item.id)}
                      >
                        {!loadedIntImages[index] && <SkeletonLoader2 />}
                        <img
                          src={`https://ik.imagekit.io/0y8ndf2ljw/${encodeURIComponent(
                            item?.images?.find(
                              (key) => key.type === "logo-round"
                            )?.url
                          )}?tr=w-300,h-300`}
                          alt={item?.name}
                          onLoad={() => handleIntImageLoad(index)}
                          onError={() => handleIntImageLoad(index)}
                          loading="eager"
                          className={`w-full h-full object-cover rounded-b-lg shadow-[0_25px_20px_-20px_rgba(0,0,0,0.99)] ${
                            loadedIntImages[index] ? "block" : "hidden"
                          }`}
                        />
                      </a>
                      <div className="bg-gradient-to-b from-primaryBackground to-secondaryBackground absolute bottom-0 w-full flex items-end rounded-b-lg">
                        <h1 className="font-extrabold tracking-tight text-[10px] md:text-sm uppercase text-white text-center w-full px-2 py-1">
                          {isLoading ? "Loading..." : item?.name}
                        </h1>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
          {/* Casino games footer  */}
          {(activeTab == 0 || activeTab == 1 || activeTab == 2) && (
            <CasinoFooterList />
          )}
        </div>
        <div ref={errorRef} className="text-red-500"></div>
      </div>
    </div>
  );
};

export default SportTab;
