import React, { useState, useRef, useEffect, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCookies } from "react-cookie";
import { useQuery } from "react-query";
import {
  getCricketMatchesList,
  getSoccerMatchesList,
  getTennisMatchesList,
} from "../helpers/cricket";
import { decodedTokenData, isAuthenticated, signout } from "../helpers/auth";
import moment from "moment";
import { getSocket } from "../utils/socketClient";
import { decodeBinary } from "../utils/binaryEncodeDecode";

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

const SoccerIcon = () => (
  <svg x="0px" y="0px" width="20px" height="20px" viewBox="0 0 72.371 72.372" className="pull-left" style={{enableBackground: "new 0 0 72.371 72.372"}}>
    <g>
      <g>
        <path d="M22.57,2.648c-4.489,1.82-8.517,4.496-11.971,7.949C7.144,14.051,4.471,18.08,2.65,22.568C0.892,26.904,0,31.486,0,36.186 c0,4.699,0.892,9.281,2.65,13.615c1.821,4.489,4.495,8.518,7.949,11.971c3.454,3.455,7.481,6.129,11.971,7.949 c4.336,1.76,8.917,2.649,13.617,2.649c4.7,0,9.28-0.892,13.616-2.649c4.488-1.82,8.518-4.494,11.971-7.949 c3.455-3.453,6.129-7.48,7.949-11.971c1.758-4.334,2.648-8.916,2.648-13.615c0-4.7-0.891-9.282-2.648-13.618 c-1.82-4.488-4.496-8.518-7.949-11.971s-7.479-6.129-11.971-7.949C45.467,0.891,40.887,0,36.187,0 C31.487,0,26.906,0.891,22.57,2.648z M9.044,51.419c-1.743-1.094-3.349-2.354-4.771-3.838c-2.172-6.112-2.54-12.729-1.101-19.01 c0.677-1.335,1.447-2.617,2.318-3.845c0.269-0.379,0.518-0.774,0.806-1.142l8.166,4.832c0,0.064,0,0.134,0,0.205 c-0.021,4.392,0.425,8.752,1.313,13.049c0.003,0.02,0.006,0.031,0.01,0.049l-6.333,9.93C9.314,51.579,9.177,51.503,9.044,51.419z M33.324,68.206c1.409,0.719,2.858,1.326,4.347,1.82c-6.325,0.275-12.713-1.207-18.36-4.447L33,68.018 C33.105,68.085,33.212,68.149,33.324,68.206z M33.274,65.735L17.12,62.856c-1.89-2.295-3.59-4.723-5.051-7.318 c-0.372-0.66-0.787-1.301-1.102-1.99l6.327-9.92c0.14,0.035,0.296,0.072,0.473,0.119c3.958,1.059,7.986,1.812,12.042,2.402 c0.237,0.033,0.435,0.062,0.604,0.08l7.584,13.113c-1.316,1.85-2.647,3.69-4.007,5.51C33.764,65.155,33.524,65.446,33.274,65.735z M60.15,60.149c-1.286,1.287-2.651,2.447-4.08,3.481c-0.237-1.894-0.646-3.75-1.223-5.563l8.092-15.096 c2.229-1.015,4.379-2.166,6.375-3.593c0.261-0.185,0.478-0.392,0.646-0.618C69.374,46.561,66.104,54.196,60.15,60.149z M59.791,40.571c0.301,0.574,0.598,1.154,0.896,1.742l-7.816,14.58c-0.045,0.01-0.088,0.02-0.133,0.026 c-4.225,0.789-8.484,1.209-12.779,1.229l-7.8-13.487c1.214-2.254,2.417-4.517,3.61-6.781c0.81-1.536,1.606-3.082,2.401-4.627 l16.143-1.658C56.29,34.495,58.163,37.457,59.791,40.571z M56.516,23.277c-0.766,2.023-1.586,4.025-2.401,6.031l-15.726,1.615 c-0.188-0.248-0.383-0.492-0.588-0.725c-1.857-2.103-3.726-4.193-5.592-6.289c0.017-0.021,0.034-0.037,0.051-0.056 c-0.753-0.752-1.508-1.504-2.261-2.258l4.378-13.181c0.302-0.08,0.606-0.147,0.913-0.18c2.38-0.242,4.763-0.516,7.149-0.654 c1.461-0.082,2.93-0.129,4.416-0.024l10.832,12.209C57.314,20.943,56.95,22.124,56.516,23.277z M60.15,12.221 c2.988,2.99,5.302,6.402,6.938,10.047c-2.024-1.393-4.188-2.539-6.463-3.473c-0.354-0.146-0.717-0.275-1.086-0.402L48.877,6.376 c0.074-0.519,0.113-1.039,0.129-1.563C53.062,6.464,56.864,8.936,60.15,12.221z M25.334,4.182c0.042,0.031,0.062,0.057,0.086,0.064 c2.437,0.842,4.654,2.082,6.744,3.553l-4.09,12.317c-0.021,0.006-0.041,0.012-0.061,0.021c-0.837,0.346-1.69,0.656-2.514,1.031 c-3.395,1.543-6.705,3.252-9.823,5.301l-8.071-4.775c0.012-0.252,0.055-0.508,0.141-0.736c0.542-1.444,1.075-2.896,1.688-4.311 c0.472-1.09,1.01-2.143,1.597-3.172c0.384-0.424,0.782-0.844,1.192-1.254c3.833-3.832,8.363-6.553,13.186-8.162 C25.384,4.098,25.358,4.139,25.334,4.182z" fill="#FFFFFF"></path>
      </g>
    </g>
  </svg>
);

const TennisIcon = () => (
  <svg x="0px" y="0px" width="20px" height="20px" viewBox="0 0 72.371 72.372" className="pull-left" style={{enableBackground: "new 0 0 72.371 72.372"}}>
    <g>
      <g>
        <path d="M22.57,2.648c-4.489,1.82-8.517,4.496-11.971,7.949C7.144,14.051,4.471,18.08,2.65,22.568C0.892,26.904,0,31.486,0,36.186 c0,4.699,0.892,9.281,2.65,13.615c1.821,4.489,4.495,8.518,7.949,11.971c3.454,3.455,7.481,6.129,11.971,7.949 c4.336,1.76,8.917,2.649,13.617,2.649c4.7,0,9.28-0.892,13.616-2.649c4.488-1.82,8.518-4.494,11.971-7.949 c3.455-3.453,6.129-7.48,7.949-11.971c1.758-4.334,2.648-8.916,2.648-13.615c0-4.7-0.891-9.282-2.648-13.618 c-1.82-4.488-4.496-8.518-7.949-11.971s-7.479-6.129-11.971-7.949C45.467,0.891,40.887,0,36.187,0 C31.487,0,26.906,0.891,22.57,2.648z M9.044,51.419c-1.743-1.094-3.349-2.354-4.771-3.838c-2.172-6.112-2.54-12.729-1.101-19.01 c0.677-1.335,1.447-2.617,2.318-3.845c0.269-0.379,0.518-0.774,0.806-1.142l8.166,4.832c0,0.064,0,0.134,0,0.205 c-0.021,4.392,0.425,8.752,1.313,13.049c0.003,0.02,0.006,0.031,0.01,0.049l-6.333,9.93C9.314,51.579,9.177,51.503,9.044,51.419z M33.324,68.206c1.409,0.719,2.858,1.326,4.347,1.82c-6.325,0.275-12.713-1.207-18.36-4.447L33,68.018 C33.105,68.085,33.212,68.149,33.324,68.206z M33.274,65.735L17.12,62.856c-1.89-2.295-3.59-4.723-5.051-7.318 c-0.372-0.66-0.787-1.301-1.102-1.99l6.327-9.92c0.14,0.035,0.296,0.072,0.473,0.119c3.958,1.059,7.986,1.812,12.042,2.402 c0.237,0.033,0.435,0.062,0.604,0.08l7.584,13.113c-1.316,1.85-2.647,3.69-4.007,5.51C33.764,65.155,33.524,65.446,33.274,65.735z M60.15,60.149c-1.286,1.287-2.651,2.447-4.08,3.481c-0.237-1.894-0.646-3.75-1.223-5.563l8.092-15.096 c2.229-1.015,4.379-2.166,6.375-3.593c0.261-0.185,0.478-0.392,0.646-0.618C69.374,46.561,66.104,54.196,60.15,60.149z M59.791,40.571c0.301,0.574,0.598,1.154,0.896,1.742l-7.816,14.58c-0.045,0.01-0.088,0.02-0.133,0.026 c-4.225,0.789-8.484,1.209-12.779,1.229l-7.8-13.487c1.214-2.254,2.417-4.517,3.61-6.781c0.81-1.536,1.606-3.082,2.401-4.627 l16.143-1.658C56.29,34.495,58.163,37.457,59.791,40.571z M56.516,23.277c-0.766,2.023-1.586,4.025-2.401,6.031l-15.726,1.615 c-0.188-0.248-0.383-0.492-0.588-0.725c-1.857-2.103-3.726-4.193-5.592-6.289c0.017-0.021,0.034-0.037,0.051-0.056 c-0.753-0.752-1.508-1.504-2.261-2.258l4.378-13.181c0.302-0.08,0.606-0.147,0.913-0.18c2.38-0.242,4.763-0.516,7.149-0.654 c1.461-0.082,2.93-0.129,4.416-0.024l10.832,12.209C57.314,20.943,56.95,22.124,56.516,23.277z M60.15,12.221 c2.988,2.99,5.302,6.402,6.938,10.047c-2.024-1.393-4.188-2.539-6.463-3.473c-0.354-0.146-0.717-0.275-1.086-0.402L48.877,6.376 c0.074-0.519,0.113-1.039,0.129-1.563C53.062,6.464,56.864,8.936,60.15,12.221z M25.334,4.182c0.042,0.031,0.062,0.057,0.086,0.064 c2.437,0.842,4.654,2.082,6.744,3.553l-4.09,12.317c-0.021,0.006-0.041,0.012-0.061,0.021c-0.837,0.346-1.69,0.656-2.514,1.031 c-3.395,1.543-6.705,3.252-9.823,5.301l-8.071-4.775c0.012-0.252,0.055-0.508,0.141-0.736c0.542-1.444,1.075-2.896,1.688-4.311 c0.472-1.09,1.01-2.143,1.597-3.172c0.384-0.424,0.782-0.844,1.192-1.254c3.833-3.832,8.363-6.553,13.186-8.162 C25.384,4.098,25.358,4.139,25.334,4.182z" fill="#FFFFFF"></path>
      </g>
    </g>
  </svg>
);

const TournamentRow = ({ tournament, sportType }) => {
  const navigate = useNavigate();
  
  const handleTournamentClick = () => {
    navigate(`/Tournamentinner/${tournament.id}`, {
      state: {
        tournamentName: tournament.name,
        sportType: sportType,
        tournamentId: tournament.id
      }
    });
  };

  return (
    <div onClick={handleTournamentClick} className="block cursor-pointer no-underline">
      <div className="row" style={{ paddingTop: "15px" }}>
        <div className="col-md-10 col-lg-10 col-sm-9 col-xs-12 in-play-row-left m-0" style={{ padding: "0px 0px 0px 0px" }}>
          <div className="col-lg-11 col-sm-10 col-xs-12 match-detail-container" style={{ padding: "15px 0px 15px 15px" }}>
            <div className="match-title" style={{ display: "grid" }}>
              <p className="team-name-font-color">{tournament.name || tournament.tournamentName || "Unnamed Tournament"}</p>
              <span className="inplay_txt blinking-inplay" style={{ float: "right", fontWeight: "bold", color: "red" }}>
                View All Matches
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const InPlayMatchRow = ({ item, index, sportType, activeTab }) => {
  const dynamicData = useMemo(() => calculateDynamicData(item, activeTab), [item, activeTab]);
  
  return (
    <Link 
      to={`/gamedetails/${sportType}/${item.eventId}/${getSportTypeId(activeTab)}/?isPlayFlag=${encodeURIComponent(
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
      state={{ item: item }}
      className="block cursor-pointer no-underline"
    >
      <div className="row" style={{ paddingTop: "15px" }}>
        <div className="col-xs-12 top-time-dtl in-play-right-box-color">
          {moment(item?.eventDate || item?.eventTime || item?.startTime).format("DD")}&nbsp;&nbsp;
          {moment(item?.eventDate || item?.eventTime || item?.startTime).format("MMM")}&nbsp;&nbsp;
          {moment(item?.eventDate || item?.eventTime || item?.startTime).format("hh:mm A")}
        </div>

        <div
          className="col-md-10 col-lg-10 col-sm-12 col-xs-12 in-play-row-left"
          style={{ padding: "0px", height: "max-content" }}
        >
          <div
            className="col-lg-12 col-sm-12 col-xs-12 match-detail-container m-0"
            style={{ padding: "15px", margin: '0px' }}
          >
            <div className="match-title text-uppercase ">
              <p className="team-name-font-color " style={{ margin: 0, fontSize: '14px' }}>
                {item?.eventName || item?.matchName || "Match"}
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-2 col-lg-2 col-sm-3 col-xs-3 in-play-row-right in-play-right-box-color">
          <div className="match-time-dtl">
            <p className="match-time-dtl-date">
              {moment(item?.eventDate || item?.eventTime || item?.startTime).format("DD")}
            </p>
            <p className="match-time-dtl-mounth">
              {moment(item?.eventDate || item?.eventTime || item?.startTime).format("MMM")}
            </p>
            <p className="match-time-dtl-mounth">
              {moment(item?.eventDate || item?.eventTime || item?.startTime).format("hh:mm A")}
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
};

const TournamentSportTabs = ({ showTabs, type = "tournaments" }) => {
  const [cookies, setCookie, removeCookie] = useCookies(["user"]);
  const navigate = useNavigate();
  
  const { userId } = cookies.token ? decodedTokenData(cookies) || {} : {};
  const { token } = isAuthenticated(cookies);
  const [matchesData, setMatchesData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const [activeTab, setActiveTab] = useState(
    showTabs == "Cricket" ? 0 : 
    showTabs == "Soccer" ? 1 : 
    showTabs == "Tennis" ? 2 : 0
  );

  const tabs = useMemo(() => [
    { name: "CRICKET", icon: CricketIcon, index: 0, sportType: "cricket" },
    { name: "SOCCER", icon: SoccerIcon, index: 1, sportType: "soccer" },
    { name: "TENNIS", icon: TennisIcon, index: 2, sportType: "tennis" },
  ], []);

  const tabsContainerRef = useRef(null);
  const activeTabRef = useRef(null);
  const socketRef = useRef(null);

  const sportId = useMemo(() => {
    if (Number(activeTab) === 0) return 4;
    if (Number(activeTab) === 1) return 1;
    if (Number(activeTab) === 2) return 2;
    return 4;
  }, [activeTab]);

  // Enhanced Socket Connection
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
      const decodedData = decodeBinary(data);
      setMatchesData(decodedData);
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
    socket.off("matchListData");
    socket.off("connect");

    // Add listeners
    socket.on("matchListData", handleGameData);
    socket.on("connect", handleConnect);
    window.addEventListener("online", handleOnline);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    if (socket.connected) joinRoom();

    // Cleanup
    return () => {
      socketRef.current = false;
      socket.emit("leaveMatchList", sportId);
      socket.off("matchListData", handleGameData);
      socket.off("connect", handleConnect);
      window.removeEventListener("online", handleOnline);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [userId, token, sportId]);

  // Handle token expiration
  useEffect(() => {
    if (matchesData?.error === "Token has expired" || matchesData?.error === "Invalid token") {
      signout(userId, removeCookie, () => {
        navigate("/sign-in");
        return null;
      });
    }
  }, [matchesData, userId, removeCookie, navigate]);

  // Get current sport type
  const currentSportType = useMemo(() => {
    return tabs.find(tab => tab.index === activeTab)?.sportType || "cricket";
  }, [activeTab, tabs]);

  // Process dynamic tournament data from matches
  const processedTournaments = useMemo(() => {
    if (!matchesData || !Array.isArray(matchesData)) return [];
    
    const tournamentMap = new Map();

    matchesData.forEach(match => {
      const tournamentId = match?.seriesId || match?.tournamentId || match?.seriesName || "others";
      const tournamentName = match?.seriesName || match?.tournamentName || "Others";
      
      if (!tournamentMap.has(tournamentId)) {
        tournamentMap.set(tournamentId, {
          id: tournamentId,
          name: tournamentName,
          sportType: currentSportType,
          matchCount: 1
        });
      } else {
        tournamentMap.get(tournamentId).matchCount++;
      }
    });

    return Array.from(tournamentMap.values());
  }, [matchesData, currentSportType]);

  // Process dynamic matches data
  const processedMatches = useMemo(() => {
    if (!matchesData) return [];
    
    if (Array.isArray(matchesData)) {
      return matchesData.filter(match => 
        match?.isPlayFlag !== undefined ? match.isPlayFlag : match?.inPlay !== false
      );
    }
    
    if (matchesData.matches && Array.isArray(matchesData.matches)) {
      return matchesData.matches.filter(match => 
        match?.isPlayFlag !== undefined ? match.isPlayFlag : match?.inPlay !== false
      );
    }
    
    return [];
  }, [matchesData]);

  // Fallback data fetching for non-socket sports
  const {
    isLoading: fallbackLoading,
    isError: fallbackError,
    data: fallbackData,
    refetch: refetchFallback
  } = useQuery(
    ["fallbackMatches", { cookies, activeTab }],
    () => fetchMatchData(activeTab, cookies),
    {
      enabled: !matchesData && ![4, 1, 2].includes(sportId),
      keepPreviousData: true,
      refetchOnWindowFocus: false,
      retry: 3,
    }
  );

  // Use fallback data if socket data is not available
  useEffect(() => {
    if (!matchesData && fallbackData) {
      setMatchesData(fallbackData);
    }
  }, [fallbackData, matchesData]);

  return (
    <div className="overflow-x-hidden overflow-y-hidden container d-flex" style={{ backgroundColor: '#e9e9e9' }}>
      <div className="w-full z-100">
        {showTabs ? (
          <div className="flex w-full mt-1.5 text-center">
            {/* Your existing tab logic for other sports */}
          </div>
        ) : (
          <div className="w-full relative">
            {/* --- Dynamic Sport Tabs --- */}
            <div className="cricket-football-main-div d-flex">
              {tabs.map((tab, index) => (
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

            {/* --- Dynamic Content Section --- */}
            <div
              id="cricketMatches"
              className="match-index-row header-top-spacing match-text-flag-box"
              style={{ paddingTop: '0' }}
            >
              {type === "tournaments" ? (
                // Tournament View
                <>
                  {isLoading ? (
                    // Dynamic Skeleton Loaders for Tournaments
                    [1, 2, 3, 4, 5, 6, 7].map((_, index) => (
                      <div key={index} className="skeleton-match-row">
                        <div className="row" style={{ paddingTop: "15px" }}>
                          <div className="col-md-10 col-lg-10 col-sm-9 col-xs-12 in-play-row-left" style={{ padding: "0px 0px 0px 0px" }}>
                            <div className="col-lg-1 col-sm-2 col-xs-1 flags-container" style={{ padding: "18px 0px 18px 0px" }}></div>
                            <div className="col-lg-11 col-sm-10 col-xs-12 match-detail-container" style={{ padding: "15px 0px 15px 15px" }}>
                              <div className="skeleton-text" style={{ height: "20px", width: "70%", backgroundColor: "#ddd", marginBottom: "10px" }}></div>
                              <div className="skeleton-text" style={{ height: "15px", width: "30%", backgroundColor: "#ddd", float: "right" }}></div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : processedTournaments.length === 0 ? (
                    <div className="no-matches-found text-center py-4">
                      <p className="text-gray-500">No Tournaments Found</p>
                    </div>
                  ) : (
                    // Dynamic Tournament List
                    processedTournaments.map((tournament, index) => (
                      <TournamentRow 
                        key={tournament.id} 
                        tournament={tournament} 
                        sportType={currentSportType}
                      />
                    ))
                  )}
                </>
              ) : (
                // Matches View
                <>
                  {isLoading ? (
                    // Dynamic Skeleton Loaders for Matches
                    [1, 2, 3].map((_, index) => (
                      <div key={index} className="skeleton-match-row">
                        <div className="row" style={{ paddingTop: "15px" }}>
                          <div className="col-md-10 col-lg-10 col-sm-9 col-xs-12 in-play-row-left" style={{ padding: "0px 0px 0px 0px" }}>
                            <div className="col-lg-1 col-sm-2 col-xs-1 flags-container" style={{ padding: "18px 0px 18px 0px" }}></div>
                            <div className="col-lg-11 col-sm-10 col-xs-12 match-detail-container" style={{ padding: "15px 0px 15px 15px" }}>
                              <div className="skeleton-text" style={{ height: "20px", width: "80%", backgroundColor: "#ddd", marginBottom: "10px" }}></div>
                              <div className="skeleton-text" style={{ height: "15px", width: "50%", backgroundColor: "#ddd" }}></div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : processedMatches.length === 0 ? (
                    <div className="no-matches-found text-center py-4">
                      <p className="text-gray-500">No Matches Found</p>
                    </div>
                  ) : (
                    // Dynamic Matches List
                    processedMatches.map((item, index) => (
                      <InPlayMatchRow
                        key={item.eventId || item.matchId || index}
                        item={item}
                        index={index}
                        sportType={currentSportType}
                        activeTab={activeTab}
                      />
                    ))
                  )}
                </>
              )}

              {/* Bottom Spacing */}
              <div className="row" style={{ paddingBottom: '30px', margin: 'auto auto' }}></div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TournamentSportTabs;

// Dynamic Data Calculation Functions
const calculateDynamicData = (item, activeTab) => {
  const getMatchBetsCount = (item) => {
    if (!item) return 0;
    
    if (item.matchOdds && item.matchOdds.runners) {
      return item.matchOdds.runners.length || 0;
    }
    if (item.runners && Array.isArray(item.runners)) {
      return item.runners.length;
    }
    if (item.markets && item.markets.length > 0) {
      return item.markets.reduce((total, market) => total + (market.runners?.length || 0), 0);
    }
    if (item.odds && item.odds.runners) {
      return item.odds.runners.length || 0;
    }
    
    return 0;
  };

  const getSessionBetsCount = (item) => {
    if (!item) return 0;
    
    if (item.sessionMarkets && Array.isArray(item.sessionMarkets)) {
      return item.sessionMarkets.length;
    }
    if (item.session && Array.isArray(item.session)) {
      return item.session.length;
    }
    if (item.markets) {
      const sessionMarkets = Object.keys(item.markets).filter(key => 
        key.toLowerCase().includes('session') || key.toLowerCase().includes('fancy')
      );
      return sessionMarkets.length;
    }
    
    return 0;
  };

  const getIsInPlay = (item) => {
    if (!item) return false;
    
    if (typeof item.isPlayFlag !== 'undefined') return item.isPlayFlag;
    if (item.matchOdds && typeof item.matchOdds.isPlay !== 'undefined') return item.matchOdds.isPlay;
    if (item.inPlay !== undefined) return item.inPlay;
    if (item.status === 'LIVE' || item.matchStatus === 'LIVE') return true;
    if (item.live !== undefined) return item.live;
    
    return false;
  };

  return {
    matchBets: getMatchBetsCount(item),
    sessionBets: getSessionBetsCount(item),
    isInPlay: getIsInPlay(item)
  };
};

// Dynamic Sport Type ID Helper
const getSportTypeId = (activeTab) => {
  const sportTypeMap = {
    0: "4",  // Cricket
    1: "1",  // Soccer
    2: "2",  // Tennis
  };
  
  return sportTypeMap[activeTab] || "4";
};

// Dynamic Match Data Fetching
const fetchMatchData = async (tab, cookies) => {
  try {
    switch (tab) {
      case 0:
        return await getCricketMatchesList(cookies);
      case 1:
        return await getSoccerMatchesList(cookies);
      case 2:
        return await getTennisMatchesList(cookies);
      default:
        return await getCricketMatchesList(cookies);
    }
  } catch (error) {
    console.error(`Error fetching matches for tab ${tab}:`, error);
    return [];
  }
};

// import React, { useState, useRef, useEffect, useMemo } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { useCookies } from "react-cookie";
// import { useQuery } from "react-query";
// import {
//   getCricketMatchesList,
//   getSoccerMatchesList,
//   getTennisMatchesList,
// } from "../helpers/cricket";
// import { decodedTokenData, isAuthenticated, signout } from "../helpers/auth";
// import moment from "moment";
// import { getSocket } from "../utils/socketClient";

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

// const SoccerIcon = () => (
//   <svg x="0px" y="0px" width="20px" height="20px" viewBox="0 0 72.371 72.372" className="pull-left" style={{enableBackground: "new 0 0 72.371 72.372"}}>
//     <g>
//       <g>
//         <path d="M22.57,2.648c-4.489,1.82-8.517,4.496-11.971,7.949C7.144,14.051,4.471,18.08,2.65,22.568C0.892,26.904,0,31.486,0,36.186 c0,4.699,0.892,9.281,2.65,13.615c1.821,4.489,4.495,8.518,7.949,11.971c3.454,3.455,7.481,6.129,11.971,7.949 c4.336,1.76,8.917,2.649,13.617,2.649c4.7,0,9.28-0.892,13.616-2.649c4.488-1.82,8.518-4.494,11.971-7.949 c3.455-3.453,6.129-7.48,7.949-11.971c1.758-4.334,2.648-8.916,2.648-13.615c0-4.7-0.891-9.282-2.648-13.618 c-1.82-4.488-4.496-8.518-7.949-11.971s-7.479-6.129-11.971-7.949C45.467,0.891,40.887,0,36.187,0 C31.487,0,26.906,0.891,22.57,2.648z M9.044,51.419c-1.743-1.094-3.349-2.354-4.771-3.838c-2.172-6.112-2.54-12.729-1.101-19.01 c0.677-1.335,1.447-2.617,2.318-3.845c0.269-0.379,0.518-0.774,0.806-1.142l8.166,4.832c0,0.064,0,0.134,0,0.205 c-0.021,4.392,0.425,8.752,1.313,13.049c0.003,0.02,0.006,0.031,0.01,0.049l-6.333,9.93C9.314,51.579,9.177,51.503,9.044,51.419z M33.324,68.206c1.409,0.719,2.858,1.326,4.347,1.82c-6.325,0.275-12.713-1.207-18.36-4.447L33,68.018 C33.105,68.085,33.212,68.149,33.324,68.206z M33.274,65.735L17.12,62.856c-1.89-2.295-3.59-4.723-5.051-7.318 c-0.372-0.66-0.787-1.301-1.102-1.99l6.327-9.92c0.14,0.035,0.296,0.072,0.473,0.119c3.958,1.059,7.986,1.812,12.042,2.402 c0.237,0.033,0.435,0.062,0.604,0.08l7.584,13.113c-1.316,1.85-2.647,3.69-4.007,5.51C33.764,65.155,33.524,65.446,33.274,65.735z M60.15,60.149c-1.286,1.287-2.651,2.447-4.08,3.481c-0.237-1.894-0.646-3.75-1.223-5.563l8.092-15.096 c2.229-1.015,4.379-2.166,6.375-3.593c0.261-0.185,0.478-0.392,0.646-0.618C69.374,46.561,66.104,54.196,60.15,60.149z M59.791,40.571c0.301,0.574,0.598,1.154,0.896,1.742l-7.816,14.58c-0.045,0.01-0.088,0.02-0.133,0.026 c-4.225,0.789-8.484,1.209-12.779,1.229l-7.8-13.487c1.214-2.254,2.417-4.517,3.61-6.781c0.81-1.536,1.606-3.082,2.401-4.627 l16.143-1.658C56.29,34.495,58.163,37.457,59.791,40.571z M56.516,23.277c-0.766,2.023-1.586,4.025-2.401,6.031l-15.726,1.615 c-0.188-0.248-0.383-0.492-0.588-0.725c-1.857-2.103-3.726-4.193-5.592-6.289c0.017-0.021,0.034-0.037,0.051-0.056 c-0.753-0.752-1.508-1.504-2.261-2.258l4.378-13.181c0.302-0.08,0.606-0.147,0.913-0.18c2.38-0.242,4.763-0.516,7.149-0.654 c1.461-0.082,2.93-0.129,4.416-0.024l10.832,12.209C57.314,20.943,56.95,22.124,56.516,23.277z M60.15,12.221 c2.988,2.99,5.302,6.402,6.938,10.047c-2.024-1.393-4.188-2.539-6.463-3.473c-0.354-0.146-0.717-0.275-1.086-0.402L48.877,6.376 c0.074-0.519,0.113-1.039,0.129-1.563C53.062,6.464,56.864,8.936,60.15,12.221z M25.334,4.182c0.042,0.031,0.062,0.057,0.086,0.064 c2.437,0.842,4.654,2.082,6.744,3.553l-4.09,12.317c-0.021,0.006-0.041,0.012-0.061,0.021c-0.837,0.346-1.69,0.656-2.514,1.031 c-3.395,1.543-6.705,3.252-9.823,5.301l-8.071-4.775c0.012-0.252,0.055-0.508,0.141-0.736c0.542-1.444,1.075-2.896,1.688-4.311 c0.472-1.09,1.01-2.143,1.597-3.172c0.384-0.424,0.782-0.844,1.192-1.254c3.833-3.832,8.363-6.553,13.186-8.162 C25.384,4.098,25.358,4.139,25.334,4.182z" fill="#FFFFFF"></path>
//       </g>
//     </g>
//   </svg>
// );

// const TennisIcon = () => (
//   <svg x="0px" y="0px" width="20px" height="20px" viewBox="0 0 72.371 72.372" className="pull-left" style={{enableBackground: "new 0 0 72.371 72.372"}}>
//     <g>
//       <g>
//         <path d="M22.57,2.648c-4.489,1.82-8.517,4.496-11.971,7.949C7.144,14.051,4.471,18.08,2.65,22.568C0.892,26.904,0,31.486,0,36.186 c0,4.699,0.892,9.281,2.65,13.615c1.821,4.489,4.495,8.518,7.949,11.971c3.454,3.455,7.481,6.129,11.971,7.949 c4.336,1.76,8.917,2.649,13.617,2.649c4.7,0,9.28-0.892,13.616-2.649c4.488-1.82,8.518-4.494,11.971-7.949 c3.455-3.453,6.129-7.48,7.949-11.971c1.758-4.334,2.648-8.916,2.648-13.615c0-4.7-0.891-9.282-2.648-13.618 c-1.82-4.488-4.496-8.518-7.949-11.971s-7.479-6.129-11.971-7.949C45.467,0.891,40.887,0,36.187,0 C31.487,0,26.906,0.891,22.57,2.648z M9.044,51.419c-1.743-1.094-3.349-2.354-4.771-3.838c-2.172-6.112-2.54-12.729-1.101-19.01 c0.677-1.335,1.447-2.617,2.318-3.845c0.269-0.379,0.518-0.774,0.806-1.142l8.166,4.832c0,0.064,0,0.134,0,0.205 c-0.021,4.392,0.425,8.752,1.313,13.049c0.003,0.02,0.006,0.031,0.01,0.049l-6.333,9.93C9.314,51.579,9.177,51.503,9.044,51.419z M33.324,68.206c1.409,0.719,2.858,1.326,4.347,1.82c-6.325,0.275-12.713-1.207-18.36-4.447L33,68.018 C33.105,68.085,33.212,68.149,33.324,68.206z M33.274,65.735L17.12,62.856c-1.89-2.295-3.59-4.723-5.051-7.318 c-0.372-0.66-0.787-1.301-1.102-1.99l6.327-9.92c0.14,0.035,0.296,0.072,0.473,0.119c3.958,1.059,7.986,1.812,12.042,2.402 c0.237,0.033,0.435,0.062,0.604,0.08l7.584,13.113c-1.316,1.85-2.647,3.69-4.007,5.51C33.764,65.155,33.524,65.446,33.274,65.735z M60.15,60.149c-1.286,1.287-2.651,2.447-4.08,3.481c-0.237-1.894-0.646-3.75-1.223-5.563l8.092-15.096 c2.229-1.015,4.379-2.166,6.375-3.593c0.261-0.185,0.478-0.392,0.646-0.618C69.374,46.561,66.104,54.196,60.15,60.149z M59.791,40.571c0.301,0.574,0.598,1.154,0.896,1.742l-7.816,14.58c-0.045,0.01-0.088,0.02-0.133,0.026 c-4.225,0.789-8.484,1.209-12.779,1.229l-7.8-13.487c1.214-2.254,2.417-4.517,3.61-6.781c0.81-1.536,1.606-3.082,2.401-4.627 l16.143-1.658C56.29,34.495,58.163,37.457,59.791,40.571z M56.516,23.277c-0.766,2.023-1.586,4.025-2.401,6.031l-15.726,1.615 c-0.188-0.248-0.383-0.492-0.588-0.725c-1.857-2.103-3.726-4.193-5.592-6.289c0.017-0.021,0.034-0.037,0.051-0.056 c-0.753-0.752-1.508-1.504-2.261-2.258l4.378-13.181c0.302-0.08,0.606-0.147,0.913-0.18c2.38-0.242,4.763-0.516,7.149-0.654 c1.461-0.082,2.93-0.129,4.416-0.024l10.832,12.209C57.314,20.943,56.95,22.124,56.516,23.277z M60.15,12.221 c2.988,2.99,5.302,6.402,6.938,10.047c-2.024-1.393-4.188-2.539-6.463-3.473c-0.354-0.146-0.717-0.275-1.086-0.402L48.877,6.376 c0.074-0.519,0.113-1.039,0.129-1.563C53.062,6.464,56.864,8.936,60.15,12.221z M25.334,4.182c0.042,0.031,0.062,0.057,0.086,0.064 c2.437,0.842,4.654,2.082,6.744,3.553l-4.09,12.317c-0.021,0.006-0.041,0.012-0.061,0.021c-0.837,0.346-1.69,0.656-2.514,1.031 c-3.395,1.543-6.705,3.252-9.823,5.301l-8.071-4.775c0.012-0.252,0.055-0.508,0.141-0.736c0.542-1.444,1.075-2.896,1.688-4.311 c0.472-1.09,1.01-2.143,1.597-3.172c0.384-0.424,0.782-0.844,1.192-1.254c3.833-3.832,8.363-6.553,13.186-8.162 C25.384,4.098,25.358,4.139,25.334,4.182z" fill="#FFFFFF"></path>
//       </g>
//     </g>
//   </svg>
// );

// const TournamentRow = ({ tournament, sportType }) => {
//   const navigate = useNavigate();
  
//   const handleTournamentClick = () => {
//     navigate(`/Tournamentinner/${tournament.id}`, {
//       state: {
//         tournamentName: tournament.name,
//         sportType: sportType,
//         tournamentId: tournament.id
//       }
//     });
//   };

//   return (
//     <div onClick={handleTournamentClick} className="block cursor-pointer no-underline">
//       <div className="row" style={{ paddingTop: "15px" }}>
//         <div className="col-md-10 col-lg-10 col-sm-9 col-xs-12 in-play-row-left m-0" style={{ padding: "0px 0px 0px 0px" }}>
//           <div className="col-lg-11 col-sm-10 col-xs-12 match-detail-container" style={{ padding: "15px 0px 15px 15px" }}>
//             <div className="match-title" style={{ display: "grid" }}>
//               <p className="team-name-font-color">{tournament.name || tournament.tournamentName || "Unnamed Tournament"}</p>
//               <span className="inplay_txt blinking-inplay" style={{ float: "right", fontWeight: "bold", color: "red" }}>
//                 View All Matches
//               </span>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// const InPlayMatchRow = ({ item, index, sportType, activeTab }) => {
//   const dynamicData = useMemo(() => calculateDynamicData(item, activeTab), [item, activeTab]);
  
//   return (
//     <Link 
//       to={`/gamedetails/${sportType}/${item.eventId}/${getSportTypeId(activeTab)}/?isPlayFlag=${encodeURIComponent(
//         item?.isPlayFlag || item?.matchOdds?.isPlay || false
//       )}&eventName=${encodeURIComponent(
//         item?.eventName || item?.matchName || ""
//       )}&seriesName=${encodeURIComponent(
//         item?.seriesName || item?.tournamentName || ""
//       )}&marketId=${encodeURIComponent(
//         item?.marketId || item?.mainMarketId || ""
//       )}&eventDateOrEventTime=${encodeURIComponent(
//         item?.eventDate || item?.eventTime || item?.startTime || ""
//       )}`}
//       state={{ item: item }}
//       className="block cursor-pointer no-underline"
//     >
//       <div className="row" style={{ paddingTop: "15px" }}>
//         <div className="col-xs-12 top-time-dtl in-play-right-box-color">
//           {moment(item?.eventDate || item?.eventTime || item?.startTime).format("DD")}&nbsp;&nbsp;
//           {moment(item?.eventDate || item?.eventTime || item?.startTime).format("MMM")}&nbsp;&nbsp;
//           {moment(item?.eventDate || item?.eventTime || item?.startTime).format("hh:mm A")}
//         </div>

//         <div
//           className="col-md-10 col-lg-10 col-sm-12 col-xs-12 in-play-row-left"
//           style={{ padding: "0px", height: "max-content" }}
//         >
//           <div
//             className="col-lg-12 col-sm-12 col-xs-12 match-detail-container m-0"
//             style={{ padding: "15px", margin: '0px' }}
//           >
//             <div className="match-title text-uppercase ">
//               <p className="team-name-font-color " style={{ margin: 0, fontSize: '14px' }}>
//                 {item?.eventName || item?.matchName || "Match"}
//               </p>
//             </div>
//           </div>
//         </div>

//         <div className="col-md-2 col-lg-2 col-sm-3 col-xs-3 in-play-row-right in-play-right-box-color">
//           <div className="match-time-dtl">
//             <p className="match-time-dtl-date">
//               {moment(item?.eventDate || item?.eventTime || item?.startTime).format("DD")}
//             </p>
//             <p className="match-time-dtl-mounth">
//               {moment(item?.eventDate || item?.eventTime || item?.startTime).format("MMM")}
//             </p>
//             <p className="match-time-dtl-mounth">
//               {moment(item?.eventDate || item?.eventTime || item?.startTime).format("hh:mm A")}
//             </p>
//           </div>
//         </div>
//       </div>
//     </Link>
//   );
// };

// const TournamentSportTabs = ({ showTabs, type = "tournaments" }) => {
//   const [cookies, setCookie, removeCookie] = useCookies(["user"]);
//   const navigate = useNavigate();
  
//   // All Cookies and Authentication
//   const { userId } = cookies.token ? decodedTokenData(cookies) || {} : {};
//   const { token } = isAuthenticated(cookies);
//   const [matchesData, setMatchesData] = useState(null);
//   const [isLoading, setIsLoading] = useState(false);

//   const [activeTab, setActiveTab] = useState(
//     showTabs == "Cricket" ? 0 : 
//     showTabs == "Soccer" ? 1 : 
//     showTabs == "Tennis" ? 2 : 0
//   );

//   const tabs = useMemo(() => [
//     { name: "CRICKET", icon: CricketIcon, index: 0, sportType: "cricket" },
//     { name: "SOCCER", icon: SoccerIcon, index: 1, sportType: "soccer" },
//     { name: "TENNIS", icon: TennisIcon, index: 2, sportType: "tennis" },
//   ], []);

//   const tabsContainerRef = useRef(null);
//   const activeTabRef = useRef(null);
//   const socketRef = useRef(null);

//   const sportId = useMemo(() => {
//     if (Number(activeTab) === 0) return 4;
//     if (Number(activeTab) === 1) return 1;
//     if (Number(activeTab) === 2) return 2;
//     return 4;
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
//       setMatchesData(data);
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
//     socket.off("matchListData");
//     socket.off("connect");

//     // Add listeners
//     socket.on("matchListData", handleGameData);
//     socket.on("connect", handleConnect);
//     window.addEventListener("online", handleOnline);
//     document.addEventListener("visibilitychange", handleVisibilityChange);

//     // Join immediately if already connected
//     if (socket.connected) joinRoom();

//     // Cleanup
//     return () => {
//       socketRef.current = false;
//       socket.emit("leaveMatchList", sportId);
//       socket.off("matchListData", handleGameData);
//       socket.off("connect", handleConnect);
//       window.removeEventListener("online", handleOnline);
//       document.removeEventListener("visibilitychange", handleVisibilityChange);
//     };
//   }, [userId, token, sportId]);

//   // Handle token expiration
//   useEffect(() => {
//     if (matchesData?.error === "Token has expired" || matchesData?.error === "Invalid token") {
//       signout(userId, removeCookie, () => {
//         navigate("/sign-in");
//         return null;
//       });
//     }
//   }, [matchesData, userId, removeCookie, navigate]);

//   // Get current sport type
//   const currentSportType = useMemo(() => {
//     return tabs.find(tab => tab.index === activeTab)?.sportType || "cricket";
//   }, [activeTab, tabs]);

//   // Process dynamic tournament data from matches
//   const processedTournaments = useMemo(() => {
//     if (!matchesData || !Array.isArray(matchesData)) return [];
    
//     // Extract unique tournaments from matches
//     const tournamentMap = new Map();

//     matchesData.forEach(match => {
//       const tournamentId = match?.seriesId || match?.tournamentId || match?.seriesName || "others";
//       const tournamentName = match?.seriesName || match?.tournamentName || "Others";
      
//       if (!tournamentMap.has(tournamentId)) {
//         tournamentMap.set(tournamentId, {
//           id: tournamentId,
//           name: tournamentName,
//           sportType: currentSportType,
//           matchCount: 1
//         });
//       } else {
//         tournamentMap.get(tournamentId).matchCount++;
//       }
//     });

//     return Array.from(tournamentMap.values());
//   }, [matchesData, currentSportType]);

//   // Process dynamic matches data
//   const processedMatches = useMemo(() => {
//     if (!matchesData) return [];
    
//     if (Array.isArray(matchesData)) {
//       return matchesData.filter(match => 
//         match?.isPlayFlag !== undefined ? match.isPlayFlag : match?.inPlay !== false
//       );
//     }
    
//     if (matchesData.matches && Array.isArray(matchesData.matches)) {
//       return matchesData.matches.filter(match => 
//         match?.isPlayFlag !== undefined ? match.isPlayFlag : match?.inPlay !== false
//       );
//     }
    
//     return [];
//   }, [matchesData]);

//   // Fallback data fetching for non-socket sports
//   const {
//     isLoading: fallbackLoading,
//     isError: fallbackError,
//     data: fallbackData,
//     refetch: refetchFallback
//   } = useQuery(
//     ["fallbackMatches", { cookies, activeTab }],
//     () => fetchMatchData(activeTab, cookies),
//     {
//       enabled: !matchesData && ![4, 1, 2].includes(sportId),
//       keepPreviousData: true,
//       refetchOnWindowFocus: false,
//       retry: 3,
//     }
//   );

//   // Use fallback data if socket data is not available
//   useEffect(() => {
//     if (!matchesData && fallbackData) {
//       setMatchesData(fallbackData);
//     }
//   }, [fallbackData, matchesData]);

//   return (
//     <div className="overflow-x-hidden overflow-y-hidden container d-flex" style={{ backgroundColor: '#e9e9e9' }}>
//       <div className="w-full z-100">
//         {showTabs ? (
//           <div className="flex w-full mt-1.5 text-center">
//             {/* Your existing tab logic for other sports */}
//           </div>
//         ) : (
//           <div className="w-full relative">
//             {/* --- Dynamic Sport Tabs --- */}
//             <div className="cricket-football-main-div d-flex">
//               {tabs.map((tab, index) => (
//                 <button
//                   type="button"
//                   key={index}
//                   ref={activeTab === tab.index ? activeTabRef : null}
//                   id={`${tab.name.toLowerCase()}-button`}
//                   className={`maintabBtn d-flex ${tab.name.toLowerCase()}-button ${
//                     activeTab === tab.index ? 'active' : ''
//                   } ${tab.name === 'TENNIS' ? 'tennisbtn' : ''}`}
//                   onClick={() => setActiveTab(tab.index)}
//                 >
//                   <tab.icon />
//                   {tab.name.charAt(0).toUpperCase() + tab.name.slice(1).toLowerCase()}
//                 </button>
//               ))}
//             </div>

//             {/* --- Dynamic Content Section --- */}
//             <div
//               id="cricketMatches"
//               className="match-index-row header-top-spacing match-text-flag-box"
//               style={{ paddingTop: '0' }}
//             >
//               {type === "tournaments" ? (
//                 // Tournament View
//                 <>
//                   {isLoading ? (
//                     // Dynamic Skeleton Loaders for Tournaments
//                     [1, 2, 3, 4, 5, 6, 7].map((_, index) => (
//                       <div key={index} className="skeleton-match-row">
//                         <div className="row" style={{ paddingTop: "15px" }}>
//                           <div className="col-md-10 col-lg-10 col-sm-9 col-xs-12 in-play-row-left" style={{ padding: "0px 0px 0px 0px" }}>
//                             <div className="col-lg-1 col-sm-2 col-xs-1 flags-container" style={{ padding: "18px 0px 18px 0px" }}></div>
//                             <div className="col-lg-11 col-sm-10 col-xs-12 match-detail-container" style={{ padding: "15px 0px 15px 15px" }}>
//                               <div className="skeleton-text" style={{ height: "20px", width: "70%", backgroundColor: "#ddd", marginBottom: "10px" }}></div>
//                               <div className="skeleton-text" style={{ height: "15px", width: "30%", backgroundColor: "#ddd", float: "right" }}></div>
//                             </div>
//                           </div>
//                         </div>
//                       </div>
//                     ))
//                   ) : processedTournaments.length === 0 ? (
//                     <div className="no-matches-found text-center py-4">
//                       <p className="text-gray-500">No Tournaments Found</p>
//                     </div>
//                   ) : (
//                     // Dynamic Tournament List
//                     processedTournaments.map((tournament, index) => (
//                       <TournamentRow 
//                         key={tournament.id} 
//                         tournament={tournament} 
//                         sportType={currentSportType}
//                       />
//                     ))
//                   )}
//                 </>
//               ) : (
//                 // Matches View
//                 <>
//                   {isLoading ? (
//                     // Dynamic Skeleton Loaders for Matches
//                     [1, 2, 3].map((_, index) => (
//                       <div key={index} className="skeleton-match-row">
//                         <div className="row" style={{ paddingTop: "15px" }}>
//                           <div className="col-md-10 col-lg-10 col-sm-9 col-xs-12 in-play-row-left" style={{ padding: "0px 0px 0px 0px" }}>
//                             <div className="col-lg-1 col-sm-2 col-xs-1 flags-container" style={{ padding: "18px 0px 18px 0px" }}></div>
//                             <div className="col-lg-11 col-sm-10 col-xs-12 match-detail-container" style={{ padding: "15px 0px 15px 15px" }}>
//                               <div className="skeleton-text" style={{ height: "20px", width: "80%", backgroundColor: "#ddd", marginBottom: "10px" }}></div>
//                               <div className="skeleton-text" style={{ height: "15px", width: "50%", backgroundColor: "#ddd" }}></div>
//                             </div>
//                           </div>
//                         </div>
//                       </div>
//                     ))
//                   ) : processedMatches.length === 0 ? (
//                     <div className="no-matches-found text-center py-4">
//                       <p className="text-gray-500">No Matches Found</p>
//                     </div>
//                   ) : (
//                     // Dynamic Matches List
//                     processedMatches.map((item, index) => (
//                       <InPlayMatchRow
//                         key={item.eventId || item.matchId || index}
//                         item={item}
//                         index={index}
//                         sportType={currentSportType}
//                         activeTab={activeTab}
//                       />
//                     ))
//                   )}
//                 </>
//               )}

//               {/* Bottom Spacing */}
//               <div className="row" style={{ paddingBottom: '30px', margin: 'auto auto' }}></div>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default TournamentSportTabs;

// // Dynamic Data Calculation Functions
// const calculateDynamicData = (item, activeTab) => {
//   const getMatchBetsCount = (item) => {
//     if (!item) return 0;
    
//     if (item.matchOdds && item.matchOdds.runners) {
//       return item.matchOdds.runners.length || 0;
//     }
//     if (item.runners && Array.isArray(item.runners)) {
//       return item.runners.length;
//     }
//     if (item.markets && item.markets.length > 0) {
//       return item.markets.reduce((total, market) => total + (market.runners?.length || 0), 0);
//     }
//     if (item.odds && item.odds.runners) {
//       return item.odds.runners.length || 0;
//     }
    
//     return 0;
//   };

//   const getSessionBetsCount = (item) => {
//     if (!item) return 0;
    
//     if (item.sessionMarkets && Array.isArray(item.sessionMarkets)) {
//       return item.sessionMarkets.length;
//     }
//     if (item.session && Array.isArray(item.session)) {
//       return item.session.length;
//     }
//     if (item.markets) {
//       const sessionMarkets = Object.keys(item.markets).filter(key => 
//         key.toLowerCase().includes('session') || key.toLowerCase().includes('fancy')
//       );
//       return sessionMarkets.length;
//     }
    
//     return 0;
//   };

//   const getIsInPlay = (item) => {
//     if (!item) return false;
    
//     if (typeof item.isPlayFlag !== 'undefined') return item.isPlayFlag;
//     if (item.matchOdds && typeof item.matchOdds.isPlay !== 'undefined') return item.matchOdds.isPlay;
//     if (item.inPlay !== undefined) return item.inPlay;
//     if (item.status === 'LIVE' || item.matchStatus === 'LIVE') return true;
//     if (item.live !== undefined) return item.live;
    
//     return false;
//   };

//   return {
//     matchBets: getMatchBetsCount(item),
//     sessionBets: getSessionBetsCount(item),
//     isInPlay: getIsInPlay(item)
//   };
// };

// // Dynamic Sport Type ID Helper
// const getSportTypeId = (activeTab) => {
//   const sportTypeMap = {
//     0: "4",  // Cricket
//     1: "1",  // Soccer
//     2: "2",  // Tennis
//   };
  
//   return sportTypeMap[activeTab] || "4";
// };

// // Dynamic Match Data Fetching - Existing exports use karo
// const fetchMatchData = async (tab, cookies) => {
//   try {
//     switch (tab) {
//       case 0:
//         return await getCricketMatchesList(cookies);
//       case 1:
//         return await getSoccerMatchesList(cookies);
//       case 2:
//         return await getTennisMatchesList(cookies);
//       default:
//         return await getCricketMatchesList(cookies);
//     }
//   } catch (error) {
//     console.error(`Error fetching matches for tab ${tab}:`, error);
//     return [];
//   }
// };


// import React, { useState, useRef, useEffect, useMemo } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { useCookies } from "react-cookie";
// import { useQuery } from "react-query";
// import {
//   getCricketMatchesList,
//   getSoccerMatchesList,
//   getTennisMatchesList,
// } from "../helpers/cricket";
// import { decodedTokenData, signout } from "../helpers/auth";
// import moment from "moment";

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
// const SoccerIcon = () => (
//   <svg x="0px" y="0px" width="20px" height="20px" viewBox="0 0 72.371 72.372" className="pull-left" style={{enableBackground: "new 0 0 72.371 72.372"}}>
//     <g>
//       <g>
//         <path d="M22.57,2.648c-4.489,1.82-8.517,4.496-11.971,7.949C7.144,14.051,4.471,18.08,2.65,22.568C0.892,26.904,0,31.486,0,36.186 c0,4.699,0.892,9.281,2.65,13.615c1.821,4.489,4.495,8.518,7.949,11.971c3.454,3.455,7.481,6.129,11.971,7.949 c4.336,1.76,8.917,2.649,13.617,2.649c4.7,0,9.28-0.892,13.616-2.649c4.488-1.82,8.518-4.494,11.971-7.949 c3.455-3.453,6.129-7.48,7.949-11.971c1.758-4.334,2.648-8.916,2.648-13.615c0-4.7-0.891-9.282-2.648-13.618 c-1.82-4.488-4.496-8.518-7.949-11.971s-7.479-6.129-11.971-7.949C45.467,0.891,40.887,0,36.187,0 C31.487,0,26.906,0.891,22.57,2.648z M9.044,51.419c-1.743-1.094-3.349-2.354-4.771-3.838c-2.172-6.112-2.54-12.729-1.101-19.01 c0.677-1.335,1.447-2.617,2.318-3.845c0.269-0.379,0.518-0.774,0.806-1.142l8.166,4.832c0,0.064,0,0.134,0,0.205 c-0.021,4.392,0.425,8.752,1.313,13.049c0.003,0.02,0.006,0.031,0.01,0.049l-6.333,9.93C9.314,51.579,9.177,51.503,9.044,51.419z M33.324,68.206c1.409,0.719,2.858,1.326,4.347,1.82c-6.325,0.275-12.713-1.207-18.36-4.447L33,68.018 C33.105,68.085,33.212,68.149,33.324,68.206z M33.274,65.735L17.12,62.856c-1.89-2.295-3.59-4.723-5.051-7.318 c-0.372-0.66-0.787-1.301-1.102-1.99l6.327-9.92c0.14,0.035,0.296,0.072,0.473,0.119c3.958,1.059,7.986,1.812,12.042,2.402 c0.237,0.033,0.435,0.062,0.604,0.08l7.584,13.113c-1.316,1.85-2.647,3.69-4.007,5.51C33.764,65.155,33.524,65.446,33.274,65.735z M60.15,60.149c-1.286,1.287-2.651,2.447-4.08,3.481c-0.237-1.894-0.646-3.75-1.223-5.563l8.092-15.096 c2.229-1.015,4.379-2.166,6.375-3.593c0.261-0.185,0.478-0.392,0.646-0.618C69.374,46.561,66.104,54.196,60.15,60.149z M59.791,40.571c0.301,0.574,0.598,1.154,0.896,1.742l-7.816,14.58c-0.045,0.01-0.088,0.02-0.133,0.026 c-4.225,0.789-8.484,1.209-12.779,1.229l-7.8-13.487c1.214-2.254,2.417-4.517,3.61-6.781c0.81-1.536,1.606-3.082,2.401-4.627 l16.143-1.658C56.29,34.495,58.163,37.457,59.791,40.571z M56.516,23.277c-0.766,2.023-1.586,4.025-2.401,6.031l-15.726,1.615 c-0.188-0.248-0.383-0.492-0.588-0.725c-1.857-2.103-3.726-4.193-5.592-6.289c0.017-0.021,0.034-0.037,0.051-0.056 c-0.753-0.752-1.508-1.504-2.261-2.258l4.378-13.181c0.302-0.08,0.606-0.147,0.913-0.18c2.38-0.242,4.763-0.516,7.149-0.654 c1.461-0.082,2.93-0.129,4.416-0.024l10.832,12.209C57.314,20.943,56.95,22.124,56.516,23.277z M60.15,12.221 c2.988,2.99,5.302,6.402,6.938,10.047c-2.024-1.393-4.188-2.539-6.463-3.473c-0.354-0.146-0.717-0.275-1.086-0.402L48.877,6.376 c0.074-0.519,0.113-1.039,0.129-1.563C53.062,6.464,56.864,8.936,60.15,12.221z M25.334,4.182c0.042,0.031,0.062,0.057,0.086,0.064 c2.437,0.842,4.654,2.082,6.744,3.553l-4.09,12.317c-0.021,0.006-0.041,0.012-0.061,0.021c-0.837,0.346-1.69,0.656-2.514,1.031 c-3.395,1.543-6.705,3.252-9.823,5.301l-8.071-4.775c0.012-0.252,0.055-0.508,0.141-0.736c0.542-1.444,1.075-2.896,1.688-4.311 c0.472-1.09,1.01-2.143,1.597-3.172c0.384-0.424,0.782-0.844,1.192-1.254c3.833-3.832,8.363-6.553,13.186-8.162 C25.384,4.098,25.358,4.139,25.334,4.182z" fill="#FFFFFF"></path>
//       </g>
//     </g>
//   </svg>
// );
// const TennisIcon = () => (
//   <svg x="0px" y="0px" width="20px" height="20px" viewBox="0 0 72.371 72.372" className="pull-left" style={{enableBackground: "new 0 0 72.371 72.372"}}>
//     <g>
//       <g>
//         <path d="M22.57,2.648c-4.489,1.82-8.517,4.496-11.971,7.949C7.144,14.051,4.471,18.08,2.65,22.568C0.892,26.904,0,31.486,0,36.186 c0,4.699,0.892,9.281,2.65,13.615c1.821,4.489,4.495,8.518,7.949,11.971c3.454,3.455,7.481,6.129,11.971,7.949 c4.336,1.76,8.917,2.649,13.617,2.649c4.7,0,9.28-0.892,13.616-2.649c4.488-1.82,8.518-4.494,11.971-7.949 c3.455-3.453,6.129-7.48,7.949-11.971c1.758-4.334,2.648-8.916,2.648-13.615c0-4.7-0.891-9.282-2.648-13.618 c-1.82-4.488-4.496-8.518-7.949-11.971s-7.479-6.129-11.971-7.949C45.467,0.891,40.887,0,36.187,0 C31.487,0,26.906,0.891,22.57,2.648z M9.044,51.419c-1.743-1.094-3.349-2.354-4.771-3.838c-2.172-6.112-2.54-12.729-1.101-19.01 c0.677-1.335,1.447-2.617,2.318-3.845c0.269-0.379,0.518-0.774,0.806-1.142l8.166,4.832c0,0.064,0,0.134,0,0.205 c-0.021,4.392,0.425,8.752,1.313,13.049c0.003,0.02,0.006,0.031,0.01,0.049l-6.333,9.93C9.314,51.579,9.177,51.503,9.044,51.419z M33.324,68.206c1.409,0.719,2.858,1.326,4.347,1.82c-6.325,0.275-12.713-1.207-18.36-4.447L33,68.018 C33.105,68.085,33.212,68.149,33.324,68.206z M33.274,65.735L17.12,62.856c-1.89-2.295-3.59-4.723-5.051-7.318 c-0.372-0.66-0.787-1.301-1.102-1.99l6.327-9.92c0.14,0.035,0.296,0.072,0.473,0.119c3.958,1.059,7.986,1.812,12.042,2.402 c0.237,0.033,0.435,0.062,0.604,0.08l7.584,13.113c-1.316,1.85-2.647,3.69-4.007,5.51C33.764,65.155,33.524,65.446,33.274,65.735z M60.15,60.149c-1.286,1.287-2.651,2.447-4.08,3.481c-0.237-1.894-0.646-3.75-1.223-5.563l8.092-15.096 c2.229-1.015,4.379-2.166,6.375-3.593c0.261-0.185,0.478-0.392,0.646-0.618C69.374,46.561,66.104,54.196,60.15,60.149z M59.791,40.571c0.301,0.574,0.598,1.154,0.896,1.742l-7.816,14.58c-0.045,0.01-0.088,0.02-0.133,0.026 c-4.225,0.789-8.484,1.209-12.779,1.229l-7.8-13.487c1.214-2.254,2.417-4.517,3.61-6.781c0.81-1.536,1.606-3.082,2.401-4.627 l16.143-1.658C56.29,34.495,58.163,37.457,59.791,40.571z M56.516,23.277c-0.766,2.023-1.586,4.025-2.401,6.031l-15.726,1.615 c-0.188-0.248-0.383-0.492-0.588-0.725c-1.857-2.103-3.726-4.193-5.592-6.289c0.017-0.021,0.034-0.037,0.051-0.056 c-0.753-0.752-1.508-1.504-2.261-2.258l4.378-13.181c0.302-0.08,0.606-0.147,0.913-0.18c2.38-0.242,4.763-0.516,7.149-0.654 c1.461-0.082,2.93-0.129,4.416-0.024l10.832,12.209C57.314,20.943,56.95,22.124,56.516,23.277z M60.15,12.221 c2.988,2.99,5.302,6.402,6.938,10.047c-2.024-1.393-4.188-2.539-6.463-3.473c-0.354-0.146-0.717-0.275-1.086-0.402L48.877,6.376 c0.074-0.519,0.113-1.039,0.129-1.563C53.062,6.464,56.864,8.936,60.15,12.221z M25.334,4.182c0.042,0.031,0.062,0.057,0.086,0.064 c2.437,0.842,4.654,2.082,6.744,3.553l-4.09,12.317c-0.021,0.006-0.041,0.012-0.061,0.021c-0.837,0.346-1.69,0.656-2.514,1.031 c-3.395,1.543-6.705,3.252-9.823,5.301l-8.071-4.775c0.012-0.252,0.055-0.508,0.141-0.736c0.542-1.444,1.075-2.896,1.688-4.311 c0.472-1.09,1.01-2.143,1.597-3.172c0.384-0.424,0.782-0.844,1.192-1.254c3.833-3.832,8.363-6.553,13.186-8.162 C25.384,4.098,25.358,4.139,25.334,4.182z" fill="#FFFFFF"></path>
//       </g>
//     </g>
//   </svg>
// );
// const TournamentRow = ({ tournament, sportType }) => {
//   const navigate = useNavigate();
  
//   const handleTournamentClick = () => {
//     navigate(`/Tournamentinner/${tournament.id}`, {
//       state: {
//         tournamentName: tournament.name,
//         sportType: sportType,
//         tournamentId: tournament.id
//       }
//     });
//   };
 

//   return (
//     <div onClick={handleTournamentClick} className="block cursor-pointer no-underline">
//       <div className="row" style={{ paddingTop: "15px" }}>
//         <div className="col-md-10 col-lg-10 col-sm-9 col-xs-12 in-play-row-left m-0" style={{ padding: "0px 0px 0px 0px" }}>
//           {/* <div className="col-lg-1 col-sm-2 col-xs-1 flags-container" style={{ padding: "18px 0px 18px 0px" }}></div> */}
//           <div className="col-lg-11 col-sm-10 col-xs-12 match-detail-container" style={{ padding: "15px 0px 15px 15px" }}>
//             <div className="match-title" style={{ display: "grid" }}>
//               <p className="team-name-font-color">{tournament.name || tournament.tournamentName || "Unnamed Tournament"}</p>
//               <span className="inplay_txt blinking-inplay" style={{ float: "right", fontWeight: "bold", color: "red" }}>
//                 View All Matches
//               </span>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// // Dynamic InPlay Match Row Component
// const InPlayMatchRow = ({ item, index, sportType, activeTab }) => {
//   const dynamicData = useMemo(() => calculateDynamicData(item, activeTab), [item, activeTab]);
  
//   return (
//     <Link 
//     to={`/Tournamentinner/${tournament.id}`}
//     //    to={`/gamedetails/${sportType}/${item.eventId}/${getSportTypeId(activeTab)}/?isPlayFlag=${encodeURIComponent(
//     //     item?.isPlayFlag || item?.matchOdds?.isPlay || false
//     //   )}&eventName=${encodeURIComponent(
//     //     item?.eventName || item?.matchName || ""
//     //   )}&seriesName=${encodeURIComponent(
//     //     item?.seriesName || item?.tournamentName || ""
//     //   )}&marketId=${encodeURIComponent(
//     //     item?.marketId || item?.mainMarketId || ""
//     //   )}&eventDateOrEventTime=${encodeURIComponent(
//     //     item?.eventDate || item?.eventTime || item?.startTime || ""
//     //   )}`}
//       state={{ item: item }}
//       className="block cursor-pointer no-underline"
   
//    >
//       <div className="row" style={{ paddingTop: "15px" }}>
//         <div className="col-xs-12 top-time-dtl in-play-right-box-color">
//           {moment(item?.eventDate || item?.eventTime || item?.startTime).format("DD")}&nbsp;&nbsp;
//           {moment(item?.eventDate || item?.eventTime || item?.startTime).format("MMM")}&nbsp;&nbsp;
//           {moment(item?.eventDate || item?.eventTime || item?.startTime).format("hh:mm A")}
//         </div>

//         <div
//           className="col-md-10 col-lg-10 col-sm-12 col-xs-12 in-play-row-left"
//           style={{ padding: "0px", height: "max-content" }}
//         >
//           <div
//             className="col-lg-12 col-sm-12 col-xs-12 match-detail-container m-0"
//             style={{ padding: "15px", margin: '0px' }}
//           >
//             <div className="match-title text-uppercase ">
//               <p className="team-name-font-color " style={{ margin: 0, fontSize: '14px' }}>
//                 {item?.eventName || item?.matchName || "Match"}
//               </p>
//             </div>
//           </div>
//         </div>

//         <div className="col-md-2 col-lg-2 col-sm-3 col-xs-3 in-play-row-right in-play-right-box-color">
//           <div className="match-time-dtl">
//             <p className="match-time-dtl-date">
//               {moment(item?.eventDate || item?.eventTime || item?.startTime).format("DD")}
//             </p>
//             <p className="match-time-dtl-mounth">
//               {moment(item?.eventDate || item?.eventTime || item?.startTime).format("MMM")}
//             </p>
//             <p className="match-time-dtl-mounth">
//               {moment(item?.eventDate || item?.eventTime || item?.startTime).format("hh:mm A")}
//             </p>
//           </div>
//         </div>
//       </div>
//     </Link>
//   );
// };

// const UpCommingSportTabs = ({ showTabs, type = "tournaments" }) => {
//   const [cookies, setCookie, removeCookie] = useCookies(["user"]);
//   const navigate = useNavigate();
//   const [activeTab, setActiveTab] = useState(
//     showTabs == "Cricket" ? 0 : 
//     showTabs == "Soccer" ? 1 : 
//     showTabs == "Tennis" ? 2 : 
//     showTabs == "Casino" ? 3 : 0
//   );

//   const tabs = useMemo(() => [
//     { name: "CRICKET", icon: CricketIcon, index: 0, sportType: "cricket" },
//     { name: "SOCCER", icon: SoccerIcon, index: 1, sportType: "soccer" },
//     { name: "TENNIS", icon: TennisIcon, index: 2, sportType: "tennis" },
//   ], []);

//   const tabsContainerRef = useRef(null);
//   const activeTabRef = useRef(null);

//   const { userId } = cookies.user ? decodedTokenData(cookies) || {} : {};

//   // Dynamic data fetching - matches se hi tournaments extract karenge
//   const {
//     isLoading: matchesLoading,
//     isError: matchesError,
//     data: matchesData,
//     refetch: refetchMatches
//   } = useQuery(
//     ["matches", { cookies, activeTab }],
//     () => fetchMatchData(activeTab, cookies),
//     {
//       keepPreviousData: true,
//       refetchOnWindowFocus: false,
//       refetchInterval: activeTab <= 2 ? 10000 : false,
//       retry: 3,
//     }
//   );

//   useEffect(() => {
//     if (matchesData?.error === "Token has expired" || matchesData?.error === "Invalid token") {
//       signout(userId, removeCookie, () => {
//         navigate("/sign-in");
//         return null;
//       });
//     }
//   }, [matchesError, matchesData]);

//   // Get current sport type
//   const currentSportType = useMemo(() => {
//     return tabs.find(tab => tab.index === activeTab)?.sportType || "cricket";
//   }, [activeTab, tabs]);

//   // Process dynamic tournament data from matches
//   const processedTournaments = useMemo(() => {
//     if (!matchesData || !Array.isArray(matchesData)) return [];
    
//     // Extract unique tournaments from matches
//     const tournamentMap = new Map();
//      console.log({tournamentMap})
//     matchesData.forEach(match => {
//       const tournamentId = match?.seriesId || match?.tournamentId || match?.seriesName || "others";
//       const tournamentName = match?.seriesName || match?.tournamentName || "Others";
      
//       if (!tournamentMap.has(tournamentId)) {
//         tournamentMap.set(tournamentId, {
//           id: tournamentId,
//           name: tournamentName,
//           sportType: currentSportType,
//           matchCount: 1
//         });
//       } else {
//         tournamentMap.get(tournamentId).matchCount++;
//       }
//     });
//     console.log({matchesData})
//     return Array.from(tournamentMap.values());
//   }, [matchesData, currentSportType]);

//   // Process dynamic matches data
//   const processedMatches = useMemo(() => {
//     if (!matchesData) return [];
    
//     if (Array.isArray(matchesData)) {
//       return matchesData.filter(match => 
//         match?.isPlayFlag !== undefined ? match.isPlayFlag : match?.inPlay !== false
//       );
//     }
    
//     if (matchesData.matches && Array.isArray(matchesData.matches)) {
//       return matchesData.matches.filter(match => 
//         match?.isPlayFlag !== undefined ? match.isPlayFlag : match?.inPlay !== false
//       );
//     }
    
//     return [];
//   }, [matchesData]);

//   // Auto-refetch when tab changes
//   useEffect(() => {
//     refetchMatches();
//   }, [activeTab, refetchMatches]);

//   return (
//     <div className="overflow-x-hidden overflow-y-hidden container d-flex" style={{ backgroundColor: '#e9e9e9' }}>
//       <div className="w-full z-100">
//         {showTabs ? (
//           <div className="flex w-full mt-1.5 text-center">
//             {/* Your existing tab logic for other sports */}
//           </div>
//         ) : (
//           <div className="w-full relative">
//             {/* --- Dynamic Sport Tabs --- */}
//             <div className="cricket-football-main-div d-flex">
//               {tabs.map((tab, index) => (
//                 <button
//                   type="button"
//                   key={index}
//                   ref={activeTab === tab.index ? activeTabRef : null}
//                   id={`${tab.name.toLowerCase()}-button`}
//                   className={`maintabBtn d-flex ${tab.name.toLowerCase()}-button ${
//                     activeTab === tab.index ? 'active' : ''
//                   } ${tab.name === 'TENNIS' ? 'tennisbtn' : ''}`}
//                   onClick={() => setActiveTab(tab.index)}
//                 >
//                   <tab.icon />
//                   {tab.name.charAt(0).toUpperCase() + tab.name.slice(1).toLowerCase()}
//                 </button>
//               ))}
//             </div>

//             {/* --- Dynamic Content Section --- */}
//             <div
//               id="cricketMatches"
//               className="match-index-row header-top-spacing match-text-flag-box"
//               style={{ paddingTop: '0' }}
//             >
//               {type === "tournaments" ? (
//                 // Tournament View
//                 <>
//                   {matchesLoading ? (
//                     // Dynamic Skeleton Loaders for Tournaments
//                     [1, 2, 3, 4, 5, 6, 7].map((_, index) => (
//                       <div key={index} className="skeleton-match-row">
//                         <div className="row" style={{ paddingTop: "15px" }}>
//                           <div className="col-md-10 col-lg-10 col-sm-9 col-xs-12 in-play-row-left" style={{ padding: "0px 0px 0px 0px" }}>
//                             <div className="col-lg-1 col-sm-2 col-xs-1 flags-container" style={{ padding: "18px 0px 18px 0px" }}></div>
//                             <div className="col-lg-11 col-sm-10 col-xs-12 match-detail-container" style={{ padding: "15px 0px 15px 15px" }}>
//                               <div className="skeleton-text" style={{ height: "20px", width: "70%", backgroundColor: "#ddd", marginBottom: "10px" }}></div>
//                               <div className="skeleton-text" style={{ height: "15px", width: "30%", backgroundColor: "#ddd", float: "right" }}></div>
//                             </div>
//                           </div>
//                         </div>
//                       </div>
//                     ))
//                   ) : processedTournaments.length === 0 ? (
//                     <div className="no-matches-found text-center py-4">
//                       <p className="text-gray-500">No Tournaments Found</p>
//                     </div>
//                   ) : matchesError ? (
//                     <div className="error-message text-center py-4">
//                       <p className="text-red-500">Failed to load tournaments</p>
//                     </div>
//                   ) : (
//                     // Dynamic Tournament List
//                     processedTournaments.map((tournament, index) => (
//                       <TournamentRow 
//                         key={tournament.id} 
//                         tournament={tournament} 
//                         sportType={currentSportType}
//                       />
//                     ))
//                   )}
//                 </>
//               ) : (
//                 // Matches View
//                 <>
//                   {matchesLoading ? (
//                     // Dynamic Skeleton Loaders for Matches
//                     [1, 2, 3].map((_, index) => (
//                       <div key={index} className="skeleton-match-row">
//                         <div className="row" style={{ paddingTop: "15px" }}>
//                           <div className="col-md-10 col-lg-10 col-sm-9 col-xs-12 in-play-row-left" style={{ padding: "0px 0px 0px 0px" }}>
//                             <div className="col-lg-1 col-sm-2 col-xs-1 flags-container" style={{ padding: "18px 0px 18px 0px" }}></div>
//                             <div className="col-lg-11 col-sm-10 col-xs-12 match-detail-container" style={{ padding: "15px 0px 15px 15px" }}>
//                               <div className="skeleton-text" style={{ height: "20px", width: "80%", backgroundColor: "#ddd", marginBottom: "10px" }}></div>
//                               <div className="skeleton-text" style={{ height: "15px", width: "50%", backgroundColor: "#ddd" }}></div>
//                             </div>
//                           </div>
//                         </div>
//                       </div>
//                     ))
//                   ) : processedMatches.length === 0 ? (
//                     <div className="no-matches-found text-center py-4">
//                       <p className="text-gray-500">No Matches Found</p>
//                     </div>
//                   ) : matchesError ? (
//                     <div className="error-message text-center py-4">
//                       <p className="text-red-500">Failed to load matches</p>
//                     </div>
//                   ) : (
//                     // Dynamic Matches List
//                     processedMatches.map((item, index) => (
//                       <InPlayMatchRow
//                         key={item.eventId || item.matchId || index}
//                         item={item}
//                         index={index}
//                         sportType={currentSportType}
//                         activeTab={activeTab}
//                       />
//                     ))
//                   )}
//                 </>
//               )}

//               {/* Bottom Spacing */}
//               <div className="row" style={{ paddingBottom: '30px', margin: 'auto auto' }}></div>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default UpCommingSportTabs;

// // Dynamic Data Calculation Functions
// const calculateDynamicData = (item, activeTab) => {
//   const getMatchBetsCount = (item) => {
//     if (!item) return 0;
    
//     if (item.matchOdds && item.matchOdds.runners) {
//       return item.matchOdds.runners.length || 0;
//     }
//     if (item.runners && Array.isArray(item.runners)) {
//       return item.runners.length;
//     }
//     if (item.markets && item.markets.length > 0) {
//       return item.markets.reduce((total, market) => total + (market.runners?.length || 0), 0);
//     }
//     if (item.odds && item.odds.runners) {
//       return item.odds.runners.length || 0;
//     }
    
//     return 0;
//   };

//   const getSessionBetsCount = (item) => {
//     if (!item) return 0;
    
//     if (item.sessionMarkets && Array.isArray(item.sessionMarkets)) {
//       return item.sessionMarkets.length;
//     }
//     if (item.session && Array.isArray(item.session)) {
//       return item.session.length;
//     }
//     if (item.markets) {
//       const sessionMarkets = Object.keys(item.markets).filter(key => 
//         key.toLowerCase().includes('session') || key.toLowerCase().includes('fancy')
//       );
//       return sessionMarkets.length;
//     }
    
//     return 0;
//   };

//   const getIsInPlay = (item) => {
//     if (!item) return false;
    
//     if (typeof item.isPlayFlag !== 'undefined') return item.isPlayFlag;
//     if (item.matchOdds && typeof item.matchOdds.isPlay !== 'undefined') return item.matchOdds.isPlay;
//     if (item.inPlay !== undefined) return item.inPlay;
//     if (item.status === 'LIVE' || item.matchStatus === 'LIVE') return true;
//     if (item.live !== undefined) return item.live;
    
//     return false;
//   };

//   return {
//     matchBets: getMatchBetsCount(item),
//     sessionBets: getSessionBetsCount(item),
//     isInPlay: getIsInPlay(item)
//   };
// };

// // Dynamic Sport Type ID Helper
// const getSportTypeId = (activeTab) => {
//   const sportTypeMap = {
//     0: "4",  // Cricket
//     1: "1",  // Soccer
//     2: "2",  // Tennis
//   };
  
//   return sportTypeMap[activeTab] || "4";
// };

// // Dynamic Match Data Fetching - Existing exports use karo
// const fetchMatchData = async (tab, cookies) => {
//   try {
//     switch (tab) {
//       case 0:
//         return await getCricketMatchesList(cookies);
//       case 1:
//         return await getSoccerMatchesList(cookies);
//       case 2:
//         return await getTennisMatchesList(cookies);
//       default:
//         return await getCricketMatchesList(cookies);
//     }
//   } catch (error) {
//     console.error(`Error fetching matches for tab ${tab}:`, error);
//     return [];
//   }
// };