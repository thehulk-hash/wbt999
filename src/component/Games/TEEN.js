import React, { useContext, useEffect, useState, useRef } from "react";
import { useCookies } from "react-cookie";
import { useQuery, useQueryClient } from "react-query";
import { Link, useLocation, useParams } from "react-router-dom";
import {
  // casinoGameOdds,
  // casinoGameTopTenResult,
  casinoIndividualResult,
} from "../../helpers/casino";
import useCountdown from "../../hook/useCountdown";
import Header from "../common/Header";
import CardsUi from "../common/CardsUi";
import Timer from "../common/Timer";
import cardsData from "../../assets/cards/data";
import HeaderTab from "../common/HeaderTab";
import PlayerOdds from "../common/PlayerOdds";
import BetModal from "../common/BetModal";
import PlaceBet from "../common/PlaceBet";
import { PlaceBetUseContext } from "../../Context/placeBetContext";
import Frame from "../common/Frame";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLock, faTrophy } from "@fortawesome/free-solid-svg-icons";
import { getMyCurrentCasinoBets } from "../../helpers/currentBet";
import CasinoBetPopup from "../../PopUps/CasinoBetPopup";
import CasinoMobileBetPopup from "../../PopUps/CasinoMobileBetPopup";
import cricketBall from "../../assets/Cricket_ball.svg";
import useScrollFixed from "../../hook/useFixed";
import { calculateCasinoRate } from "../../utils/casinoRate";
import { getMyCasinoBetHistory } from "../../helpers/betHistory";
import useFilterIndividualBetHistory from "../../hook/useFilterIndividualBetHistory";
import IndividualBetHistoryTable from "../common/IndividualBetHistoryTable";
import { decodedTokenData, signout } from "../../helpers/auth";

const TEEN = ({
  myCurrentCasinoBets,
  refetchCurrentBets,
  refetchCasinoBetHistory,
  CasinoBetHistory,
  casinoSpecialPermission,
  casinoData,
}) => {
  const [cookies, setCookie, removeCookie] = useCookies(["user"]);
  console.log("my casino teen data", casinoData);

  // Decode token safely
  const { userId } = cookies.user ? decodedTokenData(cookies) || {} : {};

  const location = useLocation();
  const item = location.state?.item;
  const queryClient = useQueryClient();
  const [Countdown, setCountdown] = useState(0);

  const [cardData, setCardData] = useState([]);
  const [individualResultData, setIndividualResultData] = useState(null);
  const [oddsData, setOddsData] = useState([]);
  const {
    placeBet,
    setPlaceBet,
    betData,
    setBetData,
    latestBetData,
    setLatestBetData,
  } = useContext(PlaceBetUseContext);
  const latestBetDataRef = useRef(betData); // Track the latest bet data with a ref

  const isFixed = useScrollFixed();
  const [bet, setBet] = useState(false);

  // const {
  //   isLoading: isLoadingOdds,
  //   data: casinoData,
  //   isSuccess: isSuccessOdds,
  //   refetch: refetchOdds,
  // } = useQuery(
  //   ["casinoGameOdds", { cookies, slug: item?.slug }],
  //   () => casinoGameOdds(cookies, item?.slug),
  //   {
  //     keepPreviousData: true, // Add this option
  //   }
  // );

  // const {
  //   isLoading: isLoadingTopTenResult,
  //   data: toptenResult,
  //   isSuccess: isSuccessTopTenResult,
  //   refetch: refetchTopTenResult,
  // } = useQuery(
  //   ["casinoGameTopTenResult", { cookies, slug: item?.slug }],
  //   () => casinoGameTopTenResult(cookies, item?.slug),
  //   {
  //     keepPreviousData: true, // Add this option
  //   }
  // );

  //individual bet history
  const filteredBetHistory = useFilterIndividualBetHistory(
    CasinoBetHistory,
    individualResultData
  );

  const [resultId, setResultId] = useState(false);

  const {
    isLoading: isLoadingIndividualResult,
    data: IndividualResult,
    isSuccess: isSuccessIndividualResult,
    refetch: refetchIndividualResult,
  } = useQuery(
    ["casinoIndividualResult", { cookies, resultId }],
    () => casinoIndividualResult(cookies, resultId),
    {
      enabled: false,
    }
  );

  if (
    casinoData?.error === "Token has expired" ||
    casinoData?.error === "Invalid token" ||
    // toptenResult?.error === "Token has expired" ||
    // toptenResult?.error === "Invalid token" ||
    IndividualResult?.error === "Token has expired" ||
    IndividualResult?.error === "Invalid token"
  ) {
    signout(userId, removeCookie, () => {
      navigate("/sign-in");
      return null;
    });
  }

  useEffect(() => {
    if (
      casinoData &&
      casinoData?.data?.data?.data &&
      casinoData?.data?.data?.data?.status !== "error" &&
      casinoData?.data?.data?.data?.t1?.[0]?.autotime != ""
    ) {
      setCountdown(
        parseInt(casinoData?.data?.data?.data?.t1?.[0]?.lasttime || 0)
      );
      setCardData(casinoData?.data?.data?.data?.t1);
    }
  }, [casinoData]);

  const handleCountdownEnd = () => {
    queryClient.invalidateQueries([
      "casinoGameOdds",
      { cookies, slug: item?.slug },
    ]);

    refetchCurrentBets();

    refetchCasinoBetHistory();

    queryClient.invalidateQueries([
      "casinoGameTopTenResult",
      { cookies, slug: item?.slug },
    ]);
  };

  // const remainingTime = useCountdown(Countdown, handleCountdownEnd);
  // const endTime = new Date().getTime() + remainingTime * 1000;
  const { remainingTime, endTime } = useCountdown(
    Countdown,
    handleCountdownEnd
  );

  if (
    // remainingTime==0||
    remainingTime == 35 ||
    remainingTime == 30 ||
    remainingTime == 20 ||
    remainingTime == 25 ||
    remainingTime == 15 ||
    remainingTime == 10
  ) {
    queryClient.invalidateQueries([
      "casinoGameOdds",
      { cookies, slug: item?.slug },
    ]);
    queryClient.invalidateQueries([
      "casinoGameTopTenResult",
      { cookies, slug: item?.slug },
    ]);
    refetchCurrentBets();
    refetchCasinoBetHistory();
  }

  const getResultText = (result) => {
    // console.log(result);
    switch (result) {
      case "1":
        return "A";
      case "2":
        return "B";
    }
  };

  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (latestBetData && casinoData?.data?.data?.data?.t1) {
      const currentOdds = casinoData?.data?.data?.data?.t1.find(
        (data) => data.sid || data.sectionId === latestBetData.sid
      );

      // Check if matchOdd has changed and prevent unnecessary updates
      if (
        currentOdds &&
        currentOdds.matchOdd !== latestBetDataRef.current.matchOdd &&
        betData.oddType === "casino_odds"
      ) {
        // Avoid updating if already suspended or matchOdd has not changed
        if (remainingTime <= 4) {
          setLatestBetData((prev) => ({
            ...prev,
            matchOdd: "SUSPENDED",
          }));
        }
        if (latestBetData.mid != currentOdds.mid) {
          setPlaceBet(false);
        }
      }
    }
  }, [remainingTime]); // Add the necessary dependencies

  return (
    <>
      <div className="block md:hidden w-full">
        <Header
          gameName={item?.gameName}
          min={cardData?.[0]?.min}
          max={cardData?.[0]?.max}
          mid={cardData?.[0]?.mid}
        />
      </div>
      <HeaderTab
        bet={bet}
        setBet={setBet}
        mid={cardData?.[0]?.mid}
        myCurrentCasinoBets={myCurrentCasinoBets}
      />
      {!bet && (
        <div className="flex relative w-full h-full">
          <div className="center-container">
            <div className="w-full relative">
              <div className="hidden md:block w-full">
                <Header
                  gameName={item?.gameName}
                  min={cardData?.[0]?.min}
                  max={cardData?.[0]?.max}
                  mid={cardData?.[0]?.mid}
                />
              </div>
              <div className="casino-video">
                <Frame item={item} />
                {/* cards */}

                <div className="absolute top-0 left-1">
                  {cardData?.map((i, idx) => (
                    <div key={idx}>
                      <h4 className="text-white text-xs md:text-sm my-0 font-semibold uppercase">
                        {i.nation}
                      </h4>
                      <div className="flex gap-2">
                        <div className="col text-white">
                          <img
                            src={cardsData.find((c) => c.code == i?.C1).image}
                            className="h-[24px] md:h-[34px] rounded-sm img-fluid img-card-casino"
                            alt={cardsData.find((c) => c.code == i?.C1).name}
                          />
                        </div>
                        <div className="col text-white">
                          <img
                            src={cardsData.find((c) => c.code == i?.C2).image}
                            className="h-[24px] md:h-[34px] rounded-sm img-fluid img-card-casino" 
                            alt={cardsData.find((c) => c.code == i?.C2).name}
                          />
                        </div>
                        <div className="col text-white">
                          <img
                            src={cardsData.find((c) => c.code == i?.C3).image}
                            className="h-[24px] md:h-[34px] rounded-sm img-fluid img-card-casino"
                            alt={cardsData.find((c) => c.code == i?.C3).name}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Timer */}
                <div className="absolute bottom-2 right-2">
                  <Timer time={endTime} />
                </div>
              </div>
            </div>

            {/* odd */}
            {/* odds */}
            {Array.isArray(casinoData?.data?.data?.data?.t2) && (
              <div className="teenpatti1day casino-detail">
                <div className="casino-table">
                  {/* Main Player A vs Player B Section */}
                  <div className="casino-table-box">
                    {/* Player A Section */}
                    <div className="casino-table-left-box">
                      <div className="casino-table-header">
                        <div className="casino-nation-detail">Player A</div>
                        <div className="casino-odds-box back">Back</div>
                        <div className="casino-odds-box lay">Lay</div>
                      </div>
                      <div className="casino-table-body">
                        {/* Main Bet */}
                        <div
                          className={`casino-table-row ${
                            remainingTime <= 3 ||
                            casinoData?.data?.data?.data?.t2?.find(
                              (item) => item.nat === "Player A"
                            )?.gstatus === "0"
                              ? ""
                              : ""
                          }`}
                        >
                          <div className="casino-nation-detail">
                            <div className="casino-nation-name">Main</div>
                          </div>
                          <div
                            className={`casino-odds-box back ${
                              remainingTime <= 3 ||
                              casinoData?.data?.data?.data?.t2?.find(
                                (item) => item.nat === "Player A"
                              )?.gstatus === "0"
                                ? "suspended-box"
                                : "cursor-pointer hover:bg-blue-400"
                            }`}
                            onClick={() => {
                              const playerA =
                                casinoData?.data?.data?.data?.t2?.find(
                                  (item) => item.nat === "Player A"
                                );
                              if (
                                remainingTime > 3 &&
                                playerA?.gstatus !== "0"
                              ) {
                                setPlaceBet(true);
                                const newBetData = {
                                  betName: playerA?.nat,
                                  boxColor: "bg-[#72bbef]",
                                  matchOdd: playerA?.rate,
                                  stake: 0,
                                  mid: cardData?.[0]?.mid,
                                  sid: playerA?.sid,
                                  oddType: "casino_odds",
                                  oddCategory: "Back",
                                };
                                setBetData(newBetData);
                                setLatestBetData(newBetData);
                              }
                            }}
                          >
                            <span className="casino-odds">
                              {casinoData?.data?.data?.data?.t2?.find(
                                (item) => item.nat === "Player A"
                              )?.rate || "0"}
                            </span>
                          </div>
                          <div
                            className={`casino-odds-box lay ${
                              remainingTime <= 3 ||
                              casinoData?.data?.data?.data?.t2?.find(
                                (item) => item.nat === "Player A"
                              )?.gstatus === "0"
                                ? "suspended-box"
                                : "cursor-pointer hover:bg-red-400"
                            }`}
                            onClick={() => {
                              const playerA =
                                casinoData?.data?.data?.data?.t2?.find(
                                  (item) => item.nat === "Player A"
                                );
                              if (
                                remainingTime > 3 &&
                                playerA?.gstatus !== "0"
                              ) {
                                setPlaceBet(true);
                                const newBetData = {
                                  betName: playerA?.nat,
                                  boxColor: "bg-[#FAA9BA]",
                                  matchOdd: playerA?.rate,
                                  stake: 0,
                                  mid: cardData?.[0]?.mid,
                                  sid: playerA?.sid,
                                  oddType: "casino_odds",
                                  oddCategory: "Lay",
                                };
                                setBetData(newBetData);
                                setLatestBetData(newBetData);
                              }
                            }}
                          >
                            <span className="casino-odds">
                              {casinoData?.data?.data?.data?.t2?.find(
                                (item) => item.nat === "Player A"
                              )?.rate || "0"}
                            </span>
                          </div>
                        </div>

                        {/* Consecutive Bet */}
                        <div
                          className={`casino-table-row ${
                            remainingTime <= 3 ||
                            casinoData?.data?.data?.data?.t2?.find(
                              (item) => item.nat === "Player A Spade"
                            )
                          }`}
                        >
                          <div className="casino-nation-detail">
                            <div className="casino-nation-name">
                              Consecutive
                            </div>
                          </div>
                          <div
                            className={`casino-odds-box back ${
                              remainingTime <= 3 ||
                              casinoData?.data?.data?.data?.t2?.find(
                                (item) => item.nat === "Player A Spade"
                              )?.gstatus === "0"
                                ? "suspended-box"
                                : "cursor-pointer hover:bg-blue-400"
                            }`}
                            onClick={() => {
                              const playerASpade =
                                casinoData?.data?.data?.data?.t2?.find(
                                  (item) => item.nat === "Player A Spade"
                                );
                              if (
                                remainingTime > 3 &&
                                playerASpade?.gstatus !== "0"
                              ) {
                                setPlaceBet(true);
                                const newBetData = {
                                  betName: playerASpade?.nat,
                                  boxColor: "bg-[#72bbef]",
                                  matchOdd: playerASpade?.rate,
                                  stake: 0,
                                  mid: cardData?.[0]?.mid,
                                  sid: playerASpade?.sid,
                                  oddType: "casino_odds",
                                  oddCategory: "Back",
                                };
                                setBetData(newBetData);
                                setLatestBetData(newBetData);
                              }
                            }}
                          >
                            <span className="casino-odds">
                              {casinoData?.data?.data?.data?.t2?.find(
                                (item) => item.nat === "Player A Spade"
                              )?.rate || "0"}
                            </span>
                          </div>
                          <div
                            className={`casino-odds-box lay ${
                              remainingTime <= 3 ||
                              casinoData?.data?.data?.data?.t2?.find(
                                (item) => item.nat === "Player A Spade"
                              )?.gstatus === "0"
                                ? "suspended-box"
                                : "cursor-pointer hover:bg-red-400"
                            }`}
                            onClick={() => {
                              const playerASpade =
                                casinoData?.data?.data?.data?.t2?.find(
                                  (item) => item.nat === "Player A Spade"
                                );
                              if (
                                remainingTime > 3 &&
                                playerASpade?.gstatus !== "0"
                              ) {
                                setPlaceBet(true);
                                const newBetData = {
                                  betName: playerASpade?.nat,
                                  boxColor: "bg-[#72bbef]",
                                  matchOdd: playerASpade?.rate,
                                  stake: 0,
                                  mid: cardData?.[0]?.mid,
                                  sid: playerASpade?.sid,
                                  oddType: "casino_odds",
                                  oddCategory: "Lay",
                                };
                                setBetData(newBetData);
                                setLatestBetData(newBetData);
                              }
                            }}
                          >
                            <span className="casino-odds">
                              {casinoData?.data?.data?.data?.t2?.find(
                                (item) => item.nat === "Player A Spade"
                              )?.rate || "0"}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="casino-table-box-divider" />

                    {/* Player B Section */}
                    <div className="casino-table-right-box">
                      <div className="casino-table-header">
                        <div className="casino-nation-detail">Player B</div>
                        <div className="casino-odds-box back">Back</div>
                        <div className="casino-odds-box lay">Lay</div>
                      </div>
                      <div className="casino-table-body">
                        {/* Main Bet */}
                        <div
                          className={`casino-table-row ${
                            remainingTime <= 3 ||
                            casinoData?.data?.data?.data?.t2?.find(
                              (item) => item.nat === "Player B"
                            )?.gstatus === "0"
                              ? ""
                              : ""
                          }`}
                        >
                          <div className="casino-nation-detail">
                            <div className="casino-nation-name">Main</div>
                          </div>
                          <div
                            className={`casino-odds-box back ${
                              remainingTime <= 3 ||
                              casinoData?.data?.data?.data?.t2?.find(
                                (item) => item.nat === "Player B"
                              )?.gstatus === "0"
                                ? "suspended-box"
                                : "cursor-pointer hover:bg-blue-400"
                            }`}
                            onClick={() => {
                              const playerB =
                                casinoData?.data?.data?.data?.t2?.find(
                                  (item) => item.nat === "Player B"
                                );
                              if (
                                remainingTime > 3 &&
                                playerB?.gstatus !== "0"
                              ) {
                                setPlaceBet(true);
                                const newBetData = {
                                  betName: playerB?.nat,
                                  boxColor: "bg-[#72bbef]",
                                  matchOdd: playerB?.rate,
                                  stake: 0,
                                  mid: cardData?.[0]?.mid,
                                  sid: playerB?.sid,
                                  oddType: "casino_odds",
                                  oddCategory: "Back",
                                };
                                setBetData(newBetData);
                                setLatestBetData(newBetData);
                              }
                            }}
                          >
                            <span className="casino-odds">
                              {casinoData?.data?.data?.data?.t2?.find(
                                (item) => item.nat === "Player B"
                              )?.rate || "0"}
                            </span>
                          </div>
                          <div
                            className={`casino-odds-box lay ${
                              remainingTime <= 3 ||
                              casinoData?.data?.data?.data?.t2?.find(
                                (item) => item.nat === "Player B"
                              )?.gstatus === "0"
                                ? "suspended-box"
                                : "cursor-pointer hover:bg-red-400"
                            }`}
                            onClick={() => {
                              const playerB =
                                casinoData?.data?.data?.data?.t2?.find(
                                  (item) => item.nat === "Player B"
                                );
                              if (
                                remainingTime > 3 &&
                                playerB?.gstatus !== "0"
                              ) {
                                setPlaceBet(true);
                                const newBetData = {
                                  betName: playerB?.nat,
                                  boxColor: "bg-[#FAA9BA]",
                                  matchOdd: playerB?.rate,
                                  stake: 0,
                                  mid: cardData?.[0]?.mid,
                                  sid: playerB?.sid,
                                  oddType: "casino_odds",
                                  oddCategory: "Lay",
                                };
                                setBetData(newBetData);
                                setLatestBetData(newBetData);
                              }
                            }}
                          >
                            <span className="casino-odds">
                              {casinoData?.data?.data?.data?.t2?.find(
                                (item) => item.nat === "Player B"
                              )?.rate || "0"}
                            </span>
                          </div>
                        </div>

                        {/* Consecutive Bet */}
                        <div
                          className={`casino-table-row ${
                            remainingTime <= 3 ||
                            casinoData?.data?.data?.data?.t2?.find(
                              (item) => item.nat === "Player B Spade"
                            )
                          }`}
                        >
                          <div className="casino-nation-detail">
                            <div className="casino-nation-name">
                              Consecutive
                            </div>
                          </div>
                          <div
                            className={`casino-odds-box back ${
                              remainingTime <= 3 ||
                              casinoData?.data?.data?.data?.t2?.find(
                                (item) => item.nat === "Player B Spade"
                              )?.gstatus === "0"
                                ? "suspended-box"
                                : "cursor-pointer hover:bg-blue-400"
                            }`}
                            onClick={() => {
                              const playerBSpade =
                                casinoData?.data?.data?.data?.t2?.find(
                                  (item) => item.nat === "Player B Spade"
                                );
                              if (
                                remainingTime > 3 &&
                                playerBSpade?.gstatus !== "0"
                              ) {
                                setPlaceBet(true);
                                const newBetData = {
                                  betName: playerBSpade?.nat,
                                  boxColor: "bg-[#72bbef]",
                                  matchOdd: playerBSpade?.rate,
                                  stake: 0,
                                  mid: cardData?.[0]?.mid,
                                  sid: playerBSpade?.sid,
                                  oddType: "casino_odds",
                                  oddCategory: "Back",
                                };
                                setBetData(newBetData);
                                setLatestBetData(newBetData);
                              }
                            }}
                          >
                            <span className="casino-odds">
                              {casinoData?.data?.data?.data?.t2?.find(
                                (item) => item.nat === "Player B Spade"
                              )?.rate || "0"}
                            </span>
                          </div>
                          <div
                            className={`casino-odds-box lay ${
                              remainingTime <= 3 ||
                              casinoData?.data?.data?.data?.t2?.find(
                                (item) => item.nat === "Player B Spade"
                              )?.gstatus === "0"
                                ? "suspended-box"
                                : "cursor-pointer hover:bg-red-400"
                            }`}
                            onClick={() => {
                              const playerBSpade =
                                casinoData?.data?.data?.data?.t2?.find(
                                  (item) => item.nat === "Player B Spade"
                                );
                              if (
                                remainingTime > 3 &&
                                playerBSpade?.gstatus !== "0"
                              ) {
                                setPlaceBet(true);
                                const newBetData = {
                                  betName: playerBSpade?.nat,
                                  boxColor: "bg-[#FAA9BA]",
                                  matchOdd: playerBSpade?.rate,
                                  stake: 0,
                                  mid: cardData?.[0]?.mid,
                                  sid: playerBSpade?.sid,
                                  oddType: "casino_odds",
                                  oddCategory: "Lay",
                                };
                                setBetData(newBetData);
                                setLatestBetData(newBetData);
                              }
                            }}
                          >
                            <span className="casino-odds">
                              {casinoData?.data?.data?.data?.t2?.find(
                                (item) => item.nat === "Player B Spade"
                              )?.rate || "0"}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card 1-6 Section */}
                  <div className="casino-table-full-box teenpatti1day-other-odds mt-3">
                    <div className="casino-table-header">
                      <div className="casino-nation-detail" />
                      <div className="casino-odds-box">Card 1</div>
                      <div className="casino-odds-box">Card 2</div>
                      <div className="casino-odds-box">Card 3</div>
                      <div className="casino-odds-box">Card 4</div>
                      <div className="casino-odds-box">Card 5</div>
                      <div className="casino-odds-box">Card 6</div>
                    </div>
                    <div className="casino-table-body">
                      {/* Odd Row */}
                      <div className="casino-table-row">
                        <div className="casino-nation-detail">
                          <div className="casino-nation-name">Odd</div>
                        </div>
                        {[1, 2, 3, 4, 5, 6].map((cardNumber) => {
                          const cardData =
                            casinoData?.data?.data?.data?.t2?.find(
                              (item) => item.nat === `Card ${cardNumber}`
                            );
                          return (
                            <div
                              key={cardNumber}
                              className={`casino-odds-box back ${
                                remainingTime <= 3 || cardData?.gstatus === "0"
                                  ? "suspended-box"
                                  : "cursor-pointer hover:bg-blue-400"
                              }`}
                              onClick={() => {
                                if (
                                  remainingTime > 3 &&
                                  cardData?.gstatus !== "0"
                                ) {
                                  setPlaceBet(true);
                                  const newBetData = {
                                    betName: `Card ${cardNumber} - Odd`,
                                    boxColor: "bg-[#72bbef]",
                                    matchOdd: cardData?.rate,
                                    stake: 0,
                                    mid: cardData?.[0]?.mid,
                                    sid: cardData?.sid,
                                    oddType: "casino_odds",
                                    oddCategory: "Back",
                                  };
                                  setBetData(newBetData);
                                  setLatestBetData(newBetData);
                                }
                              }}
                            >
                              <span className="casino-odds">
                                {cardData?.rate || "0"}
                              </span>
                            </div>
                          );
                        })}
                      </div>

                      {/* Even Row */}
                      <div className="casino-table-row">
                        <div className="casino-nation-detail">
                          <div className="casino-nation-name">Even</div>
                        </div>
                        {[1, 2, 3, 4, 5, 6].map((cardNumber) => {
                          const cardData =
                            casinoData?.data?.data?.data?.t2?.find(
                              (item) => item.nat === `Card ${cardNumber}`
                            );
                          return (
                            <div
                              key={cardNumber}
                              className={`casino-odds-box back ${
                                remainingTime <= 3 || cardData?.gstatus === "0"
                                  ? "suspended-box"
                                  : "cursor-pointer hover:bg-blue-400"
                              }`}
                              onClick={() => {
                                if (
                                  remainingTime > 3 &&
                                  cardData?.gstatus !== "0"
                                ) {
                                  setPlaceBet(true);
                                  const newBetData = {
                                    betName: `Card ${cardNumber} - Even`,
                                    boxColor: "bg-[#72bbef]",
                                    matchOdd: cardData?.rate,
                                    stake: 0,
                                    mid: cardData?.[0]?.mid,
                                    sid: cardData?.sid,
                                    oddType: "casino_odds",
                                    oddCategory: "Back",
                                  };
                                  setBetData(newBetData);
                                  setLatestBetData(newBetData);
                                }
                              }}
                            >
                              <span className="casino-odds">
                                {cardData?.rate || "0"}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* result start */}
            <div className="casino-last-result-title">
              <span>Last Result</span>
              <span>
                <Link
                  to="/reports/casino-results"
                  className="cursor-pointer"
                  state={{
                    casinoGameSlug: item?.slug,
                  }}
                >
                  View All
                </Link>
              </span>
            </div>
            {isModalOpen && (
              <div className="fixed inset-0 flex items-center justify-center z-50">
                <div
                  className="absolute inset-0 bg-gray-900 opacity-50"
                  onClick={() => {
                    setIsModalOpen(!isModalOpen);
                    setIndividualResultData(undefined);
                  }}
                ></div>

                <div className="bg-white md:relative  absolute top-0 w-full z-50  max-w-3xl mx-auto">
                  <div className="flex bg-secondaryBackground text-white py-3 px-4 justify-between items-center border-b mb-4">
                    <h2 className="text-xl font-bold">{item.gameName}</h2>
                    <button
                      className=" focus:outline-none"
                      onClick={() => {
                        setIsModalOpen(!isModalOpen);
                        setIndividualResultData(undefined);
                      }}
                    >
                      <i className="cursor-pointer fa-solid fa-xmark text-red-500 hover:text-red-400"></i>
                    </button>
                  </div>
                  {individualResultData ? (
                    <div className="my-3 w-full ">
                      <div>
                        <h4 className=" flex justify-end items-center text-sm font-semibold px-2">
                          Round Id:{individualResultData?.mid}
                        </h4>
                      </div>

                      <div className="grid grid-cols-2 place-items-center my-4">
                        <div className="col-span-1 border-e w-full place-items-start relative">
                          <h1 className="md:text-lg flex justify-center items-center text-sm uppercase font-semibold">
                            Player A
                          </h1>
                          <div className="flex gap-2 items-center justify-center">
                            {individualResultData?.cards
                              ?.split(",")
                              ?.filter((_, index) => (index + 0) % 2 === 0) // Run only for indices 1, 4, 7, etc.
                              ?.map((item, idx) => (
                                <img
                                  key={idx}
                                  className="md:h-[54px] h-[34px] "
                                  src={
                                    cardsData.find((v) => v.code == item).image
                                  }
                                />
                              ))}
                          </div>
                          {individualResultData?.win == "1" && (
                            <div className="absolute text-success text-2xl left-2 top-1/2 animate-bounce">
                              <FontAwesomeIcon
                                style={{ color: "green" }}
                                icon={faTrophy}
                              />
                            </div>
                          )}
                        </div>
                        <div className="col-span-1  w-full place-items-start relative">
                          <h1 className="md:text-lg flex justify-center items-center text-sm uppercase font-semibold">
                            Player B
                          </h1>
                          <div className="flex gap-2 items-center justify-center">
                            {individualResultData?.cards
                              ?.split(",")
                              ?.filter((_, index) => (index + 1) % 2 === 0) // Run only for indices 1, 4, 7, etc.
                              ?.map((item, idx) => (
                                <img
                                  key={idx}
                                  className="md:h-[54px] h-[34px] "
                                  src={
                                    cardsData.find((v) => v.code == item).image
                                  }
                                />
                              ))}
                          </div>
                          {individualResultData?.win == "2" && (
                            <div className="absolute text-success text-2xl right-2 top-1/2 animate-bounce">
                              <FontAwesomeIcon
                                style={{ color: "green" }}
                                icon={faTrophy}
                              />
                            </div>
                          )}
                        </div>
                      </div>
                      {/* table */}
                      <div>
                        {!filteredBetHistory.length <= 0 && (
                          <IndividualBetHistoryTable
                            data={filteredBetHistory}
                          />
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="w-full h-full flex justify-center items-center my-4">
                      <i className="fa fa-spinner fa-spin"/>
                    </div>
                  )}
                </div>
              </div>
            )}
            <div className="casino-last-results">
              {casinoData?.data?.data?.result ? (
                casinoData?.data?.data?.result?.map((item, index) => (
                  <span
                    key={index}
                    onClick={(e) => {
                      e.preventDefault();
                      setIsModalOpen(true);
                      casinoIndividualResult(cookies, item.mid).then((res) => {
                        setIndividualResultData(res?.data?.data?.[0]);
                      });
                    }}
                    className={`result cursor-pointer ${
                      item.result == 1 ? "result-a" : "result-b"
                    }`}
                  >
                    {getResultText(item.result)}
                  </span>
                ))
              ) : (
                <>
                  <span className="result result-b">T</span>
                  <span className="result result-a">D</span>
                </>
              )}
            </div>
            {/* result end */}
          </div>
          <div className="sidebar right-sidebar casino-right-sidebar sticky overflow-hidden">
            <div className="sidebar-box my-bet-container">
              <div className={`${!placeBet ? "block" : "hidden"}`}>
                <h1 className="px-2 py-1 bg-secondaryBackground text-white">
                  Place Bet
                </h1>
              </div>
              <div className={`${placeBet ? "block" : "hidden"}`}>
                <CasinoBetPopup
                  gameType="casino"
                  time={remainingTime}
                  gameName={item?.slug}
                  item={item}
                  refetchCurrentBets={refetchCurrentBets}
                  odds={casinoData?.data?.data?.data?.t1}
                  myCurrentBets={myCurrentCasinoBets}
                />
              </div>
            </div>
            <div className="h-full">
              <PlaceBet
                data={myCurrentCasinoBets}
                game={item?.gameName}
                bet={bet}
              />
            </div>
          </div>
        </div>
      )}
      <div className={`${placeBet ? "block" : "hidden"}`}>
        <div className="fixed inset-0 flex  items-start justify-center z-[9999]">
          <div className="absolute top-0 inset-0  bg-gray-900 opacity-50"></div>

          <div className="relative top-[-10px] w-full max-w-md mx-auto z-50">
            <CasinoMobileBetPopup
              time={remainingTime}
              gameType="casino"
              gameName={item?.slug}
              item={item}
              refetchCurrentBets={refetchCurrentBets}
              odds={casinoData?.data?.data?.data?.t1}
              myCurrentBets={myCurrentCasinoBets}
            />
          </div>
        </div>
      </div>
      {bet && (
        <div className="md:w-[100%] md:hidden   md:ms-1 h-fit  flex-col">
          <div className="h-screen">
            <PlaceBet
              data={myCurrentCasinoBets}
              game={item?.gameName}
              bet={bet}
            />
          </div>
        </div>
      )}
    </>
  );
};

export default TEEN;
