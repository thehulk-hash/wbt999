import React, { useState, useEffect, useMemo, useRef } from "react";
import { Link } from "react-router-dom";
import { useCookies } from "react-cookie";
import { decodedTokenData, signout } from "../helpers/auth";
import { useNavigate } from "react-router-dom";
import moment from "moment";
import { getSocket } from "../utils/socketClient";
import { decodeBinary } from "../utils/binaryEncodeDecode";

const OtherMatches = ({ sportType = "cricket", currentEventId = null }) => {
  const [cookies, , removeCookie] = useCookies(["user"]);
  const navigate = useNavigate();
  const [matchesData, setMatchesData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const socketRef = useRef(null);

  const { userId } = cookies.token ? decodedTokenData(cookies) || {} : {};
  const { token } = cookies.token ? { token: cookies.token } : {};

  // Get sport ID based on sport type
  const getSportId = (type) => {
    switch(type) {
      case "cricket": return 4;
      case "soccer": return 1;
      case "tennis": return 2;
      default: return 4;
    }
  };

  const sportId = getSportId(sportType);

  // Socket connection for real-time data
  useEffect(() => {
    if (!token || !sportId || !userId) return;
    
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
    if (socket) socket.off("matchListData");
    if (socket) socket.off("connect");

    // Add listeners
    if (socket) socket.on("matchListData", handleGameData);
    if (socket) socket.on("connect", handleConnect);
    window.addEventListener("online", handleOnline);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    if (socket.connected) joinRoom();

    // Cleanup
    return () => {
      socketRef.current = false; 
      if (socket) {
        socket.emit("leaveMatchList", sportId);
        socket.off("matchListData", handleGameData);
        socket.off("connect", handleConnect);
      }
      
      window.removeEventListener("online", handleOnline);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [userId, token, sportId]);

  // Handle token expiry
  useEffect(() => {
    if (matchesData?.error === "Token has expired" || matchesData?.error === "Invalid token") {
      signout(userId, removeCookie, () => {
        navigate("/sign-in");
      });
    }
  }, [matchesData, userId, removeCookie, navigate]);

  // Filter out current match and get only playable matches
  const filteredMatches = useMemo(() => {
    if (!matchesData || !Array.isArray(matchesData)) return [];
    
    return matchesData
      .filter(match => 
        match?.eventId !== currentEventId && // Exclude current match
        match?.isPlayFlag === true // Only playable matches
      )
      .slice(0, 10); // Limit to 10 matches
  }, [matchesData, currentEventId]);

  if (isLoading) {
    return (
      <div className="match-index-row match-index-row-other-match header-top-spacing">
        {[1, 2, 3].map((_, index) => (
          <div key={index} className="row" style={{ paddingTop: "15px" }}>
            <div className="col-xs-12 top-time-dtl in-play-right-box-color d-md-none skeleton"></div>
            <div className="col-md-10 col-lg-10 col-sm-9 col-xs-12 in-play-row-left p-0">
              <div className="match-detail-container" style={{ padding: "15px" }}>
                <div className="skeleton-text"></div>
                <div className="skeleton-text-short"></div>
              </div>
            </div>
            <div className="col-md-2 col-lg-2 d-none d-md-block in-play-row-right in-play-right-box-color align-content-center skeleton"></div>
          </div>
        ))}
      </div>
    );
  }

  if (!filteredMatches || filteredMatches.length === 0) {
    return (
      <div className="match-index-row match-index-row-other-match header-top-spacing">
        <div className="text-center py-4">
          <p className="text-gray-500">No other matches available</p>
        </div>
      </div>
    );
  }

  return (
    <div className="match-index-row match-index-row-other-match header-top-spacing">
      {filteredMatches.map((match, index) => (
        <OtherMatchRow 
          key={match.eventId || index} 
          match={match} 
          sportType={sportType}
          sportId={sportId}
        />
      ))}
    </div>
  );
};

// Other Match Row Component with new design
const OtherMatchRow = ({ match, sportType, sportId }) => {
  const getSportRoute = (type) => {
    switch(type) {
      case "cricket": return "cricket";
      case "soccer": return "soccer";
      case "tennis": return "tennis";
      default: return "cricket";
    }
  };

  const getSportTypeId = (type) => {
    switch(type) {
      case "cricket": return "4";
      case "soccer": return "1";
      case "tennis": return "2";
      default: return "4";
    }
  };

  const formatEventName = (eventName) => {
    if (!eventName) return "Match";
    
    // Remove date/time parts if they exist
    const cleanName = eventName
      .replace(/\s+\w+\s+\d{1,2}\s+\d{4}\s+\d{1,2}:\d{2}\s*[AP]M\s*\(IST\)/gi, '')
      .replace(/\s+\d{1,2}\s+\w+\s+\d{4}\s+\d{1,2}:\d{2}\s*[AP]M\s*\(IST\)/gi, '')
      .trim();
    
    return cleanName || "Match";
  };

  // Extract team names and tournament name
  const getMatchDetails = (eventName, seriesName) => {
    if (!eventName) return { teams: "Match", tournament: "" };
    
    const formattedName = formatEventName(eventName);
    
    // Simple parsing - you might need to adjust this based on your data structure
    const parts = formattedName.split(' v ');
    const teams = parts.length === 2 ? formattedName : formattedName;
    
    return {
      teams: teams,
      tournament: seriesName || "Nepal Premier League"
    };
  };

  const matchDetails = getMatchDetails(match?.eventName, match?.seriesName);

  return (
    <Link 
      to={`/gamedetails/${getSportRoute(sportType)}/${match.eventId}/${getSportTypeId(sportType)}/?isPlayFlag=${encodeURIComponent(
        match?.isPlayFlag || match?.matchOdds?.isPlay
      )}&eventName=${encodeURIComponent(
        match?.eventName
      )}&seriesName=${encodeURIComponent(
        match?.seriesName
      )}&marketId=${encodeURIComponent(
        match?.marketId
      )}&eventDateOrEventTime=${encodeURIComponent(
        match?.eventDate || match?.eventTime
      )}`}
      state={{ item: match }}
      className="block no-underline"
    >
      {/* New Design Structure */}
      <div className="row" style={{ paddingTop: "15px" }}>
        {/* Mobile Date - Top */}
        <div className="col-xs-12 top-time-dtl in-play-right-box-color d-md-none">
          {moment(match?.eventDate || match?.eventTime).format("MMM DD, YYYY")}&nbsp;&nbsp;
          {moment(match?.eventDate || match?.eventTime).format("h:mm A")}
        </div>
        
        {/* Left Content - Match Details */}
        <div className="col-md-10 col-lg-10 col-sm-9 col-xs-12 in-play-row-left p-0">
          <div className="col-lg-12 match-detail-container" style={{ padding: "15px" }}>
            <div className="match-title">
              <p className="team-name-font-color">
                <span className="fw-bold w-full text-truncate">{matchDetails.teams}</span>
                <span className="d-block fs-11">({matchDetails.tournament})</span>
              </p>
              <div className="match-info">
                <p className="match-summary-text"></p>
                <p className="mb-0" style={{ color: "#fe9104" }}>
                  Match Bets - {match?.matchBetsCount || 0}
                </p>
                <p className="mb-0" style={{ color: "#fe9104" }}>
                  Session Bets - {match?.sessionBetsCount || 0}
                </p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Right Content - Date/Time (Desktop only) */}
        <div className="col-md-2 col-lg-2 d-none d-md-block in-play-row-right in-play-right-box-color align-content-center">
          <div className="match-time-dtl">
            <p className="match-time-dtl-date">
              {moment(match?.eventDate || match?.eventTime).format("MMM DD, YYYY")}
            </p>
            <p className="match-time-dtl-mounth">
              {moment(match?.eventDate || match?.eventTime).format("h:mm A")}
            </p>
            <p></p>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default OtherMatches;




// import React, { useState, useEffect, useMemo } from "react";
// import { Link } from "react-router-dom";
// import { useCookies } from "react-cookie";
// import { useQuery } from "react-query";
// import cricketBall from "../assets/Cricket_ball.svg";
// import moment from "moment";
// import {
//   getCricketMatchesList,
//   getSoccerMatchesList,
//   getTennisMatchesList,
// } from "../helpers/cricket";
// import { decodedTokenData, signout } from "../helpers/auth";
// import { useNavigate } from "react-router-dom";

// const OtherMatches = ({ sportType = "cricket", currentEventId = null }) => {
//   const [cookies] = useCookies(["user"]);
//   const navigate = useNavigate();
  
//   // Get sport ID based on sport type
//   const getSportId = (type) => {
//     switch(type) {
//       case "cricket": return 0;
//       case "soccer": return 1;
//       case "tennis": return 2;
//       default: return 0;
//     }
//   };

//   const sportId = getSportId(sportType);

//   // Fetch match data based on sport type
//   const { isLoading, isError, data: matchesData } = useQuery(
//     ["other-matches", { cookies, sportType }],
//     () => fetchOtherMatchesData(sportId, cookies),
//     {
//       refetchOnWindowFocus: false,
//       refetchInterval: 10000, // 10 seconds refresh
//       retry: 3,
//     }
//   );

//   // Filter out current match and get only playable matches
//   const filteredMatches = useMemo(() => {
//     if (!matchesData || !Array.isArray(matchesData)) return [];
    
//     return matchesData
//       .filter(match => 
//         match?.eventId !== currentEventId && // Exclude current match
//         match?.isPlayFlag === true // Only playable matches
//       )
//       .slice(0, 10); // Limit to 10 matches
//   }, [matchesData, currentEventId]);

//   // Handle token expiry
//   useEffect(() => {
//     if (matchesData?.error === "Token has expired" || matchesData?.error === "Invalid token") {
//       const { userId } = decodedTokenData(cookies) || {};
//       signout(userId, () => {
//         navigate("/sign-in");
//       });
//     }
//   }, [matchesData, cookies, navigate]);

//   if (isLoading) {
//     return (
//       <div className="match-index-row match-index-row-other-match header-top-spacing">
//         {[1, 2, 3].map((_, index) => (
//           <div key={index} className="row" style={{ margin: "auto auto " }}>
//             <div className="col-xs-12 top-time-dtl in-play-right-box-color skeleton"></div>
//             <div className="col-md-10 col-lg-10 col-sm-9 col-xs-12 in-play-row-left" style={{ padding: "0px" }}>
//               <div className="match-detail-container" style={{ padding: "15px" }}>
//                 <div className="skeleton-text"></div>
//                 <div className="skeleton-text-short"></div>
//               </div>
//             </div>
//             <div className="col-md-2 col-lg-2 col-sm-3 col-xs-3 in-play-row-right in-play-right-box-color skeleton"></div>
//           </div>
//         ))}
//       </div>
//     );
//   }

//   if (isError || !filteredMatches || filteredMatches.length === 0) {
//     return (
//       <div className="match-index-row match-index-row-other-match header-top-spacing">
//         <div className="text-center py-4">
//           <p className="text-gray-500">No other matches available</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="match-index-row  match-index-row-other-match header-top-spacing">
//       {filteredMatches.map((match, index) => (
//         <OtherMatchRow 
//           key={match.eventId || index} 
//           match={match} 
//           sportType={sportType}
//           sportId={sportId}
//         />
//       ))}
//       <div className="row" style={{ paddingBottom: "30px", margin: "auto auto" }}></div>
//     </div>
//   );
// };

// // Other Match Row Component
// const OtherMatchRow = ({ match, sportType, sportId }) => {
//   const getSportRoute = (type) => {
//     switch(type) {
//       case "cricket": return "cricket";
//       case "soccer": return "soccer";
//       case "tennis": return "tennis";
//       default: return "cricket";
//     }
//   };

//   const getSportTypeId = (type) => {
//     switch(type) {
//       case "cricket": return "4";
//       case "soccer": return "1";
//       case "tennis": return "2";
//       default: return "4";
//     }
//   };

//   const formatEventName = (eventName) => {
//     if (!eventName) return "Match";
    
//     // Remove date/time parts if they exist
//     const cleanName = eventName
//       .replace(/\s+\w+\s+\d{1,2}\s+\d{4}\s+\d{1,2}:\d{2}\s*[AP]M\s*\(IST\)/gi, '')
//       .replace(/\s+\d{1,2}\s+\w+\s+\d{4}\s+\d{1,2}:\d{2}\s*[AP]M\s*\(IST\)/gi, '')
//       .trim();
    
//     return cleanName || "Match";
//   };

//   return (
//     <Link 
//       to={`/gamedetails/${getSportRoute(sportType)}/${match.eventId}/${getSportTypeId(sportType)}/?isPlayFlag=${encodeURIComponent(
//         match?.isPlayFlag || match?.matchOdds?.isPlay
//       )}&eventName=${encodeURIComponent(
//         match?.eventName
//       )}&seriesName=${encodeURIComponent(
//         match?.seriesName
//       )}&marketId=${encodeURIComponent(
//         match?.marketId
//       )}&eventDateOrEventTime=${encodeURIComponent(
//         match?.eventDate || match?.eventTime
//       )}`}
//       state={{ item: match }}
//       className="block no-underline"
//     >
//       <div className="row" style={{ margin: "auto auto 15px" }}>
//         {/* Top Date Bar */}
//         <div className="col-xs-12 top-time-dtl in-play-right-box-color">
//           {moment(match?.eventDate || match?.eventTime).format("DD")}&nbsp;&nbsp;
//           {moment(match?.eventDate || match?.eventTime).format("MMM")}&nbsp;&nbsp;
//           {moment(match?.eventDate || match?.eventTime).format("hh:mm A")}
//         </div>
        
//         {/* Left Content */}
//         <div className="col-md-10 col-lg-10 col-sm-9 col-xs-12 in-play-row-left live-report-in-play-row-left" style={{ padding: "0px 0px 0px 0px" }}>
//           <div className="col-lg-1 col-sm-2 col-xs-1 flags-container" style={{ padding: "18px 0px 18px 0px" }}></div>
//           <div className="col-lg-11 col-sm-10 col-xs-8 match-detail-container" style={{ padding: "15px 0px 15px 15px" }}>
//             <div className="match-title">
//               <p className="team-name-font-color">
//                 {formatEventName(match?.eventName)}
//               </p>
//               <div className="match-info">
//                 <p className="match-summary-text"></p>
//               </div>
//             </div>
//           </div>
//         </div>
        
//         {/* Right Date Box */}
//         <div className="col-md-2 col-lg-2 col-sm-3 col-xs-3 in-play-row-right in-play-right-box-color" style={{ padding: "4px" }}>
//           <div className="match-time-dtl">
//             <p className="match-time-dtl-date live-report-match-time">
//               {moment(match?.eventDate || match?.eventTime).format("DD")}
//             </p>
//             <p className="match-time-dtl-mounth live-report-match-month">
//               {moment(match?.eventDate || match?.eventTime).format("MMM")}
//             </p>
//             <p className="match-time-dtl-mounth live-report-match-time">
//               {moment(match?.eventDate || match?.eventTime).format("hh:mm A")}
//             </p>
//             <p></p>
//           </div>
//         </div>
//       </div>
//     </Link>
//   );
// };

// // Fetch function for other matches
// const fetchOtherMatchesData = async (sportId, cookies) => {
//   switch (sportId) {
//     case 0:
//       return await getCricketMatchesList(cookies);
//     case 1:
//       return await getSoccerMatchesList(cookies);
//     case 2:
//       return await getTennisMatchesList(cookies);
//     default:
//       return [];
//   }
// };

// export default OtherMatches;