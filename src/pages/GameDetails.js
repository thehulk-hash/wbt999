import React, { useContext, useState, Suspense, lazy, useMemo } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { useQuery } from "react-query";
import { useCookies } from "react-cookie";
import { PlaceBetUseContext } from "../Context/placeBetContext";
import useScrollFixed from "../hook/useFixed";
import { decodedTokenData } from "../helpers/auth";
import { getMyCurrentBets } from "../helpers/currentBet";
import { getMySportBetHistory } from "../helpers/betHistory";
// import { getCricketMatchesList } from "../helpers/cricket";
import moment from "moment";
import tvIcon from "../assets/smart-tv.png";
import { getSocket } from "../utils/socketClient";
import { useEffect } from "react";
import OtherMatches from "../component/OtherMatches";
import MatchKhado from "../component/GameDetails/MatchKhado";
import MatchOddEven from "../component/GameDetails/MatchOddEven";
import MatchMeter from "../component/GameDetails/MatchMeter";
import MatchOdds from "../component/GameDetails/MatchOdds";
import TvButton from './TvButton'
import { decodeBinary } from "../utils/binaryEncodeDecode";
import Crousel from "../component/Crousel";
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
  const [activeTab, setActiveTab] = useState("tab1"); 
  const location = useLocation();

  // Navigate
  const navigate = useNavigate();

  // Context for PlaceBet
  const { placeBet, setPlaceBet, betData, setData,activeMarketId,setActiveMarketId } =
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
  const {item} = location.state;
  const beventId= item.beventId;
  const bmarketId = item.bmarketId;

  // MatchOdds State
  const [matchOdds, setMatchOdds] = useState(null);

  // bookmakerOdds State
  const [bookmakerOdds, setBookmakerOdds] = useState(null);
  const [mainMarkets, setMainMarkets] = useState(null);
    // console.log('matchoddds',mainMarkets)
  const [overByOver, setOverByOver] = useState(null);
  const [oddEven, setOddEven] = useState(null);
  const [khado, setKhado] = useState(null);
  const [ballByBall, setBallByBall] = useState(null);
  const [meter, setMeter] = useState(null);
  const [normal, setNormal] = useState(null);
  // Fancy State
  const [fancyOdds, setFancyOdds] = useState(null);
    //  console.log('NORMALSDATA',normal)
  // Get Cricket Matches List
  // const {
  //   isLoading: isLoadingCricket,
  //   data: dataCricket,
  //   refetch: isrefetchCricket,
  // } = useQuery(["cricket", { cookies }], () => getCricketMatchesList(cookies), {
  //   enabled: !!cookies?.token,
  //   keepPreviousData: true, 
  //   refetchOnWindowFocus: false,
  //   refetchIntervalInBackground: false,
  // });

  // Loading State
  const [isLoadingCombinedOdds, setIsLoadingCombinedOdds] = useState(true);

  // ---------------- SOCKET LISTENER FOR GAME DATA ----------------
  useEffect(() => {
    if (!userId || !eventId || !sportId) return;

    const socket = getSocket(userId);
    if (!socket) return;
    socket.binaryType = "arraybuffer";


    const roomName = `${eventId}_${sportId}`;

    const joinRoom = () => {
      socket.emit("joinEvent", eventId, sportId, isPlayFlag);
      console.log("Joined room:", roomName);
    };

   const handleGameData = (rawData) => {
      const data=decodeBinary(rawData);

      setBookmakerOdds(data?.data?.bookmaker_markets || []);
      setNormal(data?.data?.normal || []);
      setOverByOver(data?.data?.over_by_over || []);
      setBallByBall(data?.data?.ball_by_ball || []);
      setOddEven(data?.data?.oddeven || []);
      setKhado(data?.data?.Khado || []);
      setMeter(data?.data?.Meter || []);
      setFancyOdds(data?.data?.fancyOdds || []);
      setMainMarkets(data?.data?.match_odds_markets || []);
      setIsLoadingCombinedOdds(false);
    };

    // console.log('suthar g',handleGameData)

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

  //for mobile screens - WITHOUT TABS
  const renderContent = (tab) => {
    const renderMatchOdds = () => (
      <>
        {/* Main Markets */}
   {/* {isLoadingCombinedOdds ? (
  [1].map((_, index) => (
    <div
      key={index}
      className="flex-shrink-0 py-2 px-4 md:py-2 text-white rounded-md text-sm cursor-pointer w-full"
    >
      <Suspense fallback={<div>Loading...</div>}>
        <SkeletonLoader1 />
      </Suspense>
    </div>
  ))
) : (mainMarkets && mainMarkets[0] && 
  <div key={`market-${mainMarkets[0].mid}`}>
    <Suspense fallback={<div>Loading...</div>}>
      <MatchOdds
        matchOdds={mainMarkets[0]}
        gameName={eventName}
        mid={mainMarkets[0].mid}
        myCurrentBets={myCurrentBets}
        marketName={mainMarkets[0].market}
      />
    </Suspense>    
   
    {placeBet && activeMarketId === mainMarkets[0].mid && (
      <div className="hidden md:block ">
        <Suspense fallback={<div>Loading...</div>}>
          <BetPopup
            gameName={gameName}
            eventId={eventId}
            sportId={sportId}
            eventName={eventName}
            eventDateOrEventTime={eventDateOrEventTime}
            seriesName={seriesName}
            refetchCurrentBets={refetchCurrentBets}
            odds={matchOdds?.data?.matchOdds ?? []}
            isLoadingCurrentBets={isLoadingCurrentBets}
            myCurrentBets={myCurrentBets}
          />
        </Suspense>
      </div>
    )}
  </div>
)} */}
        {/* {isLoadingCombinedOdds ? (
          [1].map((_, index) => (
            <div
              key={index}
              className="flex-shrink-0 py-2 px-4 md:py-2 text-white rounded-md text-sm cursor-pointer w-full"
            >
              <Suspense fallback={<div>Loading...</div>}>
                <SkeletonLoader1 />
              </Suspense>
            </div>
          ))
        ) : (mainMarkets && mainMarkets[0] && 
          <Suspense key={mainMarkets[0].mid} fallback={<div>Loading...</div>}>
            <MatchOdds
              matchOdds={mainMarkets[0]}
              gameName={eventName}
              mid={mainMarkets[0].mid}
              myCurrentBets={myCurrentBets}
              marketName={mainMarkets[0].market}
            />
          </Suspense>
        

        )} */}

        {/* Bookmaker Odds */}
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
       ) : (!!bookmakerOdds?.length && 
          bookmakerOdds.map(market=>{
            return <div>
             <Suspense key={market.mid} fallback={<div>Loading...</div>}>
                <BookMakerOdds               
                  bookMakerOdds={market}
                  gameName={eventName}
                  mid={market.mid}
                  myCurrentBets={myCurrentBets}
                  marketName={market.market}
                />
              </Suspense>
  {placeBet && betData?.oddType === "bookmaker_markets" && betData?.mid === market.mid &&(
           <div className="hidden md:block ">
        <Suspense fallback={<div>Loading...</div>}>
          <BetPopup
            gameName={gameName}
            eventId={eventId}
            sportId={sportId}
            eventName={eventName}
            eventDateOrEventTime={eventDateOrEventTime}
            seriesName={seriesName}
            refetchCurrentBets={refetchCurrentBets}
            odds={market}
            isLoadingCurrentBets={isLoadingCurrentBets}
            myCurrentBets={myCurrentBets}
          />
        </Suspense>
      </div>
        )}
           </div>


          }) 
        )}      

        {/* Normal */}
        {isLoadingCombinedOdds ? (
          [1, 2].map((_, index) => (
            <div
              key={index}
              className="flex-shrink-0 py-2 px-4 md:py-2 text-white rounded-md text-sm cursor-pointer w-full">
              <Suspense fallback={<div>Loading...</div>}>
                <SkeletonLoader1 />
              </Suspense>
            </div>
          ))
        ) : normal?.some(
          (doc) => /(session)/.test(doc.gtype || "")
        ) ? (
          <Suspense fallback={<div>Loading...</div>}>
            <MatchNormal
              normalData={normal
                ?.filter((doc) => /(session)/.test(doc.gtype || ""))
                .flatMap((doc) => doc || [])}
              myCurrentBets={myCurrentBets}
              mid={normal[0].mid || "12345"}
              marketName="SESSION"
            />
          </Suspense>
        ) : null}        
      {placeBet && betData?.oddType === "fancy" && (
        <div className="hidden md:block " style={{height:'140px'}}>
          <Suspense fallback={<div>Loading...</div>}>
            <BetPopup
              gameName={gameName}
              eventId={eventId}
              sportId={sportId}
              eventName={eventName}
              eventDateOrEventTime={eventDateOrEventTime}
              seriesName={seriesName}
              refetchCurrentBets={refetchCurrentBets}
              odds={normal?.filter((doc) => /(session)/.test(doc.gtype || ""))}
              isLoadingCurrentBets={isLoadingCurrentBets}
              myCurrentBets={myCurrentBets}
            />
          </Suspense>
        </div>
      )}


        {/* Over By Over */}
        {/* {isLoadingCombinedOdds ? (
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
        ) : overByOver?.some(
          (doc) => /(session)/.test(doc.gtype || "")
        ) ? (
          <Suspense fallback={<div>Loading...</div>}>
            <MatchNormal
              normalData={overByOver
                .filter((doc) => /(session)/.test(doc.gtype || ""))
                .flatMap((doc) => doc || [])}
              myCurrentBets={myCurrentBets}
              mid={marketId}
              marketName="Over By Over"
            />
          </Suspense>
        ) : null}
        {placeBet && betData?.oddType === "fancy" && betData?.oddSubType === "overByOver" && (
        <div className="hidden md:block border border-info">
          <Suspense fallback={<div>Loading...</div>}>
            <BetPopup
              gameName={gameName}
              eventId={eventId}
              sportId={sportId}
              eventName={eventName}
              eventDateOrEventTime={eventDateOrEventTime}
              seriesName={seriesName}
              refetchCurrentBets={refetchCurrentBets}
              odds={normal?.filter((doc) => /(session)/.test(doc.gtype || ""))}
              isLoadingCurrentBets={isLoadingCurrentBets}
              myCurrentBets={myCurrentBets}
            />
          </Suspense>
        </div>
      )} */}

        {/* Ball By Ball */}
        {/* {isLoadingCombinedOdds ? (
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
        ) : ballByBall?.some(
          (doc) => /(session)/.test(doc.gtype || "")
        ) ? (
          <Suspense fallback={<div>Loading...</div>}>
            <MatchNormal
              normalData={ballByBall
                .filter((doc) => /(session)/.test(doc.gtype || ""))
                .flatMap((doc) => doc || [])}
              myCurrentBets={myCurrentBets}
              mid={marketId}
              marketName="Ball By Ball"
            />
          </Suspense>
        ) : null}
         {placeBet && betData?.oddType === "ballByBall" && (
        <div className="hidden md:block border border-danger">
          <Suspense fallback={<div>Loading...</div>}>
            <BetPopup
              gameName={gameName}
              eventId={eventId}
              sportId={sportId}
              eventName={eventName}
              eventDateOrEventTime={eventDateOrEventTime}
              seriesName={seriesName}
              refetchCurrentBets={refetchCurrentBets}
              odds={normal?.filter((doc) => /(session)/.test(doc.gtype || ""))}
              isLoadingCurrentBets={isLoadingCurrentBets}
              myCurrentBets={myCurrentBets}
            />
          </Suspense>
        </div>
      )} */}

        {/* Khado */}
        {/* {isLoadingCombinedOdds ? (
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
        ) : khado?.some(
          (doc) => /(session)/.test(doc.gtype || "")
        ) ? (
          <Suspense fallback={<div>Loading...</div>}>
            <MatchKhado
              khadoData={khado
                .filter((doc) => /(session)/.test(doc.gtype || ""))
                .flatMap((doc) => doc || [])}
              myCurrentBets={myCurrentBets}
              mid={marketId}
              marketName="Khado"
            />
          </Suspense>
        ) : null} */}

        {/* Odd Even */}
        {/* {isLoadingCombinedOdds ? (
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
        ) : oddEven?.some(
          (doc) => /(session)/.test(doc.gtype || "")
        ) ? (
          <Suspense fallback={<div>Loading...</div>}>
            <MatchOddEven
              oddevenData={oddEven
                .filter((doc) => /(session)/.test(doc.gtype || ""))
                .flatMap((doc) => doc || [])}
              myCurrentBets={myCurrentBets}
              mid={marketId}
              marketName="Odd Even"
            />
          </Suspense>
        ) : null} */}

        {/* Meter */}
        {/* {isLoadingCombinedOdds ? (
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
        ) : meter?.some(
          (doc) => /(session)/.test(doc.gtype || "")
        ) ? (
          <Suspense fallback={<div>Loading...</div>}>
            <MatchMeter
              meterData={meter
                .filter((doc) => /(session)/.test(doc.gtype || ""))
                .flatMap((doc) => doc || [])}
              myCurrentBets={myCurrentBets}
              mid={marketId}
              marketName="Meter"
            />
          </Suspense>
        ) : null} */}

        {/* Additional Main Markets */}         
        {/* {isLoadingCombinedOdds ? (
          [1, 2].map((_, index) => (
            <div
              key={index}
              className="flex-shrink-0 py-2 px-4 md:py-2 text-white  rounded-md text-sm cursor-pointer w-full"
            >
              <Suspense fallback={<div>Loading...</div>}>
                <SkeletonLoader1 />
              </Suspense>
            </div>
          ))
        ) : (mainMarkets && mainMarkets.length>1 &&  
          mainMarkets.slice(1).map(market=>{
            return (
              <div key={market.mid}>
                  <Suspense key={market.mid} fallback={<div>Loading...</div>}>
                  <BookMakerOdds               
                  bookMakerOdds={market}
                  gameName={eventName}
                  mid={market.mid}
                  myCurrentBets={myCurrentBets}
                  marketName={market.market}
                />
              
              </Suspense>
               {placeBet && activeMarketId === market.mid && (
          <div className="hidden md:block">
            <Suspense fallback={<div>Loading...</div>}>
              <BetPopup
                gameName={gameName}
                eventId={eventId}
                sportId={sportId}
                eventName={eventName}
                eventDateOrEventTime={eventDateOrEventTime}
                seriesName={seriesName}
                refetchCurrentBets={refetchCurrentBets}
                odds={market}
                isLoadingCurrentBets={isLoadingCurrentBets}
                myCurrentBets={myCurrentBets}
              />
            </Suspense>
          </div>
        )}
              </div>
            )
          
          }) 
        )} */}

         {/* mobile Pending Bets */}
          <div className=" container   m-0 p-0">
            <Suspense fallback={<div>Loading...</div>}>
              <MyBetPopup
                showHeadingTab={false}
                headingName={"Pending Bet"}
                myCurrentBets={myCurrentBets}
              />
            </Suspense>
          </div>

        {/* Mobile Other Matches */}
        {/* <div className="md:hidden block mt-8">
        <OtherMatches
          sportType={gameName}
          currentEventId={eventId} 
        />
        </div> */}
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
                  beventId={beventId}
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
              {/* <MyBetPopup
                showHeadingTab={false}
                headingName={"Completed Bet"}
                myCurrentBets={myCompletedBets}
              /> */}
            </Suspense>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="container w-full justify-evenly items-start  md:p-0 px-1 ">
      <div className="lg:w-[calc(100%)] w-full">
        <div className="hidden md:block  ">       
          <Suspense fallback={<div>Loading...</div>}>
            <MatchDetailHeader
              eventName={eventName}
              eventDateOrEventTime={eventDateOrEventTime}
              eventId={eventId}
              sportId={sportId}
              gameName={gameName}
              isPlayFlag={isPlayFlag}
              activeTab={activeTab}
              beventId={beventId}
            />
          </Suspense>
        </div>

        {/* Mobile Screen - WITHOUT TABS, DIRECT CONTENT */}
        <div className="w-full block md:hidden ">
          <div className="w-full">
            {
              <>
                  <div className="relative block md:hidden">
                    <TvButton 
                      eventId={eventId} 
                      sportId={sportId}
                      podition="relative"
                      mobilePopupPosition="header"
                    /></div>
                <div className="h-[130px] overflow-y-auto px-[2px]">
                  <Suspense fallback={<div>Loading...</div>}>
                  <MatchDetailHeader
              eventName={eventName}
              eventDateOrEventTime={eventDateOrEventTime}
              eventId={eventId}
              sportId={sportId}
              gameName={gameName}
              isPlayFlag={isPlayFlag}
              activeTab={activeTab}
              beventId={beventId}
                  />
                </Suspense>
                </div>                
                {/* DIRECT CONTENT WITHOUT TABS - Always show tab1 content */}
                {renderContent("tab1")}
              </>
            }
          </div>
          {/* toss winner k liye  */}
          <div className="mb-4">
  {!!BookMakerOdds.length && BookMakerOdds.map(market => {
    if (market.market?.toLowerCase().includes('toss')) {
      return (
        <div key={market.mid} className="toss-market">
          <h3 className="text-lg font-bold">Toss Winner</h3>
          <MatchOdds
            matchOdds={market}
            gameName={eventName}
            mid={market.mid}
            myCurrentBets={myCurrentBets}
            marketName="Toss"
          />
        </div>
      )
    }
    return null;
  })}
</div>
        </div>
        {/* Desktop Screen - SAME AS BEFORE */}
        <div className="hidden md:block">
          {/* All the market components same as mobile */}
          {renderContent("tab1")}

          {/* Bet Popup */}
          {/* <div className="">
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
                      : betData?.oddType == "fancy"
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
          </div> */}

          {/* Pending Bets */}
          <div className="">
            <Suspense fallback={<div>Loading...</div>}>
              {/* <MyBetPopup
                showHeadingTab={false}
                headingName={"Pending Bet"}
                myCurrentBets={myCurrentBets}
              /> */}
            </Suspense>
          </div>
        </div>
      </div>

      {/* Bet Popup For Mobile Screen - Will show below the component where bet was placed */}
      <div className="md:hidden">
        {placeBet && (
          <div className="fixed w-full h-full bg-opacity-60 bottom-0 left-0 z-10">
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
                    : betData?.oddType == "fancy"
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

      {/* <div className="mt-8">        
      </div> */}         

      {/* Other Matches for Desktop */}
      <div className="mt-8 md:mt-18">
        <Crousel
        />
        <OtherMatches
          sportType={gameName}
          currentEventId={eventId} 
        />
      </div>
      <div className="relative hidden md:block"><TvButton/></div>
    </div>
  );
};

export default GameDetails;





// // bsf666 designing
// import React, { useContext, useState, Suspense, lazy, useMemo } from "react";
// import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
// import { useQuery } from "react-query";
// import { useCookies } from "react-cookie";
// import { PlaceBetUseContext } from "../Context/placeBetContext";
// import useScrollFixed from "../hook/useFixed";
// import { decodedTokenData } from "../helpers/auth";
// import { getMyCurrentBets } from "../helpers/currentBet";
// import { getMySportBetHistory } from "../helpers/betHistory";
// // import { getCricketMatchesList } from "../helpers/cricket";
// import moment from "moment";
// import tvIcon from "../assets/smart-tv.png";
// import { getSocket } from "../utils/socketClient";
// import { useEffect } from "react";
// import OtherMatches from "../component/OtherMatches";
// import MatchKhado from "../component/GameDetails/MatchKhado";
// import MatchOddEven from "../component/GameDetails/MatchOddEven";
// import MatchMeter from "../component/GameDetails/MatchMeter";
// import MatchOdds from "../component/GameDetails/MatchOdds";
// import TvButton from './TvButton'
// // Lazy load components
// const MatchDetailHeader = lazy(() => import("../component/MatchDetailHeader"));
// const MatchNormal = lazy(() => import("../component/GameDetails/MatchNormal"));
// const BookMakerOdds = lazy(() =>
//   import("../component/GameDetails/BookMakerOdds")
// );
// const BetPopup = lazy(() => import("../PopUps/BetPopup"));
// const MobileBetPopup = lazy(() => import("../PopUps/MobileBetPopup"));
// const MyBetPopup = lazy(() => import("../PopUps/MyBetPopup"));
// const VideoPopup = lazy(() => import("../PopUps/VideoPopup"));
// const SkeletonLoader1 = lazy(() => import("../loaders/SkeletonLoader1"));

// const GameDetails = () => {
//   const [activeTab, setActiveTab] = useState("tab1"); 
//   const location = useLocation();

//   // Navigate
//   const navigate = useNavigate();

//   // Context for PlaceBet
//   const { placeBet, setPlaceBet, betData, setData,activeMarketId,setActiveMarketId } =
//     useContext(PlaceBetUseContext);

//   // Scroll Context
//   const isFixed = useScrollFixed();

//   // Handle Active Tab
//   const handleClick = (tab) => {
//     setActiveTab(tab);
//   };

//   // Fetching User Details
//   const [cookies, setCookie, removeCookie] = useCookies(["user"]);

//   // Decode token safely
//   const { __type: userType, userId } = cookies.token
//     ? decodedTokenData(cookies) || {}
//     : {};

//   // Extracting eventId, gameName, and sportId from URL parameters
//   const { eventId, gameName, sportId } = useParams();

//   // Extract query parameter from the URL using URLSearchParams
//   const params = new URLSearchParams(location.search);
//   const isPlayFlag = params.get("isPlayFlag");
//   const eventName = params.get("eventName");
//   const seriesName = params.get("seriesName");
//   const eventDateOrEventTime = params.get("eventDateOrEventTime");
//   const marketId = params.get("marketId");
//   const {item} = location.state;
//   const beventId= item.beventId;
//   const bmarketId = item.bmarketId;

//   // MatchOdds State
//   const [matchOdds, setMatchOdds] = useState(null);

//   // bookmakerOdds State
//   const [bookmakerOdds, setBookmakerOdds] = useState(null);
//   const [mainMarkets, setMainMarkets] = useState(null);
//     console.log('matchoddds',mainMarkets)
//   const [overByOver, setOverByOver] = useState(null);
//   const [oddEven, setOddEven] = useState(null);
//   const [khado, setKhado] = useState(null);
//   const [ballByBall, setBallByBall] = useState(null);
//   const [meter, setMeter] = useState(null);
//   const [normal, setNormal] = useState(null);
//   // Fancy State
//   const [fancyOdds, setFancyOdds] = useState(null);
//      console.log('NORMALSDATA',normal)
//   // Get Cricket Matches List
//   // const {
//   //   isLoading: isLoadingCricket,
//   //   data: dataCricket,
//   //   refetch: isrefetchCricket,
//   // } = useQuery(["cricket", { cookies }], () => getCricketMatchesList(cookies), {
//   //   enabled: !!cookies?.token,
//   //   keepPreviousData: true, 
//   //   refetchOnWindowFocus: false,
//   //   refetchIntervalInBackground: false,
//   // });

//   // Loading State
//   const [isLoadingCombinedOdds, setIsLoadingCombinedOdds] = useState(true);

//   // ---------------- SOCKET LISTENER FOR GAME DATA ----------------
//   useEffect(() => {
//     if (!userId || !eventId || !sportId) return;

//     const socket = getSocket(userId);
//     if (!socket) return;

//     const roomName = `${eventId}_${sportId}`;

//     const joinRoom = () => {
//       socket.emit("joinEvent", eventId, sportId, isPlayFlag);
//       console.log("Joined room:", roomName);
//     };

//     const handleGameData = (data) => {
//        console.log(data);

//       setBookmakerOdds(data?.data?.bookmaker_markets || []);
//       setNormal(data?.data?.normal || []);
//       setOverByOver(data?.data?.over_by_over || []);
//       setBallByBall(data?.data?.ball_by_ball || []);
//       setOddEven(data?.data?.oddeven || []);
//       setKhado(data?.data?.Khado || []);
//       setMeter(data?.data?.Meter || []);
//       setFancyOdds(data?.data?.fancyOdds || []);
//       setMainMarkets(data?.data?.match_odds_markets || []);
//       setIsLoadingCombinedOdds(false);
//     };

//     // console.log('suthar g',handleGameData)

//     const handleConnect = () => {
//       console.log("Socket connected/reconnected");
//       joinRoom();
//     };

//     const handleOnline = () => {
//       if (!socket.connected) {
//         console.log("Browser online, forcing socket reconnect");
//         socket.connect();
//       } else {
//         joinRoom();
//       }
//     };

//     const handleVisibilityChange = () => {
//       if (document.visibilityState === "visible") joinRoom();
//     };

//     // Clean up BEFORE adding listeners
//     socket.off("gameData", handleGameData);
//     socket.off("connect", handleConnect);

//     // Add listeners
//     socket.on("gameData", handleGameData);
//     socket.on("connect", handleConnect);
//     window.addEventListener("online", handleOnline);
//     document.addEventListener("visibilitychange", handleVisibilityChange);

//     // Join if already connected
//     if (socket.connected) joinRoom();

//     return () => {
//       console.log("Leaving room:", roomName);
//       socket.emit("leaveEvent", eventId, sportId);

//       socket.off("gameData", handleGameData);
//       socket.off("connect", handleConnect);
//       window.removeEventListener("online", handleOnline);
//       document.removeEventListener("visibilitychange", handleVisibilityChange);

//       setIsLoadingCombinedOdds(true);
//     };
//   }, [userId, eventId, sportId, isPlayFlag]);

//   // ------------------------ Get my current bets ----------------------
//   const {
//     isLoading: isLoadingCurrentBets,
//     data: myCurrentBets,
//     refetch: refetchCurrentBets,
//   } = useQuery(
//     ["myCurrentBets", { cookies, eventId }],
//     () => getMyCurrentBets({ cookies, eventId }),
//     {
//       enabled: !!cookies?.token && !!eventId,
//       keepPreviousData: true,
//       refetchOnWindowFocus: true,
//     }
//   );

//   // Fetching Completed Sport Bet History Of Event
//   const { data: myCompletedBets, refetch: refetchSportBetHistory } = useQuery(
//     ["getMySportBetHistory", { cookies, eventId }],
//     ({ queryKey }) => {
//       const [, { cookies, eventId }] = queryKey;
//       return getMySportBetHistory({ cookies, eventId });
//     },
//     {
//       enabled: !!cookies?.token && !!eventId,
//       keepPreviousData: true,
//       refetchOnWindowFocus: true,
//     }
//   );

//   //for mobile screens - WITHOUT TABS
//   const renderContent = (tab) => {
//     const renderMatchOdds = () => (
//       <>
//         {/* Main Markets */}
//    {isLoadingCombinedOdds ? (
//   [1].map((_, index) => (
//     <div
//       key={index}
//       className="flex-shrink-0 py-2 px-4 md:py-2 text-white rounded-md text-sm cursor-pointer w-full"
//     >
//       <Suspense fallback={<div>Loading...</div>}>
//         <SkeletonLoader1 />
//       </Suspense>
//     </div>
//   ))
// ) : (mainMarkets && mainMarkets[0] && 
//   <div key={`market-${mainMarkets[0].mid}`}>
//     <Suspense fallback={<div>Loading...</div>}>
//       <MatchOdds
//         matchOdds={mainMarkets[0]}
//         gameName={eventName}
//         mid={mainMarkets[0].mid}
//         myCurrentBets={myCurrentBets}
//         marketName={mainMarkets[0].market}
//       />
//     </Suspense>    
//     {/* ✅ DESKTOP BETPOPUP FOR THIS MARKET */}
//     {placeBet && activeMarketId === mainMarkets[0].mid && (
//       <div className="hidden md:block ">
//         <Suspense fallback={<div>Loading...</div>}>
//           <BetPopup
//             gameName={gameName}
//             eventId={eventId}
//             sportId={sportId}
//             eventName={eventName}
//             eventDateOrEventTime={eventDateOrEventTime}
//             seriesName={seriesName}
//             refetchCurrentBets={refetchCurrentBets}
//             odds={matchOdds?.data?.matchOdds ?? []}
//             isLoadingCurrentBets={isLoadingCurrentBets}
//             myCurrentBets={myCurrentBets}
//           />
//         </Suspense>
//       </div>
//     )}
//   </div>
// )}
//         {/* {isLoadingCombinedOdds ? (
//           [1].map((_, index) => (
//             <div
//               key={index}
//               className="flex-shrink-0 py-2 px-4 md:py-2 text-white rounded-md text-sm cursor-pointer w-full"
//             >
//               <Suspense fallback={<div>Loading...</div>}>
//                 <SkeletonLoader1 />
//               </Suspense>
//             </div>
//           ))
//         ) : (mainMarkets && mainMarkets[0] && 
//           <Suspense key={mainMarkets[0].mid} fallback={<div>Loading...</div>}>
//             <MatchOdds
//               matchOdds={mainMarkets[0]}
//               gameName={eventName}
//               mid={mainMarkets[0].mid}
//               myCurrentBets={myCurrentBets}
//               marketName={mainMarkets[0].market}
//             />
//           </Suspense>
        

//         )} */}

//         {/* Bookmaker Odds */}
//         {isLoadingCombinedOdds ? (
//           [1, 2].map((_, index) => (
//             <div
//               key={index}
//               className="flex-shrink-0 py-2 px-4 md:py-2 text-white rounded-md text-sm cursor-pointer w-full"
//             >
//               <Suspense fallback={<div>Loading...</div>}>
//                 <SkeletonLoader1 />
//               </Suspense>
//             </div>
//           ))
//         ) : (bookmakerOdds && bookmakerOdds.length &&  
//           bookmakerOdds.map(market=>{
//             return <div>
//              <Suspense key={market.mid} fallback={<div>Loading...</div>}>
//                 <BookMakerOdds
               
//                   bookMakerOdds={market}
//                   gameName={eventName}
//                   mid={market.mid}
//                   myCurrentBets={myCurrentBets}
//                   marketName={market.market}
//                 />
//               </Suspense>
//   {placeBet && betData?.oddType === "bookmaker_markets" && betData?.mid === market.mid &&(
//            <div className="hidden md:block ">
//         <Suspense fallback={<div>Loading...</div>}>
//           <BetPopup
//             gameName={gameName}
//             eventId={eventId}
//             sportId={sportId}
//             eventName={eventName}
//             eventDateOrEventTime={eventDateOrEventTime}
//             seriesName={seriesName}
//             refetchCurrentBets={refetchCurrentBets}
//             odds={market}
//             isLoadingCurrentBets={isLoadingCurrentBets}
//             myCurrentBets={myCurrentBets}
//           />
//         </Suspense>
//       </div>
//         )}
//            </div>


//           }) 
//         )}
       

//         {/* Normal */}
//         {isLoadingCombinedOdds ? (
//           [1, 2].map((_, index) => (
//             <div
//               key={index}
//               className="flex-shrink-0 py-2 px-4 md:py-2 text-white rounded-md text-sm cursor-pointer w-full"
//             >
//               <Suspense fallback={<div>Loading...</div>}>
//                 <SkeletonLoader1 />
//               </Suspense>
//             </div>
//           ))
//         ) : normal?.some(
//           (doc) => /(session)/.test(doc.gtype || "")
//         ) ? (
//           <Suspense fallback={<div>Loading...</div>}>
//             <MatchNormal
//               normalData={normal
//                 ?.filter((doc) => /(session)/.test(doc.gtype || ""))
//                 .flatMap((doc) => doc || [])}
//               myCurrentBets={myCurrentBets}
//               mid={normal[0].mid || "12345"}
//               marketName="SESSION"
//             />
//           </Suspense>
//         ) : null}
//         {/* ✅ DESKTOP BETPOPUP FOR SESSION MARKETS - YAHI ADD KARO */}
//       {placeBet && betData?.oddType === "fancy" && (
//         <div className="hidden md:block">
//           <Suspense fallback={<div>Loading...</div>}>
//             <BetPopup
//               gameName={gameName}
//               eventId={eventId}
//               sportId={sportId}
//               eventName={eventName}
//               eventDateOrEventTime={eventDateOrEventTime}
//               seriesName={seriesName}
//               refetchCurrentBets={refetchCurrentBets}
//               odds={normal?.filter((doc) => /(session)/.test(doc.gtype || ""))}
//               isLoadingCurrentBets={isLoadingCurrentBets}
//               myCurrentBets={myCurrentBets}
//             />
//           </Suspense>
//         </div>
//       )}

//         {/* Over By Over */}
//         {/* {isLoadingCombinedOdds ? (
//           [1, 2].map((_, index) => (
//             <div
//               key={index}
//               className="flex-shrink-0 py-2 px-4 md:py-2 text-white rounded-md text-sm cursor-pointer w-full"
//             >
//               <Suspense fallback={<div>Loading...</div>}>
//                 <SkeletonLoader1 />
//               </Suspense>
//             </div>
//           ))
//         ) : overByOver?.some(
//           (doc) => /(session)/.test(doc.gtype || "")
//         ) ? (
//           <Suspense fallback={<div>Loading...</div>}>
//             <MatchNormal
//               normalData={overByOver
//                 .filter((doc) => /(session)/.test(doc.gtype || ""))
//                 .flatMap((doc) => doc || [])}
//               myCurrentBets={myCurrentBets}
//               mid={marketId}
//               marketName="Over By Over"
//             />
//           </Suspense>
//         ) : null}
//         {placeBet && betData?.oddType === "fancy" && betData?.oddSubType === "overByOver" && (
//         <div className="hidden md:block border border-info">
//           <Suspense fallback={<div>Loading...</div>}>
//             <BetPopup
//               gameName={gameName}
//               eventId={eventId}
//               sportId={sportId}
//               eventName={eventName}
//               eventDateOrEventTime={eventDateOrEventTime}
//               seriesName={seriesName}
//               refetchCurrentBets={refetchCurrentBets}
//               odds={normal?.filter((doc) => /(session)/.test(doc.gtype || ""))}
//               isLoadingCurrentBets={isLoadingCurrentBets}
//               myCurrentBets={myCurrentBets}
//             />
//           </Suspense>
//         </div>
//       )} */}

//         {/* Ball By Ball */}
//         {/* {isLoadingCombinedOdds ? (
//           [1, 2].map((_, index) => (
//             <div
//               key={index}
//               className="flex-shrink-0 py-2 px-4 md:py-2 text-white rounded-md text-sm cursor-pointer w-full"
//             >
//               <Suspense fallback={<div>Loading...</div>}>
//                 <SkeletonLoader1 />
//               </Suspense>
//             </div>
//           ))
//         ) : ballByBall?.some(
//           (doc) => /(session)/.test(doc.gtype || "")
//         ) ? (
//           <Suspense fallback={<div>Loading...</div>}>
//             <MatchNormal
//               normalData={ballByBall
//                 .filter((doc) => /(session)/.test(doc.gtype || ""))
//                 .flatMap((doc) => doc || [])}
//               myCurrentBets={myCurrentBets}
//               mid={marketId}
//               marketName="Ball By Ball"
//             />
//           </Suspense>
//         ) : null}
//          {placeBet && betData?.oddType === "ballByBall" && (
//         <div className="hidden md:block border border-danger">
//           <Suspense fallback={<div>Loading...</div>}>
//             <BetPopup
//               gameName={gameName}
//               eventId={eventId}
//               sportId={sportId}
//               eventName={eventName}
//               eventDateOrEventTime={eventDateOrEventTime}
//               seriesName={seriesName}
//               refetchCurrentBets={refetchCurrentBets}
//               odds={normal?.filter((doc) => /(session)/.test(doc.gtype || ""))}
//               isLoadingCurrentBets={isLoadingCurrentBets}
//               myCurrentBets={myCurrentBets}
//             />
//           </Suspense>
//         </div>
//       )} */}

//         {/* Khado */}
//         {/* {isLoadingCombinedOdds ? (
//           [1, 2].map((_, index) => (
//             <div
//               key={index}
//               className="flex-shrink-0 py-2 px-4 md:py-2 text-white rounded-md text-sm cursor-pointer w-full"
//             >
//               <Suspense fallback={<div>Loading...</div>}>
//                 <SkeletonLoader1 />
//               </Suspense>
//             </div>
//           ))
//         ) : khado?.some(
//           (doc) => /(session)/.test(doc.gtype || "")
//         ) ? (
//           <Suspense fallback={<div>Loading...</div>}>
//             <MatchKhado
//               khadoData={khado
//                 .filter((doc) => /(session)/.test(doc.gtype || ""))
//                 .flatMap((doc) => doc || [])}
//               myCurrentBets={myCurrentBets}
//               mid={marketId}
//               marketName="Khado"
//             />
//           </Suspense>
//         ) : null} */}

//         {/* Odd Even */}
//         {/* {isLoadingCombinedOdds ? (
//           [1, 2].map((_, index) => (
//             <div
//               key={index}
//               className="flex-shrink-0 py-2 px-4 md:py-2 text-white rounded-md text-sm cursor-pointer w-full"
//             >
//               <Suspense fallback={<div>Loading...</div>}>
//                 <SkeletonLoader1 />
//               </Suspense>
//             </div>
//           ))
//         ) : oddEven?.some(
//           (doc) => /(session)/.test(doc.gtype || "")
//         ) ? (
//           <Suspense fallback={<div>Loading...</div>}>
//             <MatchOddEven
//               oddevenData={oddEven
//                 .filter((doc) => /(session)/.test(doc.gtype || ""))
//                 .flatMap((doc) => doc || [])}
//               myCurrentBets={myCurrentBets}
//               mid={marketId}
//               marketName="Odd Even"
//             />
//           </Suspense>
//         ) : null} */}

//         {/* Meter */}
//         {/* {isLoadingCombinedOdds ? (
//           [1, 2].map((_, index) => (
//             <div
//               key={index}
//               className="flex-shrink-0 py-2 px-4 md:py-2 text-white rounded-md text-sm cursor-pointer w-full"
//             >
//               <Suspense fallback={<div>Loading...</div>}>
//                 <SkeletonLoader1 />
//               </Suspense>
//             </div>
//           ))
//         ) : meter?.some(
//           (doc) => /(session)/.test(doc.gtype || "")
//         ) ? (
//           <Suspense fallback={<div>Loading...</div>}>
//             <MatchMeter
//               meterData={meter
//                 .filter((doc) => /(session)/.test(doc.gtype || ""))
//                 .flatMap((doc) => doc || [])}
//               myCurrentBets={myCurrentBets}
//               mid={marketId}
//               marketName="Meter"
//             />
//           </Suspense>
//         ) : null} */}

//         {/* Additional Main Markets */}


         
//         {isLoadingCombinedOdds ? (
//           [1, 2].map((_, index) => (
//             <div
//               key={index}
//               className="flex-shrink-0 py-2 px-4 md:py-2 text-white rounded-md text-sm cursor-pointer w-full"
//             >
//               <Suspense fallback={<div>Loading...</div>}>
//                 <SkeletonLoader1 />
//               </Suspense>
//             </div>
//           ))
//         ) : (mainMarkets && mainMarkets.length>1 &&  
//           mainMarkets.slice(1).map(market=>{
//             return (
//               <div key={market.mid}>
//                   <Suspense key={market.mid} fallback={<div>Loading...</div>}>
//                 <MatchOdds
//                   matchOdds={market}
//                   gameName={eventName}
//                   mid={market.mid}
//                   myCurrentBets={myCurrentBets}
//                   marketName={market.market}   
//                 />
//               </Suspense>
//                {placeBet && activeMarketId === market.mid && (
//           <div className="hidden md:block">
//             <Suspense fallback={<div>Loading...</div>}>
//               <BetPopup
//                 gameName={gameName}
//                 eventId={eventId}
//                 sportId={sportId}
//                 eventName={eventName}
//                 eventDateOrEventTime={eventDateOrEventTime}
//                 seriesName={seriesName}
//                 refetchCurrentBets={refetchCurrentBets}
//                 odds={market}
//                 isLoadingCurrentBets={isLoadingCurrentBets}
//                 myCurrentBets={myCurrentBets}
//               />
//             </Suspense>
//           </div>
//         )}
//               </div>
//             )
          
//           }) 
//         )}

//          {/* mobile Pending Bets */}
//           <div className="block container md:hidden  m-0 p-0">
//             <Suspense fallback={<div>Loading...</div>}>
//               <MyBetPopup
//                 showHeadingTab={false}
//                 headingName={"Pending Bet"}
//                 myCurrentBets={myCurrentBets}
//               />
//             </Suspense>
//           </div>

//         {/* Mobile Other Matches */}
//         <div className="md:hidden block mt-8">
//           <OtherMatches
//             sportType={gameName}
//             currentEventId={eventId} 
//           />
//         </div>
//       </>
//     );

//     switch (tab) {
//       case "tab1":
//       case "tab3":
//         return (
//           <div>
//             {tab === "tab3" && (
//               <Suspense fallback={<div>Loading...</div>}>
//                 <VideoPopup
//                   showHeadingTab={false}
//                   showStreaming={true}
//                   eventId={eventId}
//                   sportId={sportId}
//                   beventId={beventId}
//                   streamingStatus={isPlayFlag}
//                 />
//               </Suspense>
//             )}
//             {renderMatchOdds()}
//           </div>
//         );
//       case "tab2":
//         return (
//           <div className="">
//             <Suspense fallback={<div>Loading...</div>}>
//               <MyBetPopup
//                 showHeadingTab={false}
//                 headingName={"Pending Bet"}
//                 myCurrentBets={myCurrentBets}
//               />
//             </Suspense>
//           </div>
//         );
//       case "tab4":
//         return (
//           <div className="">
//             <Suspense fallback={<div>Loading...</div>}>
//               <MyBetPopup
//                 showHeadingTab={false}
//                 headingName={"Completed Bet"}
//                 myCurrentBets={myCompletedBets}
//               />
//             </Suspense>
//           </div>
//         );
//       default:
//         return null;
//     }
//   };

//   return (
//     <div className="container w-full justify-evenly items-start  md:p-0 px-1 ">
//       <div className="lg:w-[calc(100%)] w-full">
//         <div className="hidden md:block  ">
       
//           <Suspense fallback={<div>Loading...</div>}>
//             <MatchDetailHeader
//               eventName={eventName}
//               eventDateOrEventTime={eventDateOrEventTime}
//               eventId={eventId}
//               sportId={sportId}
//               gameName={gameName}
//               isPlayFlag={isPlayFlag}
//               activeTab={activeTab}
//               beventId={beventId}
//             />
//           </Suspense>
//         </div>

//         {/* Mobile Screen - WITHOUT TABS, DIRECT CONTENT */}
//         <div className="w-full block md:hidden ">
//           <div className="w-full">
//             {
//               <>
//                   <div className="relative block md:hidden">
//                     <TvButton 
//                       eventId={eventId} 
//                       sportId={sportId}
//                       podition="relative"
//                       mobilePopupPosition="header"
//                     /></div>
//                 <div className="h-[130px] overflow-y-auto px-[2px]">
//                   <Suspense fallback={<div>Loading...</div>}>
//                   <MatchDetailHeader
//                     eventName={eventName}
//                     eventDateOrEventTime={eventDateOrEventTime}
//                     eventId={eventId}
//                     sportId={sportId}
//                     gameName={gameName}
//                     isPlayFlag={isPlayFlag}
//                     activeTab={activeTab}
//                   />
//                 </Suspense>
//                 </div>                
//                 {/* DIRECT CONTENT WITHOUT TABS - Always show tab1 content */}
//                 {renderContent("tab1")}
//               </>
//             }
//           </div>
//           {/* toss winner k liye  */}
//           <div className="mb-4">
//   {mainMarkets && mainMarkets.map(market => {
//     if (market.market?.toLowerCase().includes('toss')) {
//       return (
//         <div key={market.mid} className="toss-market">
//           <h3 className="text-lg font-bold">Toss Winner</h3>
//           <MatchOdds
//             matchOdds={market}
//             gameName={eventName}
//             mid={market.mid}
//             myCurrentBets={myCurrentBets}
//             marketName="Toss"
//           />
//         </div>
//       )
//     }
//     return null;
//   })}
// </div>
//         </div>
//         {/* Desktop Screen - SAME AS BEFORE */}
//         <div className="hidden md:block">
//           {/* All the market components same as mobile */}
//           {renderContent("tab1")}

//           {/* Bet Popup */}
//           {/* <div className="">
//             {placeBet && (  
//               <Suspense fallback={<div>Loading...</div>}>
//                 <BetPopup
//                   gameName={gameName}
//                   eventId={eventId}
//                   sportId={sportId}
//                   eventName={eventName}
//                   eventDateOrEventTime={eventDateOrEventTime}
//                   seriesName={seriesName}
//                   refetchCurrentBets={refetchCurrentBets}
//                   odds={
//                     betData?.oddType == "match_odds"
//                       ? matchOdds?.data?.matchOdds ?? []
//                       : betData?.oddType == "bookmaker"
//                       ? bookmakerOdds?.[0]?.bm1 ?? []
//                       : betData?.oddType == "fancy"
//                       ? betData?.oddSubType == "normal"
//                         ? fancyOdds?.data?.fancyOdds
//                         : null
//                       : null
//                   }
//                   isLoadingCurrentBets={isLoadingCurrentBets}
//                   myCurrentBets={myCurrentBets}
//                 />
//               </Suspense>
//             )}
//           </div> */}

//           {/* Pending Bets */}
//           <div className="">
//             <Suspense fallback={<div>Loading...</div>}>
//               <MyBetPopup
//                 showHeadingTab={false}
//                 headingName={"Pending Bet"}
//                 myCurrentBets={myCurrentBets}
//               />
//             </Suspense>
//           </div>
//         </div>
//       </div>

//       {/* Bet Popup For Mobile Screen - Will show below the component where bet was placed */}
//       <div className="md:hidden">
//         {placeBet && (
//           <div className="fixed w-full h-full bg-opacity-60 bottom-0 left-0 z-10">
//             <Suspense fallback={<div>Loading...</div>}>
//               <MobileBetPopup
//                 gameName={gameName}
//                 eventId={eventId}
//                 sportId={sportId}
//                 eventName={eventName}
//                 eventDateOrEventTime={eventDateOrEventTime}
//                 seriesName={seriesName}
//                 refetchCurrentBets={refetchCurrentBets}
//                 odds={
//                   betData?.oddType == "match_odds"
//                     ? matchOdds?.data?.matchOdds ?? []
//                     : betData?.oddType == "bookmaker"
//                     ? bookmakerOdds?.[0]?.bm1 ?? [] ?? []
//                     : betData?.oddType == "fancy"
//                     ? betData?.oddSubType == "normal"
//                       ? fancyOdds?.data?.fancyOdds
//                       : null
//                     : null
//                 }
//                 isLoadingCurrentBets={isLoadingCurrentBets}
//                 myCurrentBets={myCurrentBets}
//               />
//             </Suspense>
//           </div>
//         )}
//       </div>

      
         

//       {/* Other Matches for Desktop */}
//       <div className="mt-8 hidden md:block">
//         <OtherMatches
//           sportType={gameName}
//           currentEventId={eventId} 
//         />
//       </div>
//       <div className="relative hidden md:block"><TvButton/></div>
//     </div>
//   );
// };

// export default GameDetails;

