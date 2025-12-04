import moment from "moment";
import React, { useEffect, useMemo, useState, useCallback } from "react";
import { useCookies } from "react-cookie";
import { useSearchParams } from "react-router-dom";
import useWhiteListData from "../hook/useWhiteListData";
import io from "socketio2";

// WebSocket hook (same as before)
const useWebSocket = (eventId) => {
  const [scoreData, setScoreData] = useState(null);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    if (!eventId) return;

    const socket = io("https://sportsscore24.com", {
      transports: ["websocket", "polling"],
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 500,
      reconnectionDelayMax: 5000,
    });

    socket.on("connect", () => {
      console.log("Connected to socket server");
      setIsConnected(true);
      socket.emit("subscribe", { type: 1, rooms: [Number(eventId)] });
    });

    socket.on("update", (data) => {
      console.log("Received update:", data);
      if (data && data.type === 1) {
        setScoreData((prev) => ({
          ...prev,
          ...data.data,
        }));
      }
    });

    socket.on("disconnect", () => {
      console.log("Disconnected from server");
      setIsConnected(false);
    });

    socket.on("connect_error", (error) => {
      console.error("WebSocket connection error:", error);
    });

    return () => {
      socket.disconnect();
    };
  }, [eventId]);

  return { scoreData, isConnected };
};

// Updated ScoreCard Component with new design
const ScoreCard = React.memo(({ eventId, beventId,sportId }) => {
  // console.log({sportId},{beventId})
    if (sportId != 4) {
    return (
      <iframe
        src={`https://e765432.diamondcricketid.com/anmbetfair.php?eventid=${eventId}&sportid=${sportId}`}
        width={"100%"}
        height={"262px"}
      />
    )}
  // if(sportId!=4){
  //   return (
  //     <iframe
  //       src={`https://e765432.diamondcricketid.com/anmbetfair.php?eventid=${eventId}&sportid=${sportId}`}
  //       width={"100%"}
  //       height={"262px"}
  //     />
  //     // <iframe width="100%" src={`https://e765432.diamondcricketid.com/anmbetfair.php?eventid=${eventId}&sportid=${sportId}`}></iframe>
  //   )
  // }
const { scoreData, isConnected } = useWebSocket(beventId);
// console.log({scoreData})
  // Check if score data is available and valid
  const hasScoreData = useMemo(() => {
    return (
      scoreData &&
      (scoreData.spnnation1 ||
        scoreData.spnnation2 ||
        scoreData.score1 ||
        scoreData.score2 ||
        scoreData.spnmessage ||
        scoreData.balls?.length > 0)
    );
  }, [scoreData]);
  
  // Use actual data or fallback to empty object
  const displayData = useMemo(() => scoreData || {}, [scoreData]);
  
  // Memoize teams data with dynamic overs extraction
  const teams = useMemo(() => {
    if (!hasScoreData) return [];

    // Extract overs from score if available
    const extractOvers = (score) => {
      if (!score) return "(0.0)";
      const oversMatch = score.match(/\(([^)]+)\)/);
      return oversMatch ? `(${oversMatch[1]})` : "(0.0)";
    };
    // Extract runs/wickets from score
    const extractScore = (score) => {
      if (!score) return "0/0";
      return score.replace(/\([^)]*\)/g, '').trim();
    };
    const team1 = {
      name: displayData.spnnation1 || "-",
      score: extractScore(displayData.score1),
      overs: displayData.overs1 || extractOvers(displayData.score1),
      crr: displayData.spnrunrate1 || displayData.spnrunrate2,
      active: displayData.activenation1 === "-",
      batsman1: displayData.batsman1 || "-",
      batsman1runs: displayData.batsman1runs || "-",
      batsman2: displayData.batsman2 || "-", 
      batsman2runs: displayData.batsman2runs || "-",
    };

    const team2 = {
      name: displayData.spnnation2 || "-",
      score: extractScore(displayData.score2),
      overs: displayData.overs2 || extractOvers(displayData.score2),
      crr: displayData.spnrunrate2 || "-",
      active: displayData.activenation2 === "-",
      batsman1: displayData.batsman3 || "-",
      batsman1runs: displayData.batsman3runs || "-",
      batsman2: displayData.batsman4 || "-",
      batsman2runs: displayData.batsman4runs || "-",
    };

    // Return teams based on which one is batting (active)
    return team1.active ? [team1, team2] : [team2, team1];
  }, [displayData, hasScoreData]);

  // Memoize balls array - take last 6 balls or available balls
  const balls = useMemo(() => {
    const allBalls = displayData.balls || [];
    return allBalls.slice(-6); // Show last 6 balls
  }, [displayData.balls]);

  // Get dynamic match status message
  const getMatchStatus = () => {
    if (displayData.spnmessage) {
      return displayData.spnmessage;
    }
    
    if (teams[0] && teams[1] && teams[0].active) {
      const battingTeam = teams[0];
      const bowlingTeam = teams[1];
      
      const battingRuns = parseInt(battingTeam.score.split('/')[0]) || 0;
      const bowlingRuns = parseInt(bowlingTeam.score.split('/')[0]) || 0;
      
      if (battingRuns > bowlingRuns) {
        const lead = battingRuns - bowlingRuns;
        return `${battingTeam.name} lead by ${lead} runs`;
      } else if (bowlingRuns > battingRuns) {
        const trail = bowlingRuns - battingRuns;
        return `${battingTeam.name} trail by ${trail} runs`;
      } else {
        return "Scores are level";
      }
    }
    
    return "Match in progress";
  };

  // Get dynamic commentary message
  const getCommentary = () => {
    if (displayData.spnballrunningstatus === "1") {
      return "LIVE";
    }
    
    const lastBall = balls[balls.length - 1];
    if (lastBall) {
       switch(lastBall) {
        case '4': return '4';
        case '6': return '6';
        case 'W': return 'WICKET';
        case '0': return '0';
        case '1': return '1';
        case '2': return '2';
        case '3': return '3';
        default: return 'BALL CHALU';
      }
      // switch(lastBall) {
      //   case '4': return 'FOUR RUNS';
      //   case '6': return 'SIX RUNS';
      //   case 'W': return 'WICKET';
      //   case '0': return 'NO RUN';
      //   case '1': return 'SINGLE RUN';
      //   case '2': return 'TWO RUNS';
      //   case '3': return 'THREE RUNS';
      //   default: return 'BALL BOWLED';
      // }
    }
    
    return displayData.spnmessage || "-";
  };

  // Don't render anything if no score data
  if (!hasScoreData) {
    return null;
  }

  return (
    <div className="scoreboard-wrapper  bg-[var(--primary)]">
      <div className="row m-0 scoreboard-header">
        {/* Main Score Content */}
        <div className="col-9 col-sm-7 col-md-8 text-center scoreboard_content scroll5">
          <div className="w-100">
            {/* Team 1 Score */}
            <div id="scorename" className="spfont list_item">
              {teams[0]?.name} - {teams[0]?.score}{teams[0]?.overs}
            </div>
            
            {/* Team 2 Score */}
            <div id="scorecsecing" className="spfont list_item">
              {teams[1]?.name} - {teams[1]?.score}{teams[1]?.overs}
            </div>
            
            {/* CRR */}
            <div className="score-meta spfont list_item">
              <span className="crrcls">CRR :- {teams[0]?.crr}</span>
            </div>
            
            {/* Last 6 Balls */}
            <div className="scoreBall_list spfont list_item">
              <span className="LastBall">Last 6 Ball</span>
              <ul>
                {balls.map((ball, index) => (
                  <li key={index}>
                    <span>{ball}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Toggle Button */}
            <div className="toggle-section list_item pb-mb-2">
              <button className="toggle-btn button-down"></button>
            </div>
          </div>
        </div>

        {/* Match Status Box */}
        <div className="col-3 col-sm-3 col-md-3 bet_status_box text-center">
          <div className="status_box">
            <span id="statusball" className="match-status-text mt-0">
              {getCommentary()}
            </span>
          </div>
        </div>

        {/* Refresh Button */}
        <div className="col-none col-sm-2 col-md-1 refresh_status_box px-0 text-center">
          <div className="refresh_box">
            <button className="refresh_btn">
              <svg aria-hidden="true" focusable="false" data-prefix="fas" data-icon="rotate" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" className="svg-inline--fa fa-rotate refresh_img">
                <path fill="currentColor" d="M142.9 142.9c-17.5 17.5-30.1 38-37.8 59.8c-5.9 16.7-24.2 25.4-40.8 19.5s-25.4-24.2-19.5-40.8C55.6 150.7 73.2 122 97.6 97.6c87.2-87.2 228.3-87.5 315.8-1L455 55c6.9-6.9 17.2-8.9 26.2-5.2s14.8 12.5 14.8 22.2l0 128c0 13.3-10.7 24-24 24l-8.4 0c0 0 0 0 0 0L344 224c-9.7 0-18.5-5.8-22.2-14.8s-1.7-19.3 5.2-26.2l41.1-41.1c-62.6-61.5-163.1-61.2-225.3 1zM16 312c0-13.3 10.7-24 24-24l7.6 0 .7 0L168 288c9.7 0 18.5 5.8 22.2 14.8s1.7 19.3-5.2 26.2l-41.1 41.1c62.6 61.5 163.1 61.2 225.3-1c17.5-17.5 30.1-38 37.8-59.8c5.9-16.7 24.2-25.4 40.8-19.5s25.4 24.2 19.5 40.8c-10.8 30.6-28.4 59.3-52.9 83.8c-87.2 87.2-228.3 87.5-315.8 1L57 457c-6.9 6.9-17.2 8.9-26.2 5.2S16 449.7 16 440l0-119.6 0-.7 0-7.6z"></path>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
});

ScoreCard.displayName = "ScoreCard";

const MatchDetailHeader = ({
  item,
  eventName,
  eventDateOrEventTime,
  eventId,
  sportId,
  isPlayFlag,
  gameName,
  activeTab,
  beventId,
}) => {
  const { baseUrl, whiteListData, isLoading, error } = useWhiteListData();

  return (
    <div className="">
      {/* Match Header Info */}
      {(activeTab == "tab1" || activeTab == "tab3") && (
        <>
        {/* <div className="detail-page-container game-header bg-secondaryBackground text-white p-3 rounded-t-lg">
          <div className="flex justify-between items-center">
            <h3 className="font-semibold text-lg">{eventName}</h3>
            <div className="font-semibold text-sm">
              {moment(eventDateOrEventTime).format("DD/MM/YYYY HH:mm")}
            </div>
          </div>
        </div> */}
        </>
      )}

      {/* ScoreCard Section */}
      {eventId &&
      (isPlayFlag == "true" || isPlayFlag == true) &&
      !isLoading &&
      whiteListData?.whiteListData?.isDomainWhiteListedForSportScore ? (
        <div
          className={`${
            activeTab == "tab1" || activeTab == "tab3" ? "block" : "hidden"
          }`}
        >
          <ScoreCard eventId={eventId} beventId={beventId} sportId={sportId} />
        </div>
      ) : null}
    </div>
  );
};

export default MatchDetailHeader;