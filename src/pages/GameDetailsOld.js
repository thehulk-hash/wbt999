import React, { useContext, useState, Suspense, lazy, useMemo } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { useQuery } from "react-query";
import { useCookies } from "react-cookie";
import { PlaceBetUseContext } from "../Context/placeBetContext";
import useScrollFixed from "../hook/useFixed";
import { decodedTokenData } from "../helpers/auth";
import { getMyCurrentBets } from "../helpers/currentBet";
import { getMySportBetHistory } from "../helpers/betHistory";
import { getCricketMatchesList } from "../helpers/cricket";
import moment from "moment";
import tvIcon from "../assets/smart-tv.png";
import { getSocket } from "../utils/socketClient";
import { useEffect } from "react";

// Lazy load components
const MatchDetailHeader = lazy(() => import("../component/MatchDetailHeader"));
const MatchNormal = lazy(() => import("../component/GameDetails/MatchNormal"));
const BookMakerOdds = lazy(() =>
  import("../component/GameDetails/BookMakerOdds")
);
const BetPopup = lazy(() => import("../PopUps/BetPopup"));
const MobileBetPopup = lazy(() => import("../PopUps/MobileBetPopup"));
const MyBetPopup = lazy(() => import("../PopUps/MyBetPopup"));
const VideoPopup = lazy(() => import("../PopUps/VideoPopup"));
const SkeletonLoader1 = lazy(() => import("../loaders/SkeletonLoader1"));

const GameDetails = () => {
  const [activeTab, setActiveTab] = useState("tab1"); // Set default active tab
  const location = useLocation();

  // Navigate
  const navigate = useNavigate();

  // Context for PlaceBet
  const { placeBet, setPlaceBet, betData, setData } =
    useContext(PlaceBetUseContext);

  // Scroll Context
  const isFixed = useScrollFixed();

  // Handle Active Tab
  const handleClick = (tab) => {
    setActiveTab(tab);
  };

  // Fetching User Details
  const [cookies, setCookie, removeCookie] = useCookies(["user"]);

  // Decode token safely
  const { __type: userType, userId } = cookies.token
    ? decodedTokenData(cookies) || {}
    : {};

  // Extracting eventId, gameName, and sportId from URL parameters
  const { eventId, gameName, sportId } = useParams();

  // Extract query parameter from the URL using URLSearchParams
  const params = new URLSearchParams(location.search);
  const isPlayFlag = params.get("isPlayFlag");
  const eventName = params.get("eventName");
  const seriesName = params.get("seriesName");
  const eventDateOrEventTime = params.get("eventDateOrEventTime");
  const marketId = params.get("marketId");

  // MatchOdds State
  const [matchOdds, setMatchOdds] = useState(null);

  // bookmakerOdds State
  const [bookmakerOdds, setBookmakerOdds] = useState(null);

  // Fancy State
  const [fancyOdds, setFancyOdds] = useState(null);

  // Get Cricket Matches List
  const {
    isLoading: isLoadingCricket,
    data: dataCricket,
    refetch: isrefetchCricket,
  } = useQuery(["cricket", { cookies }], () => getCricketMatchesList(cookies), {
    enabled: !!cookies?.token,
    keepPreviousData: true, // Keeps previous data while fetching new data
    refetchOnWindowFocus: false,
    refetchIntervalInBackground: false,
  });

  // Loading State
  const [isLoadingCombinedOdds, setIsLoadingCombinedOdds] = useState(true);

  // ---------------- SOCKET LISTENER FOR GAME DATA ----------------
  useEffect(() => {
    if (!userId || !eventId || !sportId) return;

    const socket = getSocket(userId);
    if (!socket) return;

    const roomName = `${eventId}_${sportId}`;

    const joinRoom = () => {
      socket.emit("joinEvent", eventId, sportId, isPlayFlag);
      console.log("Joined room:", roomName);
    };

    const handleGameData = (data) => {
      console.log(data);

      setBookmakerOdds(data?.data?.bookMakerOdds || []);
      setFancyOdds(data?.data?.fancyOdds || []);
      setIsLoadingCombinedOdds(false);
    };

    const handleConnect = () => {
      console.log("Socket connected/reconnected");
      joinRoom();
    };

    const handleOnline = () => {
      if (!socket.connected) {
        console.log("Browser online, forcing socket reconnect");
        socket.connect();
      } else {
        joinRoom();
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") joinRoom();
    };

    // Clean up BEFORE adding listeners
    socket.off("gameData", handleGameData);
    socket.off("connect", handleConnect);

    // Add listeners
    socket.on("gameData", handleGameData);
    socket.on("connect", handleConnect);
    window.addEventListener("online", handleOnline);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    // Join if already connected
    if (socket.connected) joinRoom();

    return () => {
      console.log("Leaving room:", roomName);
      socket.emit("leaveEvent", eventId, sportId);

      socket.off("gameData", handleGameData);
      socket.off("connect", handleConnect);
      window.removeEventListener("online", handleOnline);
      document.removeEventListener("visibilitychange", handleVisibilityChange);

      setIsLoadingCombinedOdds(true);
    };
  }, [userId, eventId, sportId, isPlayFlag]);

  // ------------------------ Get my current bets ----------------------
  const {
    isLoading: isLoadingCurrentBets,
    data: myCurrentBets,
    refetch: refetchCurrentBets,
  } = useQuery(
    ["myCurrentBets", { cookies, eventId }],
    () => getMyCurrentBets({ cookies, eventId }),
    {
      enabled: !!cookies?.token && !!eventId,
      keepPreviousData: true,
      refetchOnWindowFocus: true,
    }
  );

  // Fetching Completed Sport Bet History Of Event
  const { data: myCompletedBets, refetch: refetchSportBetHistory } = useQuery(
    ["getMySportBetHistory", { cookies, eventId }],
    ({ queryKey }) => {
      const [, { cookies, eventId }] = queryKey;
      return getMySportBetHistory({ cookies, eventId });
    },
    {
      enabled: !!cookies?.token && !!eventId,
      keepPreviousData: true,
      refetchOnWindowFocus: true,
    }
  );

  //for mobile screens
  const renderContent = (tab) => {
    const renderMatchOdds = () => (
      <>
        {isLoadingCombinedOdds ? (
          [1, 2].map((_, index) => (
            <div
              key={index}
              className="flex-shrink-0 py-2  px-4 md:py-2 text-white rounded-md text-sm cursor-pointer w-full"
            >
              <Suspense fallback={<div>Loading...</div>}>
                <SkeletonLoader1 />
              </Suspense>
            </div>
          ))
        ) : bookmakerOdds?.[0]?.bm1?.oddDatas ? (
          <Suspense fallback={<div>Loading...</div>}>
            <BookMakerOdds
              bookMakerOdds={
                bookmakerOdds?.[0]?.bm1 ??
                bookmakerOdds?.bookMakerOddsResponseDTO?.[0]?.bm1 ??
                []
              }
              gameName={eventName}
              mid={marketId}
              myCurrentBets={myCurrentBets}
            />
          </Suspense>
        ) : null}

        {isLoadingCombinedOdds ? (
          [1, 2].map((_, index) => (
            <div
              key={index}
              className="flex-shrink-0 py-2 px-4 md:py-2 text-white rounded-md text-sm cursor-pointer w-full"
            >
              <Suspense fallback={<div>Loading...</div>}>
                <SkeletonLoader1 />
              </Suspense>
            </div>
          ))
        ) : fancyOdds?.some(
            (
              doc // SESSION COMPONENT
            ) => /(session)/.test(doc.gtype || "")
          ) ? (
          <Suspense fallback={<div>Loading...</div>}>
            <MatchNormal
              normalData={fancyOdds
                .filter((doc) => /(session)/.test(doc.gtype || ""))
                .flatMap((doc) => doc || [])}
              myCurrentBets={myCurrentBets}
              mid={marketId}
            />
          </Suspense>
        ) : null}

        <div className="md:hidden block mt-8">
          <div className="py-1 px-2 font-semibold mt-1 flex justify-between">
            Other Matches
          </div>
          <div className="">
            {isLoadingCricket ? (
              [1, 2, 3, 4, 5, 6, 7, 8].map((_, index) => (
                <div
                  key={index}
                  className="flex-shrink-0 py-2 px-4 md:py-2 text-white rounded-md text-sm cursor-pointer w-full"
                >
                  <SkeletonLoader1 />
                </div>
              ))
            ) : (
              <>
                {dataCricket?.filter(
                  (doc) => doc?.eventId !== eventId && doc?.isPlayFlag
                )?.length > 0 ? (
                  dataCricket
                    ?.filter(
                      (doc) =>
                        doc?.eventId != eventId &&
                        (doc?.isPlayFlag || doc?.matchOdds?.isPlay)
                    )
                    ?.map((item, index) => (
                      <div
                        key={index}
                        className="w-full  border-b scroll-smooth py-4 cursor-pointer bg-gray-200 border-gray-400 p-1"
                        onClick={() => {
                          navigate(
                            `/gamedetails/cricket/${
                              item.eventId
                            }/4/?isPlayFlag=${encodeURIComponent(
                              item?.isPlayFlag || item?.matchOdds?.isPlay
                            )}&eventName=${encodeURIComponent(
                              item?.eventName
                            )}&seriesName=${encodeURIComponent(
                              item?.seriesName
                            )}&marketId=${encodeURIComponent(
                              item?.marketId
                            )}&eventDateOrEventTime=${encodeURIComponent(
                              item?.eventDate || item?.eventTime
                            )}`
                          );
                          window.scrollTo(0, 0); // Scroll to top after navigation
                        }}
                      >
                        <div
                          key={item.eventId}
                          className="flex w-full items-center justify-between"
                        >
                          <div className="w-64">
                            <div className="text-xl">
                              {item?.eventName}
                            </div>
                            <span className="block text-sm">
                              {moment(
                                item?.eventDate || item?.eventTime
                              ).format("lll")}{" "}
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
                          </div>
                        </div>
                      </div>
                    ))
                ) : (
                  <div className="w-full h-full text-center bg-gray-200 py-6">
                    No Active Matches Available
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </>
    );

    switch (tab) {
      case "tab1":
      case "tab3":
        return (
          <div>
            {tab === "tab3" && (
              <Suspense fallback={<div>Loading...</div>}>
                <VideoPopup
                  showHeadingTab={false}
                  showStreaming={true}
                  eventId={eventId}
                  sportId={sportId}
                  streamingStatus={isPlayFlag}
                />
              </Suspense>
            )}
            {renderMatchOdds()}
          </div>
        );
      case "tab2":
        return (
          <div className="">
            <Suspense fallback={<div>Loading...</div>}>
              <MyBetPopup
                showHeadingTab={false}
                headingName={"Pending Bet"}
                myCurrentBets={myCurrentBets}
              />
            </Suspense>
          </div>
        );
      case "tab4":
        return (
          <div className="">
            <Suspense fallback={<div>Loading...</div>}>
              <MyBetPopup
                showHeadingTab={false}
                headingName={"Completed Bet"}
                myCurrentBets={myCompletedBets}
              />
            </Suspense>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className=" container w-full  justify-evenly items-start px-[5px] md:p-0">
      {/* <div className="lg:w-[calc(100%-300px)] w-full"> */}
      <div className="lg:w-[calc(100%)] w-full">
        <div className="hidden md:block">
          <Suspense fallback={<div>Loading...</div>}>
            {/* <MatchDetailHeader
              eventName={eventName}
              eventDateOrEventTime={eventDateOrEventTime}
              eventId={eventId}
              sportId={sportId}
              gameName={gameName}
              isPlayFlag={isPlayFlag}
              activeTab={activeTab}
            /> */}
          </Suspense>
        </div>
        {/* // Mobile Screen */}
        <div className="w-full md:hidden flex flex-col justify-around">
          <ul className="whitespace-nowrap flex w-full text-white mb-0.5 bg-secondaryBackground py-1">
            <li className={`text-sm font-semibold cursor-pointer my-auto`}>
              <button
                className={`mx-2 ${activeTab === "tab1" ? "border-b-2" : ""}`}
                onClick={() => handleClick("tab1")}
              >
                ODDS
              </button>
            </li>
            <li
              className={`text-sm border-l font-semibold cursor-pointer my-auto`}
            >
              <button
                className={`mx-2 ${activeTab === "tab2" ? "border-b-2" : ""}`}
                onClick={() => handleClick("tab2")}
              >
                PENDING (
                {myCurrentBets?.currentBets?.length > 0
                  ? myCurrentBets?.currentBets?.length
                  : 0}
                )
              </button>
            </li>
            <li
              className={`text-sm border-l font-semibold cursor-pointer my-auto`}
            >
              <button
                className={`mx-2 ${activeTab === "tab4" ? "border-b-2" : ""}`}
                onClick={() => handleClick("tab4")}
              >
                COMPLETED (
                {myCompletedBets?.betsHistory?.length > 0
                  ? myCompletedBets?.betsHistory?.length
                  : 0}
                )
              </button>
            </li>
            <li
              className={`text-sm border-l font-semibold cursor-pointer my-auto`}
            >
              <button
                className={`mx-2 ${activeTab === "tab3" ? "border-b-2" : ""}`}
                onClick={() =>
                  userType != "DemoClient" ? handleClick("tab3") : null
                }
              >
                <i class="ri-tv-2-line text-sm"></i>
              </button>
            </li>
          </ul>
          <div className="w-full">
            {
              <>
                {" "}
                <Suspense fallback={<div>Loading...</div>}>
                  <MatchDetailHeader
                    eventName={eventName}
                    eventDateOrEventTime={eventDateOrEventTime}
                    eventId={eventId}
                    sportId={sportId}
                    gameName={gameName}
                    isPlayFlag={isPlayFlag}
                    activeTab={activeTab}
                  />
                </Suspense>
                {renderContent(activeTab)}
              </>
            }
          </div>
        </div>

        {/* // Desktop Screen */}
        <div className="hidden md:block">
          {isLoadingCombinedOdds ? (
            [1, 2].map((_, index) => (
              <div
                key={index}
                className="flex-shrink-0 py-2 px-4 md:py-2 text-white rounded-md text-sm cursor-pointer w-full"
              >
                <Suspense fallback={<div>Loading...</div>}>
                  <SkeletonLoader1 />
                </Suspense>
              </div>
            ))
          ) : bookmakerOdds?.[0]?.bm1?.oddDatas ? (
            <Suspense fallback={<div>Loading...</div>}>
              <BookMakerOdds
                bookMakerOdds={
                  bookmakerOdds?.[0]?.bm1 ??
                  bookmakerOdds?.bookMakerOddsResponseDTO?.[0]?.bm1 ??
                  []
                }
                gameName={eventName}
                mid={marketId}
                myCurrentBets={myCurrentBets}
              />
            </Suspense>
          ) : null}

          {isLoadingCombinedOdds ? (
            [1, 2].map((_, index) => (
              <div
                key={index}
                className="flex-shrink-0 py-2 px-4 md:py-2 text-white rounded-md text-sm cursor-pointer w-full"
              >
                <Suspense fallback={<div>Loading...</div>}>
                  <SkeletonLoader1 />
                </Suspense>
              </div>
            ))
          ) : fancyOdds?.some(
              (
                doc // SESSION COMPONENT
              ) => /(session)/.test(doc.gtype || "")
            ) ? (
            <Suspense fallback={<div>Loading...</div>}>
              <MatchNormal
                normalData={fancyOdds
                  .filter((doc) => /(session)/.test(doc.gtype || ""))
                  .flatMap((doc) => doc || [])}
                myCurrentBets={myCurrentBets}
                mid={marketId}
                marketName="Session"
              />
            </Suspense>
          ) : null}

          <div className="md:block hidden mt-8">
            <div className="w-full mb-2">
              <button className="btn text-lg text-center font-bold">
                Other Matches
              </button>
            </div>
            <div className="">
              {isLoadingCricket ? (
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((_, index) => (
                  <div
                    key={index}
                    className="flex-shrink-0 py-2 px-4 md:py-2 text-white rounded-md text-sm cursor-pointer w-full"
                  >
                    <SkeletonLoader1 />
                  </div>
                ))
              ) : (
                <table className="w-full border">
                  <tbody className="w-full font-semibold text-sm bg-gray-100">
                    {dataCricket?.filter(
                      (doc) => doc?.eventId !== eventId && doc?.isPlayFlag
                    )?.length > 0 ? (
                      dataCricket
                        ?.filter(
                          (doc) =>
                            doc?.eventId != eventId &&
                            (doc?.isPlayFlag || doc?.matchOdds?.isPlay)
                        )
                        ?.map((item, index) => (
                          <tr
                            key={index}
                            className="border-b border-blue-400 w-full cursor-pointer"
                            onClick={() => {
                              navigate(
                                `/gamedetails/cricket/${
                                  item.eventId
                                }/4/?isPlayFlag=${encodeURIComponent(
                                  item?.isPlayFlag || item?.matchOdds?.isPlay
                                )}&eventName=${encodeURIComponent(
                                  item?.eventName
                                )}&seriesName=${encodeURIComponent(
                                  item?.seriesName
                                )}&marketId=${encodeURIComponent(
                                  item?.marketId
                                )}&eventDateOrEventTime=${encodeURIComponent(
                                  item?.eventDate || item?.eventTime
                                )}`
                              );
                              window.scrollTo(0, 0); // Scroll to top after navigation
                            }}
                          >
                            <td className="w-full flex flex-col py-3 px-2">
                              <div className="text-lg font-medium text-black">
                                {item?.eventName}
                                &nbsp; / &nbsp;
                                {moment(
                                  item?.eventDate || item?.eventTime
                                ).format("lll")}{" "}
                              </div>
                              <div className="text-base">
                                {item?.seriesName}
                              </div>
                            </td>
                            <td className="w-[5%]">
                              <div className="flex justify-endq">
                                {item?.isPlayFlag == true && (
                                  <span class="relative flex h-4 w-4 mx-4">
                                    <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
                                    <span class="relative inline-flex rounded-full h-4 w-4 bg-green-600"></span>
                                  </span>
                                )}
                                {item?.tv && (
                                  <div className="m-auto w-5 h-5">
                                    <img src={tvIcon} />
                                  </div>
                                )}
                                {item?.bm == true && (
                                  <div className="mx-4 font-bold m-auto">
                                    BM
                                  </div>
                                )}
                              </div>
                            </td>
                          </tr>
                        ))
                    ) : (
                      <td colSpan={2} className="text-center py-4 bg-gray-100">
                        <div className="w-full h-full flex justify-center items-center my-4">
                          No Matches Available
                        </div>
                      </td>
                    )}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bet Popup For Desktop Screen */}
      {/* <div className="hidden lg:block sticky top-0 transition-all w-[390px] pr-2"> */}
       <div className="hidden lg:block sticky top-0 transition-all w-[390px] pr-2 ">
        <div
          className={`ps-1.5 h-[75vh] no-scrollbar overflow-y-auto transition-position  border border-danger          
           md:flex hidden ms-1 flex-col`}
        >
          <div className="w-full">
            <div>
              <Suspense fallback={<div>Loading...</div>}>
                <VideoPopup
                  eventId={eventId}
                  sportId={sportId}
                  streamingStatus={isPlayFlag}
                />
              </Suspense>
            </div>
            <div className="">
              {placeBet && (
                <Suspense fallback={<div>Loading...</div>}>
                  <BetPopup
                    gameName={gameName}
                    eventId={eventId}
                    sportId={sportId}
                    eventName={eventName}
                    eventDateOrEventTime={eventDateOrEventTime}
                    seriesName={seriesName}
                    refetchCurrentBets={refetchCurrentBets}
                    odds={
                      betData?.oddType == "match_odds"
                        ? matchOdds?.data?.matchOdds ?? []
                        : betData?.oddType == "bookmaker"
                        ? bookmakerOdds?.[0]?.bm1 ?? []
                        : // ? bookmakerOdds?.data?.bookMakerOdds?.[0]?.bm1 ?? []
                        betData?.oddType == "fancy"
                        ? betData?.oddSubType == "normal"
                          ? fancyOdds?.data?.fancyOdds
                          : null
                        : null
                    }
                    isLoadingCurrentBets={isLoadingCurrentBets}
                    myCurrentBets={myCurrentBets}
                  />
                </Suspense>
              )}
            </div>
            <div className="">
              <Suspense fallback={<div>Loading...</div>}>
                <MyBetPopup
                  showHeadingTab={true}
                  headingName={"Pending Bet"}
                  myCurrentBets={myCurrentBets}
                />
              </Suspense>
            </div>
            <div className="">
              <Suspense fallback={<div>Loading...</div>}>
                <MyBetPopup
                  showHeadingTab={true}
                  headingName={"Completed Bet"}
                  myCurrentBets={myCompletedBets}
                />
              </Suspense>
            </div>
          </div>
        </div>
      </div>

      {/* Bet Popup For Mobile Screen  */}
      <div className="md:hidden">
        {placeBet && (
          <div className="fixed w-full h-full bg-opacity-60 top-[-10px] left-0 z-10 bg-black">
            <Suspense fallback={<div>Loading...</div>}>
              <MobileBetPopup
                gameName={gameName}
                eventId={eventId}
                sportId={sportId}
                eventName={eventName}
                eventDateOrEventTime={eventDateOrEventTime}
                seriesName={seriesName}
                refetchCurrentBets={refetchCurrentBets}
                odds={
                  betData?.oddType == "match_odds"
                    ? matchOdds?.data?.matchOdds ?? []
                    : betData?.oddType == "bookmaker"
                    ? bookmakerOdds?.[0]?.bm1 ?? [] ?? []
                    : // ? bookmakerOdds?.data?.bookMakerOdds?.[0]?.bm1 ?? []
                    betData?.oddType == "fancy"
                    ? betData?.oddSubType == "normal"
                      ? fancyOdds?.data?.fancyOdds
                      : null
                    : null
                }
                isLoadingCurrentBets={isLoadingCurrentBets}
                myCurrentBets={myCurrentBets}
              />
            </Suspense>
          </div>
        )}
      </div>
    </div>
  );
};

export default GameDetails;
