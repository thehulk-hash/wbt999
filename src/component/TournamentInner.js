import React, { useState, useEffect, useMemo } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { useCookies } from "react-cookie";
import { useQuery } from "react-query";
import { 
  getCricketMatchesList, 
  getSoccerMatchesList, 
  getTennisMatchesList 
} from "../helpers/cricket";
import { decodedTokenData, signout } from "../helpers/auth";
import moment from "moment";

const TournamentInner = () => {
  const { tournamentId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [cookies] = useCookies(["user"]);
  
  // State se tournament data lelo
  const { tournamentName, sportType } = location.state || {};

  // Sabhi matches fetch karo aur filter karo tournament ke hisab se
  const {
    isLoading,
    isError,
    data: allMatchesData,
    refetch
  } = useQuery(
    ["allMatches", { cookies, sportType }],
    () => fetchAllMatches(sportType, cookies),
    {
      keepPreviousData: true,
      refetchOnWindowFocus: false,
      refetchInterval: 10000,
      retry: 3,
    }
  );

  const { userId } = cookies.user ? decodedTokenData(cookies) || {} : {};

  useEffect(() => {
    if (allMatchesData?.error === "Token has expired" || allMatchesData?.error === "Invalid token") {
      signout(userId, () => {
        navigate("/sign-in");
      });
    }
  }, [allMatchesData, navigate, userId]);

  // Tournament ke matches filter karo
  const tournamentMatches = useMemo(() => {
    if (!allMatchesData) return [];
    
    let allMatches = [];
    
    // Different data structures handle karo
    if (Array.isArray(allMatchesData)) {
      allMatches = allMatchesData;
    } else if (allMatchesData.matches && Array.isArray(allMatchesData.matches)) {
      allMatches = allMatchesData.matches;
    }
    
    // Tournament ID ke hisab se filter karo
    return allMatches.filter(match => {
      const matchTournamentId = match?.seriesId || match?.tournamentId || match?.seriesName;
      return matchTournamentId === tournamentId;
    });
  }, [allMatchesData, tournamentId]);

  // Group matches by date
  const matchesByDate = useMemo(() => {
    const grouped = {};
    
    tournamentMatches.forEach(match => {
      const dateKey = moment(match.eventDate || match.eventTime || match.startTime).format('YYYY-MM-DD');
      
      if (!grouped[dateKey]) {
        grouped[dateKey] = [];
      }
      
      grouped[dateKey].push(match);
    });
    
    return grouped;
  }, [tournamentMatches]);

  if (isLoading) {
    return (
      <div className="container">
        <div id="cricketMatches" className="match-index-row header-top-spacing match-text-flag-box" style={{ paddingTop: '0 !important' }}>
          {[1, 2, 3, 4, 5].map((_, index) => (
            <div key={index} className="skeleton-match">
              <div className="row" style={{ paddingTop: "15px" }}>
                <div className="col-xs-12 top-time-dtl in-play-right-box-color skeleton-text" style={{ height: "20px", width: "30%" }}></div>
                <div className="col-md-10 col-lg-10 col-sm-9 col-xs-12 in-play-row-left" style={{ padding: "0px" }}>
                  <div className="col-lg-1 col-sm-2 col-xs-1 flags-container" style={{ padding: "18px 0px" }}></div>
                  <div className="col-lg-12 col-sm-12 col-xs-12 match-detail-container" style={{ padding: "15px" }}>
                    <div className="skeleton-text" style={{ height: "20px", width: "60%", marginBottom: "10px" }}></div>
                    <div className="skeleton-text" style={{ height: "15px", width: "20%", float: "right" }}></div>
                  </div>
                </div>
                <div className="col-md-2 col-lg-2 col-sm-3 col-xs-3 in-play-row-right in-play-right-box-color">
                  <div className="skeleton-text" style={{ height: "15px", width: "80%" }}></div>
                  <div className="skeleton-text" style={{ height: "15px", width: "80%" }}></div>
                  <div className="skeleton-text" style={{ height: "15px", width: "80%" }}></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      {/* Tournament Header */}
      {/* <div className="tournament-header" style={{ padding: "20px 0", borderBottom: "1px solid #ddd" }}>
        <h2 className="tournament-name" style={{ margin: 0, color: "#333" }}>
          {tournamentName || "Tournament Matches"}
        </h2>
        <p className="tournament-info" style={{ margin: "5px 0 0 0", color: "#666" }}>
          {Object.keys(matchesByDate).length} days • {tournamentMatches.length} matches
        </p>
      </div> */}

      {/* Matches List */}
      <div id="cricketMatches" className="match-index-row header-top-spacing match-text-flag-box" style={{ paddingTop: '0 !important' }}>
        {isError ? (
          <div className="error-message text-center py-4">
            <p className="text-red-500">Failed to load matches</p>
            <button 
              onClick={() => refetch()}
              className="retry-btn"
              style={{ 
                padding: "8px 16px", 
                backgroundColor: "#007bff", 
                color: "white", 
                border: "none", 
                borderRadius: "4px",
                cursor: "pointer"
              }}
            >
              Retry
            </button>
          </div>
        ) : tournamentMatches.length === 0 ? (
          <div className="no-matches-found text-center py-4">
            <p className="text-dark-500 text-sm">Currently No Tournament Available</p>
            {/* <p className="text-gray-400 text-sm">Tournament ID: {tournamentId}</p> */}
          </div>
        ) : (
          // Matches List - Exactly aapki design ke according
          Object.entries(matchesByDate).map(([dateKey, matches]) => (
            <div key={dateKey}>
              {matches.map((match, index) => (
                <MatchRow 
                  key={match.eventId || match.matchId || index} 
                  match={match} 
                  sportType={sportType}
                />
              ))}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

// Match Row Component - Exact HTML structure copy kiya hai
const MatchRow = ({ match, sportType }) => {
  const isInPlay = match?.isPlayFlag || match?.matchOdds?.isPlay || match?.inPlay || false;
  const eventDate = match?.eventDate || match?.eventTime || match?.startTime;
  
  return (
    <a 
      href={`/gamedetails/${sportType}/${match.eventId}/${getSportTypeId(sportType)}/?isPlayFlag=${encodeURIComponent(
        isInPlay
      )}&eventName=${encodeURIComponent(
        match?.eventName || match?.matchName || ""
      )}&seriesName=${encodeURIComponent(
        match?.seriesName || match?.tournamentName || ""
      )}&marketId=${encodeURIComponent(
        match?.marketId || match?.mainMarketId || ""
      )}&eventDateOrEventTime=${encodeURIComponent(
        eventDate || ""
      )}`}
      className="block no-underline cursor-pointer"
    >
      <div className="row pb-[15px] md:pb-[0px]" style={{ paddingTop: "15px" }}>
        {/* Top Date Time */}
        <div className="col-xs-12 top-time-dtl in-play-right-box-color">
          {moment(eventDate).format("MMM")}&nbsp;&nbsp;{moment(eventDate).format("DD")}&nbsp;&nbsp;{moment(eventDate).format("hh:mm A")}
        </div>        
        {/* Main Content */}
        <div className="col-md-10 col-lg-10 col-sm-9 col-xs-12 in-play-row-left" style={{ padding: "0px 0px 0px 0px" }}>
          {/* <div className="col-lg-1 col-sm-2 col-xs-1 flags-container" style={{ padding: "18px 0px 18px 0px" }}></div> */}
          <div className="col-lg-12 col-sm-12 col-xs-12 match-detail-container" style={{ padding: "15px" }}>
            <div className="match-title">
              <p className="team-name-font-color">
                {match?.eventName || match?.matchName || "Match"}
              </p>
              {isInPlay && (
                <span className="inplay_txt blinking-inplay" style={{ float: "right", fontWeight: "bold", color: "red" }}>
                  In-Play
                </span>
              )}
            </div>
          </div>
        </div>
        
        {/* Right Side Date Box */}
        <div className="col-md-2 col-lg-2 col-sm-3 col-xs-3 in-play-row-right in-play-right-box-color">
          <div className="match-time-dtl">
            <p className="match-time-dtl-date">{moment(eventDate).format("MMM")}</p>
            <p className="match-time-dtl-month">{moment(eventDate).format("DD")}</p>
            <p className="match-time-dtl-time">{moment(eventDate).format("hh:mm A")}</p>
            <p></p>
          </div>
        </div>
      </div>
    </a>
  );
};

// Sport type ID helper
const getSportTypeId = (sportType) => {
  const sportTypeMap = {
    "cricket": "4",
    "soccer": "1", 
    "tennis": "2"
  };
  
  return sportTypeMap[sportType] || "4";
};

// Existing APIs use karo matches fetch karne ke liye
const fetchAllMatches = async (sportType, cookies) => {
  try {
    switch (sportType) {
      case "cricket":
        return await getCricketMatchesList(cookies);
      case "soccer":
        return await getSoccerMatchesList(cookies);
      case "tennis":
        return await getTennisMatchesList(cookies);
      default:
        return await getCricketMatchesList(cookies);
    }
  } catch (error) {
    console.error("Error fetching matches:", error);
    return [];
  }
};

export default TournamentInner;