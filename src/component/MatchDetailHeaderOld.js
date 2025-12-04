import moment from "moment";
import React, { useEffect, useMemo, useState, useCallback } from "react";
import { useCookies } from "react-cookie";
import { useSearchParams } from "react-router-dom";
import useWhiteListData from "../hook/useWhiteListData";
import io from "socketio2";

// WebSocket hook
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

// ScoreCard Component with fully dynamic data
const ScoreCard = React.memo(({ eventId }) => {
  const { scoreData, isConnected } = useWebSocket(eventId);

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
   console.log({displayData});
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
      crr: displayData.spnrunrate1 || "-",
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
    // If we have a direct message from API, use it
    if (displayData.spnmessage) {
      return displayData.spnmessage;
    }
    
    // Calculate run difference if both scores available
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
    
    // Use last ball to determine commentary
    const lastBall = balls[balls.length - 1];
    if (lastBall) {
      switch(lastBall) {
        case '4': return 'FOUR RUNS';
        case '6': return 'SIX RUNS';
        case 'W': return 'WICKET';
        case '0': return 'NO RUN';
        case '1': return 'SINGLE RUN';
        case '2': return 'TWO RUNS';
        case '3': return 'THREE RUNS';
        default: return 'BALL BOWLED';
      }
    }
    
    return displayData.spnmessage || "-";
  };

  // Get current batsmen data
  const getBatsmenData = () => {
    const battingTeam = teams.find(team => team.active);
    if (!battingTeam) return null;
    
    return {
      striker: {
        name: battingTeam.batsman1,
        runs: battingTeam.batsman1runs
      },
      nonStriker: {
        name: battingTeam.batsman2, 
        runs: battingTeam.batsman2runs
      }
    };
  };

  // Don't render anything if no score data
  if (!hasScoreData) {
    return null;
  }

  const batsmenData = getBatsmenData();
// console.log({batsmenData})
  return (
    <div style={{ marginBottom: '3px' }} className="md:h-[130px] md:overflow-y-auto">
      <div className="sc_cw-container-main ">
        <div className="sc_cw-row-ctm">
          {/* Batsman SVG - Hidden on Mobile */}
          <div className="sc_cw-batsman_svg  none md:block  " style={{ display: 'block' }}>
            <img 
              src="https://speedcdn.io/assets/score_card/batsman-bold-outline.svg" 
              height="100px" 
              width="auto" 
              style={{ height: '100px !important' }}
              alt="Batsman"
            />
          </div>

          {/* First Team (Batting Team) */}
          <div className="sc_cw-team " style={{ textAlign: 'right', marginRight: '10px', lineHeight: '2' }}>
            <div className="sc_cw-curr_inn"> 
              <div style={{ lineHeight: '1.2', fontWeight: '600' }}>{teams[0]?.name}</div>
              <span className="run" style={{ fontWeight: '600' }}>
                {teams[0]?.score}&nbsp;
              </span>
              <span className="over" style={{ fontWeight: '600' }}>{teams[0]?.overs}</span> 
              <br /> 
              <span className="over" style={{ fontWeight: '600' }}>CRR : </span>
              {teams[0]?.crr}
            </div>
          </div>

          {/* Match Status Center */}
          <div className="sc_cw-match_status"
           style={{ border: '1px solid #fff !important',
            borderRadius: '7px', padding: '5px' 
            }}
            >
            <span className="sc_cw-commantry2">
              {getCommentary()}
            </span>
            <p className="sc_cw-target" style={{ fontStyle: 'italic' }}>
              {/* Target or additional info can go here */}
            </p> 
            <span className="sc_cw-day">
              <div className="sc_cw-score-over">
                <ul>
                  {balls.map((ball, index) => (
                    <li key={index} className="sc_cw-six-balls">{ball}</li>
                  ))}
                </ul>
              </div>
            </span>

            <div className="sc_cw-requiredRunRate" style={{ fontWeight: '600' }}>
              <span style={{ fontWeight: '600' }}>{getMatchStatus()}</span> 
            </div>

            {/* Dynamic Batsmen Info */}
            <div className="sc_cw-batsman-container">
              {batsmenData ? (
                <>
                  <div> 
                    <span>*{batsmenData.striker.name}</span> 
                    <span>{batsmenData.striker.runs}</span> 
                  </div>
                  <div> 
                    <span>{batsmenData.nonStriker.name}</span> 
                    <span>{batsmenData.nonStriker.runs}</span> 
                  </div>
                </>
              ) : (
                <>
                  <div> <span>*Batsman 1</span> <span>0 (0)</span> </div>
                  <div> <span>Batsman 2</span> <span>0 (0)</span> </div>
                </>
              )}
            </div>
          </div>

          {/* Second Team (Bowling Team) */}
          <div className="sc_cw-team" style={{ textAlign: 'left', marginLeft: '10px', lineHeight: '2' }}>
            <div className="sc_cw-curr_inn"> 
              <div style={{ lineHeight: '1.2', fontWeight: '600' }}>{teams[1]?.name}</div>
              <span className="run" style={{ fontWeight: '600' }}>{teams[1]?.score}</span> 
              <span className="over" style={{ fontWeight: '600' }}>{teams[1]?.overs}</span> 
              <br />
              <span style={{ fontWeight: '600' }}>CRR: </span>
              {teams[1]?.crr}
            </div>
          </div>

          {/* Bowler SVG */}
          <div className="sc_cw-bowler_svg">     
            <img 
              src="https://speedcdn.io/assets/score_card/baller-bold-outline.svg" 
              height="auto" 
              width="auto" 
              style={{ height: '90px !important' }}
              alt="Bowler"
            />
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
}) => {
  const { baseUrl, whiteListData, isLoading, error } = useWhiteListData();

  return (
    <div className="">
      {/* Match Header Info */}
      {(activeTab == "tab1" || activeTab == "tab3") && (
      <>
        {/* // <div className="detail-page-container game-header bg-secondaryBackground text-white p-3 rounded-t-lg">
        //   <div className="flex justify-between items-center">
        //     <h3 className="font-semibold text-lg">{eventName}</h3>
        //     <div className="font-semibold text-sm">
        //       {moment(eventDateOrEventTime).format("DD/MM/YYYY HH:mm")}
        //     </div>
        //   </div>
        // </div> */}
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
          <ScoreCard eventId={eventId} />
        </div>
      ) : null}
    </div>
  );
};

export default MatchDetailHeader;

// import moment from "moment";
// import React, { useEffect, useMemo, useState, useCallback } from "react";
// import { useCookies } from "react-cookie";
// import { useSearchParams } from "react-router-dom";
// import useWhiteListData from "../hook/useWhiteListData";
// import io from "socketio2";

// // Preload cricket data structure

// const useWebSocket = (eventId) => {
//   const [scoreData, setScoreData] = useState(null);
//   const [isConnected, setIsConnected] = useState(false);

//   useEffect(() => {
//     if (!eventId) return;

//     const socket = io("https://sportsscore24.com", {
//       transports: ["websocket", "polling"],
//       reconnection: true,
//       reconnectionAttempts: 5,
//       reconnectionDelay: 500,
//       reconnectionDelayMax: 5000,
//     });

//     socket.on("connect", () => {
//       console.log("Connected to socket server");
//       setIsConnected(true);
//       socket.emit("subscribe", { type: 1, rooms: [Number(eventId)] });
//     });

//     socket.on("update", (data) => {
//       console.log("Received update:", data);
//       if (data && data.type === 1) {
//         setScoreData((prev) => ({
//           ...prev,
//           ...data.data,
//         }));
//       }
//     });

//     socket.on("disconnect", () => {
//       console.log("Disconnected from server");
//       setIsConnected(false);
//     });

//     socket.on("connect_error", (error) => {
//       console.error("WebSocket connection error:", error);
//     });

//     return () => {
//       socket.disconnect();
//     };
//   }, [eventId]);

//   return { scoreData, isConnected };
// };

// const ScoreCard = React.memo(({ eventId }) => {
//   const { scoreData, isConnected } = useWebSocket(eventId);
//   const [searchParams] = useSearchParams();
//   const theme = searchParams.get("theme");

//   // Check if score data is available and valid
//   const hasScoreData = useMemo(() => {
//     return (
//       scoreData &&
//       (scoreData.spnnation1 ||
//         scoreData.spnnation2 ||
//         scoreData.score1 ||
//         scoreData.score2 ||
//         scoreData.spnmessage ||
//         scoreData.balls?.length > 0)
//     );
//   }, [scoreData]);

//   // Use actual data or fallback to empty object
//   const displayData = useMemo(() => scoreData || {}, [scoreData]);

//   // Memoize teams data to prevent unnecessary re-renders
//   const teams = useMemo(() => {
//     if (!hasScoreData) return [];

//     const team1 = {
//       name: displayData.spnnation1 || "",
//       score: displayData.score1 || "",
//       crr: displayData.spnrunrate1,
//       rrr: displayData.spnreqrate1,
//       active: displayData.activenation1 === "1",
//     };

//     const team2 = {
//       name: displayData.spnnation2 || "",
//       score: displayData.score2 || "",
//       crr: displayData.spnrunrate2,
//       rrr: displayData.spnreqrate2,
//       spnballrunningstatus: displayData.spnballrunningstatus,
//       spnmessage: displayData.spnmessage,
//       active: displayData.activenation2 === "1",
//     };

//     return team1.active ? [team1, team2] : [team2, team1];
//   }, [displayData, hasScoreData]);

//   // Memoize balls array
//   const balls = useMemo(() => displayData.balls || [], [displayData.balls]);

//   // Memoize ball rendering to prevent re-renders
//   const renderBalls = useMemo(() => {
//     return balls.map((ball, index) => (
//       <span
//         key={`${ball}-${index}`}
//         className={`ball-runs ${
//           ball === "4"
//             ? "four"
//             : ball === "6"
//             ? "six"
//             : ball === "W" || ball === "ww"
//             ? "wicket"
//             : ""
//         }`}
//       >
//         {ball}
//       </span>
//     ));
//   }, [balls]);

//   // Don't render anything if no score data
//   if (!hasScoreData) {
//     return null;
//   }

//   return (
//     <div className="scorecard">
//       <div className="row">
//         <div className="col-12 col-md-6">
//           {/* Team 1 */}
//           {teams[0] && (
//             <p className="team-1 row">
//               <span className="team-name col-3">{teams[0].name}</span>
//               <span className="score col-4 text-end">{teams[0].score}</span>
//               <span className="team-name col-5">
//                 {teams[0].crr && <span>CRR {teams[0].crr} </span>}
//                 {teams[0].rrr && <span>RR {teams[0].rrr}</span>}
//               </span>
//             </p>
//           )}

//           {/* Team 2 */}
//           {teams[1] && (
//             <p className="team-1 row mt-2">
//               <span className="team-name col-3">{teams[1].name}</span>
//               <span className="score col-4 text-end">{teams[1].score}</span>
//               <span className="team-name col-5">
//                 {teams[1].crr && <span>CRR {teams[1].crr} </span>}
//                 {teams[1].rrr && <span>RR {teams[1].rrr}</span>}
//               </span>
//             </p>
//           )}
//         </div>

//         <div className="col-12 col-md-6">
//           <div className="row">
//             <div className="col-12">
//               {/* Match status message */}
//               {displayData.spnmessage && (
//                 <div className="text-xl-end">
//                   <span>{displayData.spnmessage}</span>
//                 </div>
//               )}

//               {/* Connection status indicator */}
//               {/* {!isConnected && (
//                 <div className="text-xl-end text-yellow-500 text-sm">
//                   Connecting...
//                 </div>
//               )} */}

//               {/* Ball by ball commentary */}
//               <div className="row">
//                 <div className="col-12">
//                   {balls.length > 0 && (
//                     <p className="text-xl-end ball-by-ball mt-2">
//                       {renderBalls}
//                     </p>
//                   )}
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// });

// // Add display name for better debugging
// ScoreCard.displayName = "ScoreCard";

// const MatchDetailHeader = ({
//   item,
//   eventName,
//   eventDateOrEventTime,
//   eventId,
//   sportId,
//   isPlayFlag,
//   gameName,
//   activeTab,
// }) => {
//   const { baseUrl, whiteListData, isLoading, error } = useWhiteListData();

//   return (
//     <div className="">
//       {activeTab == "tab1" || activeTab == "tab3" ? (
//         <div className="detail-page-container game-header">
//           <h3 className="font-semibold text-start">{eventName}</h3>
//           <div className="font-semibold text-end">
//             {moment(eventDateOrEventTime).format("DD/MM/YYYY HH:mm:ss")}
//           </div>
//         </div>
//       ) : null}

//       {/* ScoreCard Section */}
//       {eventId &&
//       (isPlayFlag == "true" || isPlayFlag == true) &&
//       !isLoading &&
//       whiteListData?.whiteListData?.isDomainWhiteListedForSportScore ? (
//         <div
//           className={`${
//             activeTab == "tab1" || activeTab == "tab3" ? "block" : "hidden"
//           }`}
//         >
//           <ScoreCard eventId={eventId} />
//         </div>
//       ) : null}
//     </div>
//   );
// };

// export default MatchDetailHeader;



// // import moment from "moment";
// // import React, { useEffect, useMemo, useState } from "react";
// // import { useCookies } from "react-cookie";
// // import useWhiteListData from "../hook/useWhiteListData";

// // const MatchDetailHeader = ({
// //   item,
// //   eventName,
// //   eventDateOrEventTime,
// //   eventId,
// //   sportId,
// //   isPlayFlag,
// //   gameName,
// //   activeTab,
// // }) => {
// //   const [cookies, setCookie] = useCookies(["user"]);

// //   // website settings
// //   const { baseUrl, whiteListData, isLoading, error } = useWhiteListData();

// //   const [src, setSrc] = useState("");

// //   // Handler for load errors
// //   const handleLoadError = () => {
// //     setSrc(`https://score.proexch.in/#/score3/${eventId}`);
// //   };

// //   const computedSrc = useMemo(() => {
// //     if (src) return src;

// //     if (whiteListData?.whiteListData?.isDomainWhiteListedForSportScore) {
// //       return `https://e765432.diamondcricketid.com/sr.php?eventid=${eventId}&sportid=${sportId}`;
// //     }

// //     return `https://www.7777exch.com/ScoreCardNew1.aspx?EventID=${eventId}`;
// //   }, [src, whiteListData, eventId, sportId]);

// //   return (
// //     <div className="">
// //       {activeTab == "tab1" || activeTab == "tab3" ? (
// //         <div className="mb-0.5 text-sm md:text-lg flex justify-between bg-gradient-to-r select-none from-primaryBackground from-10% to-primaryBackground90 w-full py-2 px-2 text-white">
// //           <h3 className="font-semibold text-start">{eventName}</h3>
// //           <div className="font-semibold text-end">
// //             {" "}
// //             {moment(eventDateOrEventTime).format("lll")}
// //           </div>
// //         </div>
// //       ) : null}
// //       {eventId && (isPlayFlag == "true" || isPlayFlag == true) ? (
// //         <div
// //           className={`${
// //             activeTab == "tab1" || activeTab == "tab3" ? "block" : "hidden"
// //           } bg-gray-100 text-black flex justify-between h-auto overflow-hidden relative box-border ${
// //             (sportId == 4 || sportId == 1 || sportId == 2) &&
// //             whiteListData?.whiteListData?.isDomainWhiteListedForSportScore
// //               ? sportId == 4
// //                 ? "pb-[39.55%] md:pb-[19.50%]"
// //                 : "pb-[56.55%] md:pb-[31.50%]"
// //               : sportId == 4
// //               ? "pb-[26.55%] md:pb-[11.50%]"
// //               : "pb-[56.55%] md:pb-[31.50%]"
// //           }`}
// //         >
// //           {whiteListData?.whiteListData?.isDomainWhiteListedForSportScore ? (
// //             <iframe
// //               src={computedSrc}
// //               className="absolute left-0 top-0 w-full h-full overflow-x-hidden"
// //               scrolling="no"
// //               frameBorder="0"
// //               loading="eager"
// //               allow="autoplay; encrypted-media"
// //               onError={handleLoadError}
// //             />
// //           ) : (
// //             <div className="absolute left-0 top-0 w-full h-full bg-black flex items-center justify-center">
// //               <span className="text-white text-lg font-semibold">
// //                 {"Scoreboard not available ( Payment Due )"}
// //               </span>
// //             </div>
// //           )}
// //         </div>
// //       ) : null}
// //     </div>
// //   );
// // };

// // export default MatchDetailHeader;

// // {
// //   // WILL BE USED ONLY IF API SCORE DATA STARTS COMING BACK ---->
// // }
// // // {gameName == "cricket" && scoreData && (
// // //   <div className="w-full relative">
// // //     <div className="relative w-full h-24 md:h-24 p-1">
// // //       <img
// // //         src={scoreboard}
// // //         alt="scoreboard"
// // //         className="w-full h-full object-cover object-bottom"
// // //       />
// // //       <div className="absolute top-0 left-0 w-full h-full bg-custom-gradient"></div>
// // //     </div>
// // //     <div className="container absolute top-4 md:top-4 left-0 grid grid-cols-3 text-center text-white m-auto justify-items-center">
// // //       <div className="font-bold text-sm w-24 md:w-28">
// // //         <div>{scoreData?.data?.data?.teams[0]?.team_name}</div>
// // //         <div>{scoreData?.data?.data?.teams[0]?.score}</div>
// // //         {/* <div className="text-normal">
// // //           {" "}
// // //           CRR :{" "}
// // //           {scoreData?.data?.data?.teams[0]?.team_name ==
// // //             scoreData?.data?.data?.current_inning &&
// // //             scoreData?.data?.data?.currentRunRate}{" "}
// // //           | RRR:{" "}
// // //           {scoreData?.data?.data?.teams[0]?.team_name ==
// // //             scoreData?.data?.data?.current_inning &&
// // //             scoreData?.data?.data?.requireRunRate}
// // //         </div> */}
// // //       </div>
// // //       <div className="font-bold text-lg m-auto w-36 md:w-full text-center">
// // //         <div className="animate-zoom-in-out text-[20px] text-sm uppercase mb-2 font-serif w-max mt-[-10px]">
// // //           {scoreData?.data?.data?.last24ballsNew[0]?.comment}
// // //         </div>
// // //         <p className="text-[10px] md:text-sm uppercase">
// // //           {scoreData?.data?.data?.msg}
// // //         </p>
// // //         <p className="tracking-[8px]">
// // //           {scoreData?.data?.data?.last24ballsNew?.map((doc, index) =>
// // //             doc?.out_text != "" ? (
// // //               <span
// // //                 key={index}
// // //                 className={`${
// // //                   doc?.out_text?.includes("w") ? "bg-red-600" : ""
// // //                 } ${
// // //                   doc?.out_text?.includes("4") ||
// // //                   doc?.out_text?.includes("6")
// // //                     ? "bg-green-600"
// // //                     : ""
// // //                 } rounded-full bg-[#0D7A8E] pl-[7px] md:mr-2`}
// // //               >
// // //                 {doc?.out_text?.includes("w") ? "w" : doc?.out_text}
// // //               </span>
// // //             ) : null
// // //           )}
// // //         </p>
// // //       </div>
// // //       <div className="font-bold text-sm w-24 md:w-28">
// // //         <div>{scoreData?.data?.data?.teams[1]?.team_name}</div>
// // //         <div>{scoreData?.data?.data?.teams[1]?.score}</div>
// // //         {/* <div className="text-normal">
// // //           CRR :{" "}
// // //           {scoreData?.data?.data?.teams[1]?.team_name ==
// // //             scoreData?.data?.data?.current_inning &&
// // //             scoreData?.data?.data?.currentRunRate}{" "}
// // //           | RRR:{" "}
// // //           {scoreData?.data?.data?.teams[1]?.team_name ==
// // //             scoreData?.data?.data?.current_inning &&
// // //             scoreData?.data?.data?.requireRunRate}
// // //         </div> */}
// // //       </div>
// // //     </div>
// // //   </div>
// // // )}

// // // {gameName == "tennis" && scoreData && (
// // //   <div className="w-full relative">
// // //     <div className="relative w-full p-1 h-96">
// // //       <iframe className="w-full h-full" src={scoreData}></iframe>
// // //     </div>
// // //   </div>
// // // )}
