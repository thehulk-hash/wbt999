import React, { useState, useRef, useEffect, useContext, useMemo, useCallback } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useCookies } from "react-cookie";
import { useQuery } from "react-query";
import cricketBall from "../assets/Cricket_ball.svg";
// import {
//   getCricketMatchesList,
//   getSoccerMatchesList,
//   getTennisMatchesList,
// } from "../helpers/cricket";
import { decodedTokenData, isAuthenticated, signout } from "../helpers/auth";
import moment from "moment";
import tvIcon from "../assets/smart-tv.png";
// import fancyIcon from "../assets/ic_fancy.png";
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
// import { getSportsList } from "../helpers/sportslist";
import {
  getIntCasinoGamesList,
  getSingleGameLaunchUrl,
} from "../helpers/intcasino";
import ErrorPopup from "../PopUps/ErrorPopup";
import IntCasinoInfoPopup from "../PopUps/IntCasinoInfoPopup";
import { SearchUseContext } from "../Context/searchContext";
import SkeletonLoader1 from "../loaders/SkeletonLoader1";
import SkeletonLoader2 from "../loaders/SkeletonLoader2";
import { getSocket } from "../utils/socketClient";
import { decodeBinary } from "../utils/binaryEncodeDecode";
// Cricket SVG Icon
const CricketIcon = () => (
  <svg x="0px" y="0px" viewBox="0 0 400 400" width="20px" height="20px" className="pull-left" style={{enableBackground: "new 0 0 400 400"}}>
    <g>
      <g transform="translate(0 -540.36)">
        <g>
          <g>
            <path d="M79.55,588.46h-15.6v-0.1c-13.2,0-24,10.8-24,24v328h15.6v-327.9c0-4.8,3.6-8.4,8.4-8.4h15.6c4.8,0,8.4,3.6,8.4,8.4 v327.9h15.6v-327.9C103.55,599.26,92.75,588.46,79.55,588.46z" fill="#FFFFFF"></path>
            <path d="M336.05,588.46h-16.8v-0.1c-13.2,0-24,10.8-24,24v328h16.8v-327.9c0-4.8,2.4-8.4,7.2-8.4h16.8c3.6,0,7.2,3.6,7.2,8.4 v327.9h16.8v-327.9C360.05,599.26,349.25,588.46,336.05,588.46z" fill="#FFFFFF"></path>
            <path d="M207.75,588.46h-15.6v-0.1c-13.2,0-24,10.8-24,24v328h15.6v-327.9c0-4.8,3.6-8.4,8.4-8.4h15.6c4.8,0,8.4,3.6,8.4,8.4 v327.9h15.6v-327.9C231.75,599.26,220.95,588.46,207.75,588.46z" fill="#FFFFFF"></path>
            <path d="M64.05,572.76h24v7.2c0,4.8,3.6,8.4,8.4,8.4h79.1c4.8,0,8.4-3.6,8.4-8.4v-7.2h32.4v7.2c0,4.8,3.6,8.4,7.2,8.4h80.3 c4.8,0,8.4-3.6,8.4-8.4v-7.2h24c10.8,0,10.8-16.8,0-16.8h-24v-7.2c0-4.8-3.6-8.4-8.4-8.4h-80.3c-3.6,0-7.2,3.6-7.2,8.4v7.2h-32.4 v-7.2c0-4.8-3.6-8.4-8.4-8.4h-79.1c-1.2,0-1.2,0-1.2,0c-3.6,0-7.2,3.6-7.2,8.4v7.2h-24c0,0,0,0-1.2,0 C52.05,557.16,53.25,572.76,64.05,572.76z M232.05,555.96h63.5v16.8h-63.5V555.96z M103.85,555.96h64.7v16.8h-64.7V555.96z" fill="#FFFFFF"></path>
          </g>
        </g>
      </g>
    </g>
  </svg>
);
// Soccer SVG Icon
const SoccerIcon = () => (
  <svg x="0px" y="0px" width="20px" height="20px" viewBox="0 0 72.371 72.372" className="pull-left" style={{enableBackground: "new 0 0 72.371 72.372"}}>
    <g>
      <g>
        <path d="M22.57,2.648c-4.489,1.82-8.517,4.496-11.971,7.949C7.144,14.051,4.471,18.08,2.65,22.568C0.892,26.904,0,31.486,0,36.186 c0,4.699,0.892,9.281,2.65,13.615c1.821,4.489,4.495,8.518,7.949,11.971c3.454,3.455,7.481,6.129,11.971,7.949 c4.336,1.76,8.917,2.649,13.617,2.649c4.7,0,9.28-0.892,13.616-2.649c4.488-1.82,8.518-4.494,11.971-7.949 c3.455-3.453,6.129-7.48,7.949-11.971c1.758-4.334,2.648-8.916,2.648-13.615c0-4.7-0.891-9.282-2.648-13.618 c-1.82-4.488-4.496-8.518-7.949-11.971s-7.479-6.129-11.971-7.949C45.467,0.891,40.887,0,36.187,0 C31.487,0,26.906,0.891,22.57,2.648z M9.044,51.419c-1.743-1.094-3.349-2.354-4.771-3.838c-2.172-6.112-2.54-12.729-1.101-19.01 c0.677-1.335,1.447-2.617,2.318-3.845c0.269-0.379,0.518-0.774,0.806-1.142l8.166,4.832c0,0.064,0,0.134,0,0.205 c-0.021,4.392,0.425,8.752,1.313,13.049c0.003,0.02,0.006,0.031,0.01,0.049l-6.333,9.93C9.314,51.579,9.177,51.503,9.044,51.419z M33.324,68.206c1.409,0.719,2.858,1.326,4.347,1.82c-6.325,0.275-12.713-1.207-18.36-4.447L33,68.018 C33.105,68.085,33.212,68.149,33.324,68.206z M33.274,65.735L17.12,62.856c-1.89-2.295-3.59-4.723-5.051-7.318 c-0.372-0.66-0.787-1.301-1.102-1.99l6.327-9.92c0.14,0.035,0.296,0.072,0.473,0.119c3.958,1.059,7.986,1.812,12.042,2.402 c0.237,0.033,0.435,0.062,0.604,0.08l7.584,13.113c-1.316,1.85-2.647,3.69-4.007,5.51C33.764,65.155,33.524,65.446,33.274,65.735z M60.15,60.149c-1.286,1.287-2.651,2.447-4.08,3.481c-0.237-1.894-0.646-3.75-1.223-5.563l8.092-15.096 c2.229-1.015,4.379-2.166,6.375-3.593c0.261-0.185,0.478-0.392,0.646-0.618C69.374,46.561,66.104,54.196,60.15,60.149z M59.791,40.571c0.301,0.574,0.598,1.154,0.896,1.742l-7.816,14.58c-0.045,0.01-0.088,0.02-0.133,0.026 c-4.225,0.789-8.484,1.209-12.779,1.229l-7.8-13.487c1.214-2.254,2.417-4.517,3.61-6.781c0.81-1.536,1.606-3.082,2.401-4.627 l16.143-1.658C56.29,34.495,58.163,37.457,59.791,40.571z M56.516,23.277c-0.766,2.023-1.586,4.025-2.401,6.031l-15.726,1.615 c-0.188-0.248-0.383-0.492-0.588-0.725c-1.857-2.103-3.726-4.193-5.592-6.289c0.017-0.021,0.034-0.037,0.051-0.056 c-0.753-0.752-1.508-1.504-2.261-2.258l4.378-13.181c0.302-0.08,0.606-0.147,0.913-0.18c2.38-0.242,4.763-0.516,7.149-0.654 c1.461-0.082,2.93-0.129,4.416-0.024l10.832,12.209C57.314,20.943,56.95,22.124,56.516,23.277z M60.15,12.221 c2.988,2.99,5.302,6.402,6.938,10.047c-2.024-1.393-4.188-2.539-6.463-3.473c-0.354-0.146-0.717-0.275-1.086-0.402L48.877,6.376 c0.074-0.519,0.113-1.039,0.129-1.563C53.062,6.464,56.864,8.936,60.15,12.221z M25.334,4.182c0.042,0.031,0.062,0.057,0.086,0.064 c2.437,0.842,4.654,2.082,6.744,3.553l-4.09,12.317c-0.021,0.006-0.041,0.012-0.061,0.021c-0.837,0.346-1.69,0.656-2.514,1.031 c-3.395,1.543-6.705,3.252-9.823,5.301l-8.071-4.775c0.012-0.252,0.055-0.508,0.141-0.736c0.542-1.444,1.075-2.896,1.688-4.311 c0.472-1.09,1.01-2.143,1.597-3.172c0.384-0.424,0.782-0.844,1.192-1.254c3.833-3.832,8.363-6.553,13.186-8.162 C25.384,4.098,25.358,4.139,25.334,4.182z" fill="#FFFFFF"></path>
      </g>
    </g>
  </svg>
);
// Tennis SVG Icon
const TennisIcon = () => (
  // <img height="20px " width="20px" className="pull-left" 
  // style={{enableBackground: "new 0 0 72.371 72.372",}}
  //  src="https://play2020.fun/assets/image/tennis.png"/>
  <svg x="0px" y="0px" width="20px" height="20px" viewBox="0 0 72.371 72.372" className="pull-left" style={{enableBackground: "new 0 0 72.371 72.372"}}>
    <g>
      <g>
        <path d="M22.57,2.648c-4.489,1.82-8.517,4.496-11.971,7.949C7.144,14.051,4.471,18.08,2.65,22.568C0.892,26.904,0,31.486,0,36.186 c0,4.699,0.892,9.281,2.65,13.615c1.821,4.489,4.495,8.518,7.949,11.971c3.454,3.455,7.481,6.129,11.971,7.949 c4.336,1.76,8.917,2.649,13.617,2.649c4.7,0,9.28-0.892,13.616-2.649c4.488-1.82,8.518-4.494,11.971-7.949 c3.455-3.453,6.129-7.48,7.949-11.971c1.758-4.334,2.648-8.916,2.648-13.615c0-4.7-0.891-9.282-2.648-13.618 c-1.82-4.488-4.496-8.518-7.949-11.971s-7.479-6.129-11.971-7.949C45.467,0.891,40.887,0,36.187,0 C31.487,0,26.906,0.891,22.57,2.648z M9.044,51.419c-1.743-1.094-3.349-2.354-4.771-3.838c-2.172-6.112-2.54-12.729-1.101-19.01 c0.677-1.335,1.447-2.617,2.318-3.845c0.269-0.379,0.518-0.774,0.806-1.142l8.166,4.832c0,0.064,0,0.134,0,0.205 c-0.021,4.392,0.425,8.752,1.313,13.049c0.003,0.02,0.006,0.031,0.01,0.049l-6.333,9.93C9.314,51.579,9.177,51.503,9.044,51.419z M33.324,68.206c1.409,0.719,2.858,1.326,4.347,1.82c-6.325,0.275-12.713-1.207-18.36-4.447L33,68.018 C33.105,68.085,33.212,68.149,33.324,68.206z M33.274,65.735L17.12,62.856c-1.89-2.295-3.59-4.723-5.051-7.318 c-0.372-0.66-0.787-1.301-1.102-1.99l6.327-9.92c0.14,0.035,0.296,0.072,0.473,0.119c3.958,1.059,7.986,1.812,12.042,2.402 c0.237,0.033,0.435,0.062,0.604,0.08l7.584,13.113c-1.316,1.85-2.647,3.69-4.007,5.51C33.764,65.155,33.524,65.446,33.274,65.735z M60.15,60.149c-1.286,1.287-2.651,2.447-4.08,3.481c-0.237-1.894-0.646-3.75-1.223-5.563l8.092-15.096 c2.229-1.015,4.379-2.166,6.375-3.593c0.261-0.185,0.478-0.392,0.646-0.618C69.374,46.561,66.104,54.196,60.15,60.149z M59.791,40.571c0.301,0.574,0.598,1.154,0.896,1.742l-7.816,14.58c-0.045,0.01-0.088,0.02-0.133,0.026 c-4.225,0.789-8.484,1.209-12.779,1.229l-7.8-13.487c1.214-2.254,2.417-4.517,3.61-6.781c0.81-1.536,1.606-3.082,2.401-4.627 l16.143-1.658C56.29,34.495,58.163,37.457,59.791,40.571z M56.516,23.277c-0.766,2.023-1.586,4.025-2.401,6.031l-15.726,1.615 c-0.188-0.248-0.383-0.492-0.588-0.725c-1.857-2.103-3.726-4.193-5.592-6.289c0.017-0.021,0.034-0.037,0.051-0.056 c-0.753-0.752-1.508-1.504-2.261-2.258l4.378-13.181c0.302-0.08,0.606-0.147,0.913-0.18c2.38-0.242,4.763-0.516,7.149-0.654 c1.461-0.082,2.93-0.129,4.416-0.024l10.832,12.209C57.314,20.943,56.95,22.124,56.516,23.277z M60.15,12.221 c2.988,2.99,5.302,6.402,6.938,10.047c-2.024-1.393-4.188-2.539-6.463-3.473c-0.354-0.146-0.717-0.275-1.086-0.402L48.877,6.376 c0.074-0.519,0.113-1.039,0.129-1.563C53.062,6.464,56.864,8.936,60.15,12.221z M25.334,4.182c0.042,0.031,0.062,0.057,0.086,0.064 c2.437,0.842,4.654,2.082,6.744,3.553l-4.09,12.317c-0.021,0.006-0.041,0.012-0.061,0.021c-0.837,0.346-1.69,0.656-2.514,1.031 c-3.395,1.543-6.705,3.252-9.823,5.301l-8.071-4.775c0.012-0.252,0.055-0.508,0.141-0.736c0.542-1.444,1.075-2.896,1.688-4.311 c0.472-1.09,1.01-2.143,1.597-3.172c0.384-0.424,0.782-0.844,1.192-1.254c3.833-3.832,8.363-6.553,13.186-8.162 C25.384,4.098,25.358,4.139,25.334,4.182z" fill="#FFFFFF"></path>
      </g>
    </g>
  </svg>
);
// Dynamic data calculation functions
const SportTab = ({ showTabs, type = "inplay" }) => {
  // All Cookies
  const [cookies, setCookie, removeCookie] = useCookies(["user"]);
  const { userId } = cookies.token ? decodedTokenData(cookies) || {} : {};
  // console.log('suthar',decodedTokenData(cookies))
  const { token } = isAuthenticated(cookies);
  const [GameListData, setGameListData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
    console.log({GameListData})
  // Navigate
  const navigate = useNavigate();

  // State for active tab and API data
  const [activeTab, setActiveTab] = useState(
    showTabs == "Cricket" ? 0 : 
    showTabs == "Soccer" ? 1 : 
    showTabs == "Tennis" ? 2 : 
    showTabs == "Casino" ? 3 : 0
  );

  const tabs = useMemo(() => [
    { name: "CRICKET", icon: CricketIcon, index: 0 },
    { name: "SOCCER", icon: SoccerIcon, index: 1 },
    { name: "TENNIS", icon: TennisIcon, index: 2 },
  ], []);

  const tabsContainerRef = useRef(null);
  const activeTabRef = useRef(null);
  const socketRef = useRef(null);

  const sportId = useMemo(() => {
    if (Number(activeTab) === 0) return 4;
    if (Number(activeTab) === 4) return 0;
    return Number(activeTab);
  }, [activeTab]);

  // Fetches data for the initial tab and scrolls when tab changes
  useEffect(() => {
    if (activeTabRef.current) {
      activeTabRef.current.scrollIntoView({
        behavior: "smooth",
        inline: "center",
      });
    }
  }, [activeTab]);

  // Socket connection for real-time data
  useEffect(() => {
    if (!token || !sportId || !userId) return;
    if (![4, 1, 2].includes(sportId)) return;
    
    setIsLoading(true);
    
    if (!socketRef.current) {
      socketRef.current = getSocket(userId);
    }
    const socket = socketRef.current;
    socket.binaryType = "arraybuffer";
    const joinRoom = () => {
      if (socket.connected) {
        socket.emit("joinMatchList", sportId, token);
      }
    };

    const handleGameData = (data) => {
      // setGameListData(data);
      const decode=decodeBinary(data);
      setGameListData(decode);
      setIsLoading(false);
    };

    const handleConnect = () => {
      joinRoom();
    };

    const handleOnline = () => {
      if (!socket.connected) socket.connect();
      else joinRoom();
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") joinRoom();
    };

    // Remove previous listeners
    if(socket)socket.off("matchListData");
    if(socket)socket.off("connect");

    // Add listeners
     if(socket)socket.on("matchListData", handleGameData);
     if(socket)socket.on("connect", handleConnect);
    window.addEventListener("online", handleOnline);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    if (socket.connected) joinRoom();

    // Cleanup
    return () => {
      socketRef.current = false; if(socket){
        socket.emit("leaveMatchList", sportId);
      socket.off("matchListData", handleGameData);
      socket.off("connect", handleConnect);
    }
      
      window.removeEventListener("online", handleOnline);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [userId, token, sportId]);

  // Handle token expiration
  useEffect(() => {
    if (GameListData?.error === "Token has expired" || GameListData?.error === "Invalid token") {
      signout(userId, removeCookie, () => {
        navigate("/sign-in");
        return null;
      });
    }
  }, [GameListData, userId, removeCookie, navigate]);

  // FETCH DATA for non-socket sports
  // const fetchMatchData = async (tab, cookies, page = 1) => {
  //   switch (tab) {
  //     case 3:
  //       return await getCasinoGamesList(cookies);
  //     case 4:
  //       return await getIntCasinoGamesList(cookies, "LIVECASINO", 50, page, "popularity");
  //     case 5:
  //       return await getIntCasinoGamesList(cookies, "SLOT", 50, page, "popularity");
  //     case 6:
  //       return await getIntCasinoGamesList(cookies, "INSTANTWIN", 50, page, "popularity");
  //     case 7:
  //       return await getIntCasinoGamesList(cookies, "CRASH", 50, page, "popularity");
  //     case 8:
  //       return await getIntCasinoGamesList(cookies, "SHOOTING", 50, page, "popularity");
  //     case 9:
  //       return await getIntCasinoGamesList(cookies, "TABLEGAME", 50, page, "popularity");
  //     default:
  //       return null;
  //   }
  // };

  // Get Active List Of Sports Allowed
  // const { data: data1 } = useQuery(["sportslist", { cookies }], () =>
  //   getSportsList(cookies)
  // );

  // Handle Int. Casino Configuration
  const [intGamelist, setIntGameList] = useState({
    gameList: [],
    page: null,
  });

  // Fetch data for non-socket sports
  // const {
  //   isLoading: loading,
  //   isError,
  //   data: queryData,
  //   refetch,
  // } = useQuery(
  //   ["matches", { cookies, activeTab, page: intGamelist?.page }],
  //   () => fetchMatchData(activeTab, cookies, intGamelist?.page),
  //   {
  //     keepPreviousData: true,
  //     refetchOnWindowFocus: false,
  //     refetchInterval: false,
  //     retry: 3,
  //   }
  // );

  // useEffect(() => {
  //   setGameListData(queryData);
  //   setIsLoading(false);
  // }, [queryData]);

  // useEffect(() => {
  //   setIsLoading(true);
  // }, [loading]);

  return (
    <div className="w-full z-100">
      {showTabs ? (
        <div className="flex w-full mt-1.5 text-center">
          {(showTabs == "Int. Casino" || showTabs == "Slots" || showTabs == "Fantasy" || showTabs == "Crash" || showTabs == "Shooting" || showTabs == "TableGames") && (
            <div className="w-full">
              <div className="overflow-x-scroll md:overflow-x-hidden no-scrollbar bg-secondaryBackground md:bg-white md:border-b-2 md:border-t-2 md:border-gray-300 shadow-[0_-4px_6px_0px_rgba(0,0,0,0.35)] md:shadow-none">
                <div className="inline-flex divide-x-1" ref={tabsContainerRef}>
                  <button
                    type="button"
                    key="ALL"
                    ref={activeTabRef}
                    className={`text-center py-2 px-4 transition duration-300 font-semibold md:font-normal uppercase text-xs md:text-sm whitespace-nowrap ${
                      intGamelist?.gameList?.length < 1
                        ? "bg-primaryBackground md:bg-secondaryBackground text-white"
                        : "text-white md:text-black hover:text-primaryBackground90"
                    }`}
                    onClick={() => setIntGameList({ gameList: [], page: null })}
                  >
                    ALL
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="w-full relative">
          {/* --- Sport Tabs (Cricket / Soccer / Tennis) --- */}
          <div className="cricket-football-main-div d-flex">
            {tabs.slice(0, 3).map((tab, index) => (
              <button
                type="button"
                key={index}
                ref={activeTab === tab.index ? activeTabRef : null}
                id={`${tab.name.toLowerCase()}-button`}
                className={`maintabBtn d-flex ${tab.name.toLowerCase()}-button ${
                  activeTab === tab.index ? 'active' : ''
                } ${tab.name === 'TENNIS' ? 'tennisbtn' : ''}`}
                onClick={() => setActiveTab(tab.index)}
              >
                <tab.icon />
                {tab.name.charAt(0).toUpperCase() + tab.name.slice(1).toLowerCase()}
              </button>
            ))}
          </div>

          {/* --- InPlay Matches Section --- */}
          <div
            id="cricketMatches"
            className="match-index-row header-top-spacing match-text-flag-box"
            style={{ paddingTop: '0' }}
          >
            {isLoading ? (
              // Skeleton Loaders
              [1, 2, 3].map((_, index) => (
                <div key={index} className="skeleton-match-row"></div>
              ))
            ) : false ? (
              <div className="error-message text-center py-4">
                <p className="text-red-500">Network Error</p>
              </div>
            ) : GameListData && Array.isArray(GameListData) ? (
              (() => {
                // ✅ Filter matches that have isPlayFlag true
                // const playableMatches = GameListData.filter(match => match?.isPlayFlag === true);
                const playableMatches = GameListData;

                if (playableMatches.length === 0) {
                  return (
                    <div className="no-matches-found text-center py-4">
                      <p className="text-gray-500 font-semibold">Currently No Available Match</p>
                    </div>
                  );
                }

                return playableMatches.map((item, index) => (
                  <InPlayMatchRow
                    key={index}
                    item={item}
                    index={index}
                    sportType={activeTab === 0 ? 'cricket' : activeTab === 1 ? 'soccer' : 'tennis'}
                    activeTab={activeTab}
                  />
                ));
              })()
            ) : (
              <div className="no-matches-found text-center py-4">
                <p className="text-gray-500">No Records Found</p>
              </div>
            )}

            {/* Bottom Spacing */}
            <div className="row" style={{ paddingBottom: '30px', margin: 'auto auto' }}></div>
          </div>
        </div>
      )}
    </div>
  );
};

const InPlayMatchRow = ({ item, index, sportType, activeTab }) => {
  const dynamicData = useMemo(() => calculateDynamicData(item, activeTab), [item, activeTab]);

  return (
    <Link 
      to={`/gamedetails/${
        activeTab == 0 ? "cricket" : activeTab == 1 ? "soccer" : "tennis"
      }/${item.eventId}/${
        activeTab == 0 ? "4" : activeTab == 1 ? "1" : "2"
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
      state={{ item: item }}
      className="block cursor-pointer no-underline"
    >
      <div className="row" style={{ paddingTop: '23px' }}>
        {/* Mobile Date - Only visible on mobile */}
        <div className="col-xs-12 top-time-dtl in-play-right-box-color d-md-none">
          {moment(item?.eventDate || item?.eventTime).format('MMM DD, YYYY')}&nbsp;&nbsp;
          {moment(item?.eventDate || item?.eventTime).format('hh:mm A')}
        </div>
        
        {/* Left Content */}
        <div className="col-md-10 col-lg-10 col-sm-9 col-xs-12 in-play-row-left p-0">
          <div className="col-lg-12 match-detail-container" style={{ padding: '15px' }}>
            <div className="match-title">
              {/* Event Name and Series Name */}
              <div className="d-flex">
                <p className="team-name-font-color mb-2 truncate">
                  <span className="fw-bold   ">{item?.eventName}</span>
                  <span className="d-block fs-11">({item?.seriesName})</span>
                </p>
                
                {/* Icons Section */}
                <div className="market_active_icon mb-0 ms-auto">
                  {/* TV Icon */}
                  {item?.tv == "1" && (
                    <span className="game-tv me-1">
                      <i className="fas fa-tv"></i>
                    </span>
                  )}
                  
                  {/* BM Icon */}
                  {item?.bm == "1" && (
                    <span className="game-bookmakers me-1">BM</span>
                  )}
                  
                  {/* F Icon */}
                  {item?.f == "1" && (
                    <span className="game-fancy">F</span>
                  )}                  
                  {/* In-Play Status */}
                  {dynamicData.isInPlay && (
                    <span className="inplay_txt ms-1" style={{ color: 'red', fontWeight: 'bold' }}>
                      In-Play
                    </span>
                  )}
                </div>
              </div>
              
              {/* Match Info */}
              <div className="match-info">
                <p className="mb-0" style={{ color: 'var(--text_color)' }}>
                  Match Bets - {dynamicData.matchBets}
                </p>
                <p className="mb-0" style={{ color: 'var(--text_color)' }}>
                  Session Bets - {dynamicData.sessionBets}
                </p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Right Side Date Box - Only visible on desktop */}
        <div className="col-md-2 col-lg-2 d-none d-md-block in-play-row-right in-play-right-box-color align-content-center">
          <div className="match-time-dtl">
            <p className="match-time-dtl-date">
              {moment(item?.eventDate || item?.eventTime).format('MMM DD, YYYY')}
            </p>
            <p className="match-time-dtl-mounth">
              {moment(item?.eventDate || item?.eventTime).format('hh:mm A')}
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
};

const calculateDynamicData = (item, activeTab) => {
  // Calculate match bets count dynamically
  const getMatchBetsCount = (item) => {
    if (!item) return 0;

    // Check different possible properties for match bets
    if (item.matchOdds && item.matchOdds.runners) {
      return item.matchOdds.runners.length || 0;
    }
    if (item.runners && Array.isArray(item.runners)) {
      return item.runners.length;
    }
    if (item.markets && item.markets.length > 0) {
      return item.markets.reduce((total, market) => total + (market.runners?.length || 0), 0);
    }

    return 0;
  };

  // Calculate session bets count dynamically
  const getSessionBetsCount = (item) => {
    if (!item) return 0;

    // Check for session markets
    if (item.sessionMarkets && Array.isArray(item.sessionMarkets)) {
      return item.sessionMarkets.length;
    }
    if (item.markets) {
      const sessionMarkets = Object.keys(item.markets).filter(key => 
        key.toLowerCase().includes('session') || key.toLowerCase().includes('fancy')
      );
      return sessionMarkets.length;
    }

    return 0;
  };

  // Determine if match is in-play dynamically
  const getIsInPlay = (item) => {
    if (!item) return false;

    // Check different possible properties for in-play status
    if (typeof item.isPlayFlag !== 'undefined') return item.isPlayFlag;
    if (item.matchOdds && typeof item.matchOdds.isPlay !== 'undefined') return item.matchOdds.isPlay;
    if (item.inPlay !== undefined) return item.inPlay;
    if (item.status === 'LIVE') return true;

    return false;
  };

  return {
    matchBets: getMatchBetsCount(item),
    sessionBets: getSessionBetsCount(item),
    isInPlay: getIsInPlay(item)
  };
};

export default SportTab;


















// bsf666 designing

// import React, { useState, useRef, useEffect, useContext, useMemo, useCallback } from "react";
// import { Link, useNavigate, useParams } from "react-router-dom";
// import { useCookies } from "react-cookie";
// import { useQuery } from "react-query";
// import cricketBall from "../assets/Cricket_ball.svg";
// // import {
// //   getCricketMatchesList,
// //   getSoccerMatchesList,
// //   getTennisMatchesList,
// // } from "../helpers/cricket";
// import { decodedTokenData, isAuthenticated, signout } from "../helpers/auth";
// import moment from "moment";
// import tvIcon from "../assets/smart-tv.png";
// // import fancyIcon from "../assets/ic_fancy.png";
// import cricketBatIcon from "../assets/cricket-bat.png";
// import SoccerBallIcon from "../assets/soccer-ball.png";
// import ESoccerBallIcon from "../assets/e-football.png";
// import TennisBallIcon from "../assets/tennis-ball.png";
// import HorseRacingIcon from "../assets/horse-racing.png";
// import GreyhoundRacingIcon from "../assets/greyhound.png";
// import TableTennisIcon from "../assets/table-tennis.png";
// import BasketBallIcon from "../assets/basketball.png";
// import BoxingIcon from "../assets/boxing-gloves.png";
// import AmericanFootballIcon from "../assets/american-football.png";
// import VolleyBallIcon from "../assets/volleyball.png";
// import BadmintonIcon from "../assets/badminton.png";
// import snookerIcon from "../assets/snooker.png";
// import { getCasinoGamesList } from "../helpers/casino";
// import CasinoFooterList from "./CasinoFooter";
// import CasinoSlider from "./CasinoSlider";
// import { isArray } from "lodash";
// // import { getSportsList } from "../helpers/sportslist";
// import {
//   getIntCasinoGamesList,
//   getSingleGameLaunchUrl,
// } from "../helpers/intcasino";
// import ErrorPopup from "../PopUps/ErrorPopup";
// import IntCasinoInfoPopup from "../PopUps/IntCasinoInfoPopup";
// import { SearchUseContext } from "../Context/searchContext";
// import SkeletonLoader1 from "../loaders/SkeletonLoader1";
// import SkeletonLoader2 from "../loaders/SkeletonLoader2";
// import { getSocket } from "../utils/socketClient";

// // Cricket SVG Icon
// const CricketIcon = () => (
//   <svg x="0px" y="0px" viewBox="0 0 400 400" width="20px" height="20px" className="pull-left" style={{enableBackground: "new 0 0 400 400"}}>
//     <g>
//       <g transform="translate(0 -540.36)">
//         <g>
//           <g>
//             <path d="M79.55,588.46h-15.6v-0.1c-13.2,0-24,10.8-24,24v328h15.6v-327.9c0-4.8,3.6-8.4,8.4-8.4h15.6c4.8,0,8.4,3.6,8.4,8.4 v327.9h15.6v-327.9C103.55,599.26,92.75,588.46,79.55,588.46z" fill="#FFFFFF"></path>
//             <path d="M336.05,588.46h-16.8v-0.1c-13.2,0-24,10.8-24,24v328h16.8v-327.9c0-4.8,2.4-8.4,7.2-8.4h16.8c3.6,0,7.2,3.6,7.2,8.4 v327.9h16.8v-327.9C360.05,599.26,349.25,588.46,336.05,588.46z" fill="#FFFFFF"></path>
//             <path d="M207.75,588.46h-15.6v-0.1c-13.2,0-24,10.8-24,24v328h15.6v-327.9c0-4.8,3.6-8.4,8.4-8.4h15.6c4.8,0,8.4,3.6,8.4,8.4 v327.9h15.6v-327.9C231.75,599.26,220.95,588.46,207.75,588.46z" fill="#FFFFFF"></path>
//             <path d="M64.05,572.76h24v7.2c0,4.8,3.6,8.4,8.4,8.4h79.1c4.8,0,8.4-3.6,8.4-8.4v-7.2h32.4v7.2c0,4.8,3.6,8.4,7.2,8.4h80.3 c4.8,0,8.4-3.6,8.4-8.4v-7.2h24c10.8,0,10.8-16.8,0-16.8h-24v-7.2c0-4.8-3.6-8.4-8.4-8.4h-80.3c-3.6,0-7.2,3.6-7.2,8.4v7.2h-32.4 v-7.2c0-4.8-3.6-8.4-8.4-8.4h-79.1c-1.2,0-1.2,0-1.2,0c-3.6,0-7.2,3.6-7.2,8.4v7.2h-24c0,0,0,0-1.2,0 C52.05,557.16,53.25,572.76,64.05,572.76z M232.05,555.96h63.5v16.8h-63.5V555.96z M103.85,555.96h64.7v16.8h-64.7V555.96z" fill="#FFFFFF"></path>
//           </g>
//         </g>
//       </g>
//     </g>
//   </svg>
// );
// // Soccer SVG Icon
// const SoccerIcon = () => (
//   <svg x="0px" y="0px" width="20px" height="20px" viewBox="0 0 72.371 72.372" className="pull-left" style={{enableBackground: "new 0 0 72.371 72.372"}}>
//     <g>
//       <g>
//         <path d="M22.57,2.648c-4.489,1.82-8.517,4.496-11.971,7.949C7.144,14.051,4.471,18.08,2.65,22.568C0.892,26.904,0,31.486,0,36.186 c0,4.699,0.892,9.281,2.65,13.615c1.821,4.489,4.495,8.518,7.949,11.971c3.454,3.455,7.481,6.129,11.971,7.949 c4.336,1.76,8.917,2.649,13.617,2.649c4.7,0,9.28-0.892,13.616-2.649c4.488-1.82,8.518-4.494,11.971-7.949 c3.455-3.453,6.129-7.48,7.949-11.971c1.758-4.334,2.648-8.916,2.648-13.615c0-4.7-0.891-9.282-2.648-13.618 c-1.82-4.488-4.496-8.518-7.949-11.971s-7.479-6.129-11.971-7.949C45.467,0.891,40.887,0,36.187,0 C31.487,0,26.906,0.891,22.57,2.648z M9.044,51.419c-1.743-1.094-3.349-2.354-4.771-3.838c-2.172-6.112-2.54-12.729-1.101-19.01 c0.677-1.335,1.447-2.617,2.318-3.845c0.269-0.379,0.518-0.774,0.806-1.142l8.166,4.832c0,0.064,0,0.134,0,0.205 c-0.021,4.392,0.425,8.752,1.313,13.049c0.003,0.02,0.006,0.031,0.01,0.049l-6.333,9.93C9.314,51.579,9.177,51.503,9.044,51.419z M33.324,68.206c1.409,0.719,2.858,1.326,4.347,1.82c-6.325,0.275-12.713-1.207-18.36-4.447L33,68.018 C33.105,68.085,33.212,68.149,33.324,68.206z M33.274,65.735L17.12,62.856c-1.89-2.295-3.59-4.723-5.051-7.318 c-0.372-0.66-0.787-1.301-1.102-1.99l6.327-9.92c0.14,0.035,0.296,0.072,0.473,0.119c3.958,1.059,7.986,1.812,12.042,2.402 c0.237,0.033,0.435,0.062,0.604,0.08l7.584,13.113c-1.316,1.85-2.647,3.69-4.007,5.51C33.764,65.155,33.524,65.446,33.274,65.735z M60.15,60.149c-1.286,1.287-2.651,2.447-4.08,3.481c-0.237-1.894-0.646-3.75-1.223-5.563l8.092-15.096 c2.229-1.015,4.379-2.166,6.375-3.593c0.261-0.185,0.478-0.392,0.646-0.618C69.374,46.561,66.104,54.196,60.15,60.149z M59.791,40.571c0.301,0.574,0.598,1.154,0.896,1.742l-7.816,14.58c-0.045,0.01-0.088,0.02-0.133,0.026 c-4.225,0.789-8.484,1.209-12.779,1.229l-7.8-13.487c1.214-2.254,2.417-4.517,3.61-6.781c0.81-1.536,1.606-3.082,2.401-4.627 l16.143-1.658C56.29,34.495,58.163,37.457,59.791,40.571z M56.516,23.277c-0.766,2.023-1.586,4.025-2.401,6.031l-15.726,1.615 c-0.188-0.248-0.383-0.492-0.588-0.725c-1.857-2.103-3.726-4.193-5.592-6.289c0.017-0.021,0.034-0.037,0.051-0.056 c-0.753-0.752-1.508-1.504-2.261-2.258l4.378-13.181c0.302-0.08,0.606-0.147,0.913-0.18c2.38-0.242,4.763-0.516,7.149-0.654 c1.461-0.082,2.93-0.129,4.416-0.024l10.832,12.209C57.314,20.943,56.95,22.124,56.516,23.277z M60.15,12.221 c2.988,2.99,5.302,6.402,6.938,10.047c-2.024-1.393-4.188-2.539-6.463-3.473c-0.354-0.146-0.717-0.275-1.086-0.402L48.877,6.376 c0.074-0.519,0.113-1.039,0.129-1.563C53.062,6.464,56.864,8.936,60.15,12.221z M25.334,4.182c0.042,0.031,0.062,0.057,0.086,0.064 c2.437,0.842,4.654,2.082,6.744,3.553l-4.09,12.317c-0.021,0.006-0.041,0.012-0.061,0.021c-0.837,0.346-1.69,0.656-2.514,1.031 c-3.395,1.543-6.705,3.252-9.823,5.301l-8.071-4.775c0.012-0.252,0.055-0.508,0.141-0.736c0.542-1.444,1.075-2.896,1.688-4.311 c0.472-1.09,1.01-2.143,1.597-3.172c0.384-0.424,0.782-0.844,1.192-1.254c3.833-3.832,8.363-6.553,13.186-8.162 C25.384,4.098,25.358,4.139,25.334,4.182z" fill="#FFFFFF"></path>
//       </g>
//     </g>
//   </svg>
// );
// // Tennis SVG Icon
// const TennisIcon = () => (
//   <svg x="0px" y="0px" width="20px" height="20px" viewBox="0 0 72.371 72.372" className="pull-left" style={{enableBackground: "new 0 0 72.371 72.372"}}>
//     <g>
//       <g>
//         <path d="M22.57,2.648c-4.489,1.82-8.517,4.496-11.971,7.949C7.144,14.051,4.471,18.08,2.65,22.568C0.892,26.904,0,31.486,0,36.186 c0,4.699,0.892,9.281,2.65,13.615c1.821,4.489,4.495,8.518,7.949,11.971c3.454,3.455,7.481,6.129,11.971,7.949 c4.336,1.76,8.917,2.649,13.617,2.649c4.7,0,9.28-0.892,13.616-2.649c4.488-1.82,8.518-4.494,11.971-7.949 c3.455-3.453,6.129-7.48,7.949-11.971c1.758-4.334,2.648-8.916,2.648-13.615c0-4.7-0.891-9.282-2.648-13.618 c-1.82-4.488-4.496-8.518-7.949-11.971s-7.479-6.129-11.971-7.949C45.467,0.891,40.887,0,36.187,0 C31.487,0,26.906,0.891,22.57,2.648z M9.044,51.419c-1.743-1.094-3.349-2.354-4.771-3.838c-2.172-6.112-2.54-12.729-1.101-19.01 c0.677-1.335,1.447-2.617,2.318-3.845c0.269-0.379,0.518-0.774,0.806-1.142l8.166,4.832c0,0.064,0,0.134,0,0.205 c-0.021,4.392,0.425,8.752,1.313,13.049c0.003,0.02,0.006,0.031,0.01,0.049l-6.333,9.93C9.314,51.579,9.177,51.503,9.044,51.419z M33.324,68.206c1.409,0.719,2.858,1.326,4.347,1.82c-6.325,0.275-12.713-1.207-18.36-4.447L33,68.018 C33.105,68.085,33.212,68.149,33.324,68.206z M33.274,65.735L17.12,62.856c-1.89-2.295-3.59-4.723-5.051-7.318 c-0.372-0.66-0.787-1.301-1.102-1.99l6.327-9.92c0.14,0.035,0.296,0.072,0.473,0.119c3.958,1.059,7.986,1.812,12.042,2.402 c0.237,0.033,0.435,0.062,0.604,0.08l7.584,13.113c-1.316,1.85-2.647,3.69-4.007,5.51C33.764,65.155,33.524,65.446,33.274,65.735z M60.15,60.149c-1.286,1.287-2.651,2.447-4.08,3.481c-0.237-1.894-0.646-3.75-1.223-5.563l8.092-15.096 c2.229-1.015,4.379-2.166,6.375-3.593c0.261-0.185,0.478-0.392,0.646-0.618C69.374,46.561,66.104,54.196,60.15,60.149z M59.791,40.571c0.301,0.574,0.598,1.154,0.896,1.742l-7.816,14.58c-0.045,0.01-0.088,0.02-0.133,0.026 c-4.225,0.789-8.484,1.209-12.779,1.229l-7.8-13.487c1.214-2.254,2.417-4.517,3.61-6.781c0.81-1.536,1.606-3.082,2.401-4.627 l16.143-1.658C56.29,34.495,58.163,37.457,59.791,40.571z M56.516,23.277c-0.766,2.023-1.586,4.025-2.401,6.031l-15.726,1.615 c-0.188-0.248-0.383-0.492-0.588-0.725c-1.857-2.103-3.726-4.193-5.592-6.289c0.017-0.021,0.034-0.037,0.051-0.056 c-0.753-0.752-1.508-1.504-2.261-2.258l4.378-13.181c0.302-0.08,0.606-0.147,0.913-0.18c2.38-0.242,4.763-0.516,7.149-0.654 c1.461-0.082,2.93-0.129,4.416-0.024l10.832,12.209C57.314,20.943,56.95,22.124,56.516,23.277z M60.15,12.221 c2.988,2.99,5.302,6.402,6.938,10.047c-2.024-1.393-4.188-2.539-6.463-3.473c-0.354-0.146-0.717-0.275-1.086-0.402L48.877,6.376 c0.074-0.519,0.113-1.039,0.129-1.563C53.062,6.464,56.864,8.936,60.15,12.221z M25.334,4.182c0.042,0.031,0.062,0.057,0.086,0.064 c2.437,0.842,4.654,2.082,6.744,3.553l-4.09,12.317c-0.021,0.006-0.041,0.012-0.061,0.021c-0.837,0.346-1.69,0.656-2.514,1.031 c-3.395,1.543-6.705,3.252-9.823,5.301l-8.071-4.775c0.012-0.252,0.055-0.508,0.141-0.736c0.542-1.444,1.075-2.896,1.688-4.311 c0.472-1.09,1.01-2.143,1.597-3.172c0.384-0.424,0.782-0.844,1.192-1.254c3.833-3.832,8.363-6.553,13.186-8.162 C25.384,4.098,25.358,4.139,25.334,4.182z" fill="#FFFFFF"></path>
//       </g>
//     </g>
//   </svg>
// );

// // Dynamic data calculation functions
// const SportTab = ({ showTabs, type = "inplay" }) => {
//   // All Cookies
//   const [cookies, setCookie, removeCookie] = useCookies(["user"]);
//   const { userId } = cookies.token ? decodedTokenData(cookies) || {} : {};
//   const { token } = isAuthenticated(cookies);
//   const [GameListData, setGameListData] = useState(null);
//   const [isLoading, setIsLoading] = useState(false);

//   // Navigate
//   const navigate = useNavigate();

//   // State for active tab and API data
//   const [activeTab, setActiveTab] = useState(
//     showTabs == "Cricket" ? 0 : 
//     showTabs == "Soccer" ? 1 : 
//     showTabs == "Tennis" ? 2 : 
//     showTabs == "Casino" ? 3 : 0
//   );

//   const tabs = useMemo(() => [
//     { name: "CRICKET", icon: CricketIcon, index: 0 },
//     { name: "SOCCER", icon: SoccerIcon, index: 1 },
//     { name: "TENNIS", icon: TennisIcon, index: 2 },
//     { name: "Casino", icon: TennisBallIcon, index: 3 },
//     { name: "Esoccer", icon: ESoccerBallIcon, index: 15 },
//     { name: "Horse Racing", icon: HorseRacingIcon, index: 16 },
//     { name: "Greyhound Racing", icon: GreyhoundRacingIcon, index: 17 },
//     { name: "Table tennis", icon: TableTennisIcon, index: 18 },
//     { name: "Basketball", icon: BasketBallIcon, index: 19 },
//     { name: "Boxing", icon: BoxingIcon, index: 20 },
//     { name: "Mixed Martial Arts", icon: BoxingIcon, index: 21 },
//     { name: "American Football", icon: AmericanFootballIcon, index: 22 },
//     { name: "Volleyball", icon: VolleyBallIcon, index: 23 },
//     { name: "Badminton", icon: BadmintonIcon, index: 24 },
//     { name: "Snooker", icon: snookerIcon, index: 25 },
//   ], []);

//   const tabsContainerRef = useRef(null);
//   const activeTabRef = useRef(null);
//   const socketRef = useRef(null);

//   const sportId = useMemo(() => {
//     if (Number(activeTab) === 0) return 4;
//     if (Number(activeTab) === 4) return 0;
//     return Number(activeTab);
//   }, [activeTab]);

//   // Fetches data for the initial tab and scrolls when tab changes
//   useEffect(() => {
//     if (activeTabRef.current) {
//       activeTabRef.current.scrollIntoView({
//         behavior: "smooth",
//         inline: "center",
//       });
//     }
//   }, [activeTab]);

//   // Socket connection for real-time data
//   useEffect(() => {
//     if (!token || !sportId || !userId) return;
//     if (![4, 1, 2].includes(sportId)) return;
    
//     setIsLoading(true);
    
//     if (!socketRef.current) {
//       socketRef.current = getSocket(userId);
//     }
//     const socket = socketRef.current;
    
//     const joinRoom = () => {
//       if (socket.connected) {
//         socket.emit("joinMatchList", sportId, token);
//       }
//     };

//     const handleGameData = (data) => {
//       setGameListData(data);
//       setIsLoading(false);
//     };

//     const handleConnect = () => {
//       joinRoom();
//     };

//     const handleOnline = () => {
//       if (!socket.connected) socket.connect();
//       else joinRoom();
//     };

//     const handleVisibilityChange = () => {
//       if (document.visibilityState === "visible") joinRoom();
//     };

//     // Remove previous listeners
//     if(socket)socket.off("matchListData");
//     if(socket)socket.off("connect");

//     // Add listeners
//      if(socket)socket.on("matchListData", handleGameData);
//      if(socket)socket.on("connect", handleConnect);
//     window.addEventListener("online", handleOnline);
//     document.addEventListener("visibilitychange", handleVisibilityChange);

//     if (socket.connected) joinRoom();

//     // Cleanup
//     return () => {
//       socketRef.current = false; if(socket){
//         socket.emit("leaveMatchList", sportId);
//       socket.off("matchListData", handleGameData);
//       socket.off("connect", handleConnect);
//     }
      
//       window.removeEventListener("online", handleOnline);
//       document.removeEventListener("visibilitychange", handleVisibilityChange);
//     };
//   }, [userId, token, sportId]);

//   // Handle token expiration
//   useEffect(() => {
//     if (GameListData?.error === "Token has expired" || GameListData?.error === "Invalid token") {
//       signout(userId, removeCookie, () => {
//         navigate("/sign-in");
//         return null;
//       });
//     }
//   }, [GameListData, userId, removeCookie, navigate]);

//   // FETCH DATA for non-socket sports
//   // const fetchMatchData = async (tab, cookies, page = 1) => {
//   //   switch (tab) {
//   //     case 3:
//   //       return await getCasinoGamesList(cookies);
//   //     case 4:
//   //       return await getIntCasinoGamesList(cookies, "LIVECASINO", 50, page, "popularity");
//   //     case 5:
//   //       return await getIntCasinoGamesList(cookies, "SLOT", 50, page, "popularity");
//   //     case 6:
//   //       return await getIntCasinoGamesList(cookies, "INSTANTWIN", 50, page, "popularity");
//   //     case 7:
//   //       return await getIntCasinoGamesList(cookies, "CRASH", 50, page, "popularity");
//   //     case 8:
//   //       return await getIntCasinoGamesList(cookies, "SHOOTING", 50, page, "popularity");
//   //     case 9:
//   //       return await getIntCasinoGamesList(cookies, "TABLEGAME", 50, page, "popularity");
//   //     default:
//   //       return null;
//   //   }
//   // };

//   // Get Active List Of Sports Allowed
//   // const { data: data1 } = useQuery(["sportslist", { cookies }], () =>
//   //   getSportsList(cookies)
//   // );

//   // Handle Int. Casino Configuration
//   const [intGamelist, setIntGameList] = useState({
//     gameList: [],
//     page: null,
//   });

//   // Fetch data for non-socket sports
//   // const {
//   //   isLoading: loading,
//   //   isError,
//   //   data: queryData,
//   //   refetch,
//   // } = useQuery(
//   //   ["matches", { cookies, activeTab, page: intGamelist?.page }],
//   //   () => fetchMatchData(activeTab, cookies, intGamelist?.page),
//   //   {
//   //     keepPreviousData: true,
//   //     refetchOnWindowFocus: false,
//   //     refetchInterval: false,
//   //     retry: 3,
//   //   }
//   // );

//   // useEffect(() => {
//   //   setGameListData(queryData);
//   //   setIsLoading(false);
//   // }, [queryData]);

//   // useEffect(() => {
//   //   setIsLoading(true);
//   // }, [loading]);

//   return (
//     <div className="w-full z-100">
//       {showTabs ? (
//         <div className="flex w-full mt-1.5 text-center">
//           {(showTabs == "Int. Casino" || showTabs == "Slots" || showTabs == "Fantasy" || showTabs == "Crash" || showTabs == "Shooting" || showTabs == "TableGames") && (
//             <div className="w-full">
//               <div className="overflow-x-scroll md:overflow-x-hidden no-scrollbar bg-secondaryBackground md:bg-white md:border-b-2 md:border-t-2 md:border-gray-300 shadow-[0_-4px_6px_0px_rgba(0,0,0,0.35)] md:shadow-none">
//                 <div className="inline-flex divide-x-1" ref={tabsContainerRef}>
//                   <button
//                     type="button"
//                     key="ALL"
//                     ref={activeTabRef}
//                     className={`text-center py-2 px-4 transition duration-300 font-semibold md:font-normal uppercase text-xs md:text-sm whitespace-nowrap ${
//                       intGamelist?.gameList?.length < 1
//                         ? "bg-primaryBackground md:bg-secondaryBackground text-white"
//                         : "text-white md:text-black hover:text-primaryBackground90"
//                     }`}
//                     onClick={() => setIntGameList({ gameList: [], page: null })}
//                   >
//                     ALL
//                   </button>
//                 </div>
//               </div>
//             </div>
//           )}
//         </div>
//       ) : (
//         <div className="w-full relative">
//           {/* --- Sport Tabs (Cricket / Soccer / Tennis) --- */}
//           <div className="cricket-football-main-div d-flex">
//             {tabs.slice(0, 3).map((tab, index) => (
//               <button
//                 type="button"
//                 key={index}
//                 ref={activeTab === tab.index ? activeTabRef : null}
//                 id={`${tab.name.toLowerCase()}-button`}
//                 className={`maintabBtn d-flex ${tab.name.toLowerCase()}-button ${
//                   activeTab === tab.index ? 'active' : ''
//                 } ${tab.name === 'TENNIS' ? 'tennisbtn' : ''}`}
//                 onClick={() => setActiveTab(tab.index)}
//               >
//                 <tab.icon />
//                 {tab.name.charAt(0).toUpperCase() + tab.name.slice(1).toLowerCase()}
//               </button>
//             ))}
//           </div>

//           {/* --- InPlay Matches Section --- */}
//           <div
//             id="cricketMatches"
//             className="match-index-row header-top-spacing match-text-flag-box"
//             style={{ paddingTop: '0' }}
//           >
//             {isLoading ? (
//               // Skeleton Loaders
//               [1, 2, 3].map((_, index) => (
//                 <div key={index} className="skeleton-match-row"></div>
//               ))
//             ) : false ? (
//               <div className="error-message text-center py-4">
//                 <p className="text-red-500">Network Error</p>
//               </div>
//             ) : GameListData && Array.isArray(GameListData) ? (
//               (() => {
//                 // ✅ Filter matches that have isPlayFlag true
//                 const playableMatches = GameListData.filter(match => match?.isPlayFlag === true);

//                 if (playableMatches.length === 0) {
//                   return (
//                     <div className="no-matches-found text-center py-4">
//                       <p className="text-gray-500 font-semibold">Currently No Available Match</p>
//                     </div>
//                   );
//                 }

//                 return playableMatches.map((item, index) => (
//                   <InPlayMatchRow
//                     key={index}
//                     item={item}
//                     index={index}
//                     sportType={activeTab === 0 ? 'cricket' : activeTab === 1 ? 'soccer' : 'tennis'}
//                     activeTab={activeTab}
//                   />
//                 ));
//               })()
//             ) : (
//               <div className="no-matches-found text-center py-4">
//                 <p className="text-gray-500">No Records Found</p>
//               </div>
//             )}

//             {/* Bottom Spacing */}
//             <div className="row" style={{ paddingBottom: '30px', margin: 'auto auto' }}></div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// const InPlayMatchRow = ({ item, index, sportType, activeTab }) => {
//   const dynamicData = useMemo(() => calculateDynamicData(item, activeTab), [item, activeTab]);
// //  console.log({item})
//   return (
//     <Link 
//       to={`/gamedetails/${
//         activeTab == 0 ? "cricket" : activeTab == 1 ? "soccer" : "tennis"
//       }/${item.eventId}/${
//         activeTab == 0 ? "4" : activeTab == 1 ? "1" : "2"
//       }/?isPlayFlag=${encodeURIComponent(
//         item?.isPlayFlag || item?.matchOdds?.isPlay
//       )}&eventName=${encodeURIComponent(
//         item?.eventName
//       )}&seriesName=${encodeURIComponent(
//         item?.seriesName
//       )}&marketId=${encodeURIComponent(
//         item?.marketId
//       )}&eventDateOrEventTime=${encodeURIComponent(
//         item?.eventDate || item?.eventTime
//       )}`}
//       state={{ item: item }}
//       className="block cursor-pointer no-underline"
//     >
//       <div className="row border border-danger" style={{ paddingTop: '15px' }}>
//         <div className="col-xs-12 top-time-dtl in-play-right-box-color">
//           {moment(item?.eventDate || item?.eventTime).format('DD')}&nbsp;&nbsp;
//           {moment(item?.eventDate || item?.eventTime).format('MMM')}&nbsp;&nbsp;
//           {moment(item?.eventDate || item?.eventTime).format('hh:mm A')}
//         </div>
//         <div className="col-md-10 col-lg-10 col-sm-9 col-xs-12 in-play-row-left" style={{ padding: '0px 0px 0px 0px' }}>
//           <div className="col-lg-12 col-sm-12 col-xs-12 match-detail-container" style={{ padding: '15px' }}>
//             <div className="match-title">
//               <p className="team-name-font-color text-uppercase" style={{ fontSize: '14px' }}>
//                 {item?.eventName} &nbsp;&nbsp;
//                 {moment(item?.eventDate || item?.eventTime).format('DD')}&nbsp;&nbsp;
//                 {moment(item?.eventDate || item?.eventTime).format('MMM')}&nbsp;&nbsp;
//                 {moment(item?.eventDate || item?.eventTime).format('hh:mm A')}
//               </p>
//               <div className="match-info text-[13px]">
//                 <p className="match-summary-text"></p>
//                 {/* Dynamic Match Bets Count */}
//                 <p className="text" style={{ color: '#fe9104', marginBottom: '5px', fontSize: '13px', letterSpacing: '0px' }}>
//                   Match Bets - {dynamicData.matchBets}
//                 </p>
//                 {/* Dynamic Session Bets Count */}
//                 <p style={{ color: '#fe9104', marginBottom: '5px', fontSize: '13px', letterSpacing: '0px' }}>
//                   Session Bets - {dynamicData.sessionBets}
//                 </p>
//               </div>                          
//             <div className=" d-flex justify-content-end gap-2"> 
//               {item?.tv == "1" && (
//                 <span className=" d-flex justify-content-end align-items-center fw-bold text-[13px] md:text-[14px]" style={{  fontWeight: 'bold', letterSpacing: '0px' }}>
//               <i className="fas fa-tv icon-tv"></i>
//                 </span>
//               )}
//               {item?.bm == "1" && (
//                 <span className="color-animate d-flex justify-content-end fw-bold text-[13px] md:text-[14px]" style={{  fontWeight: 'bold', letterSpacing: '0px' }}>
//                   BM
//                 </span>
//               )}
//               {item?.f == "1" && (
//                 <span className=" d-flex justify-content-end fw-bold text-[13px] md:text-[14px]" style={{  fontWeight: 'bold' , letterSpacing: '0px' }}>
//                   F
//                 </span>
//               )}              
//               {/* Dynamic In-Play Status */}
//               {dynamicData.isInPlay && (
//                 <span className="inplay_txt fw-bold text-[13px] md:text-[14px]" style={{ float: 'right', fontWeight: 'bold', color: 'red', letterSpacing: '0px' }}>
//                   In-Play
//                 </span>
//               )}</div>
//             </div>
//           </div>
//         </div>
        
//         {/* Right Side Date Box */}
//         <div className="col-md-2 col-lg-2 col-sm-3 col-xs-3 in-play-row-right in-play-right-box-color">
//           <div className="match-time-dtl">
//             <p className="match-time-dtl-date">
//               {moment(item?.eventDate || item?.eventTime).format('DD')}
//             </p>
//             <p className="match-time-dtl-mounth">
//               {moment(item?.eventDate || item?.eventTime).format('MMM')}
//             </p>
//             <p className="match-time-dtl-mounth">
//               {moment(item?.eventDate || item?.eventTime).format('hh:mm A')}
//             </p>
//             <p></p>
//           </div>
//         </div>
    
//       </div>
//     </Link>
//   );
// };

// const calculateDynamicData = (item, activeTab) => {
//   // Calculate match bets count dynamically
//   const getMatchBetsCount = (item) => {
//     if (!item) return 0;

//     // Check different possible properties for match bets
//     if (item.matchOdds && item.matchOdds.runners) {
//       return item.matchOdds.runners.length || 0;
//     }
//     if (item.runners && Array.isArray(item.runners)) {
//       return item.runners.length;
//     }
//     if (item.markets && item.markets.length > 0) {
//       return item.markets.reduce((total, market) => total + (market.runners?.length || 0), 0);
//     }

//     return 0;
//   };

//   // Calculate session bets count dynamically
//   const getSessionBetsCount = (item) => {
//     if (!item) return 0;

//     // Check for session markets
//     if (item.sessionMarkets && Array.isArray(item.sessionMarkets)) {
//       return item.sessionMarkets.length;
//     }
//     if (item.markets) {
//       const sessionMarkets = Object.keys(item.markets).filter(key => 
//         key.toLowerCase().includes('session') || key.toLowerCase().includes('fancy')
//       );
//       return sessionMarkets.length;
//     }

//     return 0;
//   };

//   // Determine if match is in-play dynamically
//   const getIsInPlay = (item) => {
//     if (!item) return false;

//     // Check different possible properties for in-play status
//     if (typeof item.isPlayFlag !== 'undefined') return item.isPlayFlag;
//     if (item.matchOdds && typeof item.matchOdds.isPlay !== 'undefined') return item.matchOdds.isPlay;
//     if (item.inPlay !== undefined) return item.inPlay;
//     if (item.status === 'LIVE') return true;

//     return false;
//   };

//   return {
//     matchBets: getMatchBetsCount(item),
//     sessionBets: getSessionBetsCount(item),
//     isInPlay: getIsInPlay(item)
//   };
// };

// export default SportTab;
