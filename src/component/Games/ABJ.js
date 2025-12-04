import React, { useContext, useEffect, useRef, useState } from "react";
import { useCookies } from "react-cookie";
import { useQuery, useQueryClient } from "react-query";
import { Link, useLocation } from "react-router-dom";
import { PlaceBetUseContext } from "../../Context/placeBetContext";
import { casinoIndividualResult } from "../../helpers/casino";
import useCountdown from "../../hook/useCountdown";
import HeaderTab from "../common/HeaderTab";
import Header from "../common/Header";
import CardsUi from "../common/CardsUi";
import cardsData, {
  cardShape,
  cardShapeForAndarBahar,
  cardVariant,
} from "../../assets/cards/data";
import Timer from "../common/Timer";
import PlaceBet from "../common/PlaceBet";
import Frame from "../common/Frame";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLock } from "@fortawesome/free-solid-svg-icons";
import CasinoBetPopup from "../../PopUps/CasinoBetPopup";
import { getMyCurrentCasinoBets } from "../../helpers/currentBet";
import CasinoMobileBetPopup from "../../PopUps/CasinoMobileBetPopup";
import cricketBall from "../../assets/Cricket_ball.svg";
import useScrollFixed from "../../hook/useFixed";
import { getMyCasinoBetHistory } from "../../helpers/betHistory";
import useFilterIndividualBetHistory from "../../hook/useFilterIndividualBetHistory";
import IndividualBetHistoryTable from "../common/IndividualBetHistoryTable";
import { decodedTokenData, signout } from "../../helpers/auth";

const ABJ = ({
  myCurrentCasinoBets,
  refetchCurrentBets,
  refetchCasinoBetHistory,
  CasinoBetHistory,
  casinoSpecialPermission,
  casinoData,
}) => {
  const [cookies, setCookie, removeCookie] = useCookies(["user"]);

  // Decode token safely
  const { userId } = cookies.user ? decodedTokenData(cookies) || {} : {};

  const location = useLocation();
  const item = location.state?.item;

  const queryClient = useQueryClient();

  const [Countdown, setCountdown] = useState(0);

  const {
    placeBet,
    setPlaceBet,
    betData,
    setBetData,
    latestBetData,
    setLatestBetData,
  } = useContext(PlaceBetUseContext);
  const latestBetDataRef = useRef(betData);

  const isFixed = useScrollFixed();

  const [cardData, setCardData] = useState([]);
  const [individualResultData, setIndividualResultData] = useState(null);
  const [isBetModalOpen, setIsBetModalOpen] = useState(false);
  const [bet, setBet] = useState(false);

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
      casinoData?.data?.data?.data?.t1?.[0].autotime != ""
    ) {
      setCountdown(
        parseInt(casinoData?.data?.data?.data?.t1?.[0].autotime || 0)
      );
      setCardData(casinoData?.data?.data?.data?.t1?.[0]);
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

  const { remainingTime, endTime } = useCountdown(
    Countdown,
    handleCountdownEnd
  );

  if (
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
    switch (result) {
      case "1":
        return "A";
      case "2":
        return "B";
    }
  };

  // result modal
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (latestBetData && casinoData?.data?.data?.data?.t2) {
      const currentOdds = casinoData?.data?.data?.data?.t2.find(
        (data) => data.sid || data.sectionId === latestBetData.sid
      );

      if (
        currentOdds &&
        currentOdds.matchOdd !== latestBetDataRef.current.matchOdd &&
        betData.oddType === "casino_odds"
      ) {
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
  }, [remainingTime]);

  // Handle item selection
  const handleItemSelect = (itemType, itemValue, betDataConfig) => {
    setPlaceBet(true);
    const newBetData = {
      betName: betDataConfig.betName,
      boxColor: "bg-[#72bbef]",
      matchOdd: betDataConfig.matchOdd,
      stake: 0,
      mid: cardData?.mid,
      sid: betDataConfig.sid,
      oddType: "casino_odds",
      oddCategory: betDataConfig.oddCategory || "Back",
    };
    setBetData(newBetData);
    setLatestBetData(newBetData);
  };

  return (
    <>
      <div className="block md:hidden w-full">
        <Header
          gameName={item?.gameName}
          min={cardData?.min}
          max={cardData?.max}
          mid={cardData?.mid}
        />
      </div>
      <HeaderTab
        bet={bet}
        setBet={setBet}
        mid={cardData?.mid}
        myCurrentCasinoBets={myCurrentCasinoBets}
      />
      {!bet && (
        <div className="flex relative w-full h-full">
          <div className="center-container">
            <div className="p-2 hidden md:block bg-secondaryBackground text-white">
              <Header
                gameName={item?.gameName}
                min={cardData?.min}
                max={cardData?.max}
                mid={cardData?.mid}
              />
            </div>
            <div className="w-full relative">
              <Frame item={item} />

              {/* card */}
              <div className="absolute top-2 left-2">
                <div className="flex items-center gap-4">
                  <div className="flex flex-col items-center justify-center gap-2">
                    <h1 className="text-white text-xs md:text-sm my-0 font-semibold uppercase">
                      A
                    </h1>
                    <h1 className="text-white text-xs md:text-sm my-0 font-semibold uppercase">
                      B
                    </h1>
                  </div>
                  <div className="flex items-center gap-4">
                    {/* first card */}
                    <div>
                      <img
                        src={
                          cardsData.find(
                            (c) => c.code == cardData?.cards?.split(",")[0]
                          )?.image
                        }
                        className="casino-odds text-center"
                        alt={
                          cardsData.find(
                            (c) => c.code == cardData?.cards?.split(",")[0]
                          )?.name
                        }
                      />
                    </div>
                    {/* other cards */}
                    <div className="flex flex-col gap-2">
                      <div className="flex md:gap-8 gap-4 text-white">
                        <div className="casino-odds text-center">
                          <img
                            src={
                              cardsData.find(
                                (c) => c.code == cardData?.cards?.split(",")[2]
                              )?.image
                            }
                            className=" casino-odds text-center"
                            alt={
                              cardsData.find(
                                (c) => c.code == cardData?.cards?.split(",")[2]
                              )?.name
                            }
                          />
                        </div>
                        <div className="flex gap-1 md:w-28 w-18 overflow-auto no-scrollbar items-center">
                          {cardData?.cards
                            ?.split(",")
                            .slice(3, 51)
                            .filter((_, index) => index % 2 !== 0)
                            .map((value) => {
                              let card;
                              if (value != "1") {
                                card = cardsData.find((c) => c.code === value);
                              } else {
                                null;
                              }

                              return card ? (
                                <img
                                  key={value}
                                  src={card.image}
                                  className="casino-odds text-center"
                                  alt={card.name}
                                />
                              ) : null;
                            })}
                        </div>
                      </div>
                      <div className="flex md:gap-8 gap-4 text-white">
                        <div className="">
                          <img
                            src={
                              cardsData.find(
                                (c) => c.code == cardData?.cards?.split(",")[1]
                              )?.image
                            }
                            className="casino-odds text-center"
                            alt={
                              cardsData.find(
                                (c) => c.code == cardData?.cards?.split(",")[1]
                              )?.name
                            }
                          />
                        </div>
                        <div className="flex gap-1 md:w-28 w-18 overflow-auto no-scrollbar items-center">
                          {cardData?.cards
                            ?.split(",")
                            .slice(3, 51)
                            .filter((_, index) => index % 2 === 0)
                            .map((value) => {
                              let card;
                              if (value != "1") {
                                card = cardsData.find((c) => c.code === value);
                              } else {
                                null;
                              }

                              return card ? (
                                <img
                                  key={value}
                                  src={card.image}
                                  className="casino-odds text-center"
                                  alt={card.name}
                                />
                              ) : null;
                            })}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* timer */}
              <div className="absolute bottom-2 right-2">
                <Timer time={endTime} />
              </div>
            </div>

            {/* New HTML Structure Design */}
            <div className="ab2 casino-detail">
              <div className="casino-table">
                {/* Top Section - Player A and Player B */}
                <div className="casino-table-full-box">
                  {/* Player A Section */}
                  <div className="playera-bets">
                    <div className="playera-title">A</div>
                    {casinoData?.data?.data?.data?.t2
                      ?.filter((v) => ["1", "2", "3"]?.includes(v.sid))
                      ?.map((item, idx) => (
                        <div
                          className={idx === 0 ? "player-sa" : "player-bet"}
                          key={item.sid}
                        >
                          {remainingTime <= 3 ||
                          item.gstatus === "SUSPENDED" ? (
                            <div
                              className={
                                idx === 0
                                  ? "player-sa-box suspended-box"
                                  : "player-bet-box suspended-box"
                              }
                            >
                              <div className="casino-odds">
                                {item.nat !== "SA" ? item.nat + " A" : item.nat}
                              </div>
                              <div className="casino-volume">0</div>
                            </div>
                          ) : (
                            <div
                              className={
                                idx === 0
                                  ? "player-sa-box cursor-pointer hover:opacity-90"
                                  : "player-bet-box cursor-pointer hover:opacity-90"
                              }
                              onClick={() =>
                                handleItemSelect("player-a", item.nat, {
                                  betName:
                                    item.nat !== "SA"
                                      ? item.nat + " A"
                                      : item.nat,
                                  matchOdd: item?.b1,
                                  sid: item?.sid,
                                })
                              }
                            >
                              <div className="casino-odds">
                                {item.nat !== "SA" ? item.nat + " A" : item.nat}
                              </div>
                              <div className="casino-volume">{item.b1}</div>
                            </div>
                          )}
                          <div className="casino-nation-book text-center" />
                        </div>
                      ))}
                    <div className="playera-title">A</div>
                  </div>

                  {/* Player B Section */}
                  <div className="playera-bets">
                    <div className="playera-title">B</div>
                    {casinoData?.data?.data?.data?.t2
                      ?.filter((v) => ["4", "5", "6"]?.includes(v.sid))
                      ?.map((item, idx) => (
                        <div
                          className={idx === 0 ? "player-sa" : "player-bet"}
                          key={item.sid}
                        >
                          {remainingTime <= 3 ||
                          item.gstatus === "SUSPENDED" ? (
                            <div
                              className={
                                idx === 0
                                  ? "player-sa-box suspended-box"
                                  : "player-bet-box suspended-box"
                              }
                            >
                              <div className="casino-odds">
                                {item.nat !== "SB" ? item.nat + " B" : item.nat}
                              </div>
                              <div className="casino-volume">0</div>
                            </div>
                          ) : (
                            <div
                              className={
                                idx === 0
                                  ? "player-sa-box cursor-pointer hover:opacity-90"
                                  : "player-bet-box cursor-pointer hover:opacity-90"
                              }
                              onClick={() =>
                                handleItemSelect("player-b", item.nat, {
                                  betName:
                                    item.nat !== "SB"
                                      ? item.nat + " B"
                                      : item.nat,
                                  matchOdd: item?.b1,
                                  sid: item?.sid,
                                })
                              }
                            >
                              <div className="casino-odds">
                                {item.nat !== "SB" ? item.nat + " B" : item.nat}
                              </div>
                              <div className="casino-volume">{item.b1}</div>
                            </div>
                          )}
                          <div className="casino-nation-book text-center" />
                        </div>
                      ))}
                    <div className="playera-title">B</div>
                  </div>
                </div>

                {/* Middle Section - ODD/EVEN and Card Suits */}
                <div className="casino-table-box mt-3">
                  <div className="casino-table-left-box">
                    {casinoData?.data?.data?.data?.t2
                      ?.filter(
                        (v) => v.nat.includes("Even") || v.nat.includes("Odd")
                      )
                      ?.map((item) => (
                        <div className="ab2-box" key={item.sid}>
                          <div className="casino-odds text-center">
                            {item.nat.replace("Joker ", "")}
                          </div>
                          {remainingTime <= 3 ||
                          item.gstatus === "SUSPENDED" ? (
                            <div className="casino-odds-box back suspended-box">
                              <span className="casino-odds">0</span>
                            </div>
                          ) : (
                            <div
                              className="casino-odds-box back cursor-pointer hover:bg-blue-400"
                              onClick={() =>
                                handleItemSelect("odd-even", item.nat, {
                                  betName: item?.nat,
                                  matchOdd: item?.b1,
                                  sid: item?.sid,
                                })
                              }
                            >
                              <span className="casino-odds">{item.b1}</span>
                            </div>
                          )}
                          <div className="casino-nation-book text-center" />
                        </div>
                      ))}
                  </div>
                  <div className="casino-table-right-box">
                    {casinoData?.data?.data?.data?.t2
                      ?.filter(
                        (v) =>
                          v.nat.includes("Spade") ||
                          v.nat.includes("Club") ||
                          v.nat.includes("Heart") ||
                          v.nat.includes("Diamond")
                      )
                      .sort((a, b) => {
                        const cardOrder = ["Heart", "Club", "Diamond", "Spade"];
                        const aSuit = cardOrder.indexOf(a.nat.split(" ")[1]);
                        const bSuit = cardOrder.indexOf(b.nat.split(" ")[1]);
                        return aSuit - bSuit;
                      })
                      .map((item) => (
                        <div className="ab2-box" key={item.sid}>
                          <div className="casino-odds text-center">
                            <img
                              src={
                                cardShapeForAndarBahar.find(
                                  (v) =>
                                    v.name === item.nat.replace("Joker ", "")
                                )?.image
                              }
                              alt={item.nat.replace("Joker ", "")}
                            />
                          </div>
                          {remainingTime <= 3 ||
                          item.gstatus === "SUSPENDED" ? (
                            <div className="casino-odds-box back suspended-box">
                              <span className="casino-odds">0</span>
                            </div>
                          ) : (
                            <div
                              className="casino-odds-box back cursor-pointer hover:bg-blue-400"
                              onClick={() =>
                                handleItemSelect("suit", item.nat, {
                                  betName: item?.nat,
                                  matchOdd: item?.b1,
                                  sid: item?.sid,
                                })
                              }
                            >
                              <span className="casino-odds">{item.b1}</span>
                            </div>
                          )}
                          <div className="casino-nation-book text-center" />
                        </div>
                      ))}
                  </div>
                </div>

                {/* Bottom Section - Cards */}
                <div className="casino-table-full-box ab2cards mt-3">
                  {casinoData?.data?.data?.data?.t2
                    ?.filter(
                      (v) =>
                        v.nat.includes("Joker") &&
                        !v.nat.includes("Spade") &&
                        !v.nat.includes("Club") &&
                        !v.nat.includes("Heart") &&
                        !v.nat.includes("Diamond") &&
                        !v.nat.includes("Odd") &&
                        !v.nat.includes("Even")
                    )
                    .map((item, idx) => (
                      <div className="card-odd-box" key={item.sid}>
                        {remainingTime <= 3 || item.gstatus === "SUSPENDED" ? (
                          <div className="suspended-box">
                            <img
                              src={
                                cardVariant.find(
                                  (v) =>
                                    v.code == item.nat.replace("Joker ", "")
                                )?.image
                              }
                              alt={item.nat.replace("Joker ", "")}
                            />
                          </div>
                        ) : (
                          <div
                            className="cursor-pointer"
                            onClick={() =>
                              handleItemSelect("card", item.nat, {
                                betName: item?.nat,
                                matchOdd: item?.b1,
                                sid: item?.sid,
                              })
                            }
                          >
                            <img
                              src={
                                cardVariant.find(
                                  (v) =>
                                    v.code == item.nat.replace("Joker ", "")
                                )?.image
                              }
                              alt={item.nat.replace("Joker ", "")}
                            />
                          </div>
                        )}
                        <div className="casino-nation-book" />
                      </div>
                    ))}
                </div>
              </div>
            </div>

            {/* result start */}
            <div className="casino-last-result-title">
              <div className="flex text-md justify-between px-2 text-white">
                <span>Last Result</span>
                <Link
                  to="/reports/casino-results"
                  className="cursor-pointer text-md hover:underline"
                  state={{
                    casinoGameSlug: item?.slug,
                  }}
                >
                  View All
                </Link>
              </div>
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

                <div
                  className={`bg-white md:relative absolute top-0 w-full z-50 max-w-3xl mx-auto`}
                >
                  <div className="flex bg-secondaryBackground text-white py-3 px-4 justify-between items-center border-b mb-4">
                    <h2 className="text-xl font-bold">{item.gameName}</h2>
                    <button
                      className="focus:outline-none"
                      onClick={() => {
                        setIsModalOpen(!isModalOpen);
                        setIndividualResultData(undefined);
                      }}
                    >
                      <i className="cursor-pointer fa-solid fa-xmark text-red-500 hover:text-red-400"></i>
                    </button>
                  </div>
                  {individualResultData ? (
                    <div className="my-3 w-full">
                      <div>
                        <h4 className="flex justify-end items-center text-sm font-semibold px-2">
                          Round Id:{individualResultData?.mid}
                        </h4>
                      </div>
                      <div className="grid grid-cols-1 place-items-center my-4">
                        <div className="col-span-1 w-full place-items-start relative">
                          <div className="flex gap-2 w-full items-center justify-center">
                            <div className="flex w-full items-center gap-4">
                              <div className="flex w-10 flex-col items-center justify-center gap-2">
                                <h1 className="text-black text-xs md:text-sm my-0 font-semibold uppercase">
                                  A
                                </h1>
                                <h1 className="text-black text-xs md:text-sm my-0 font-semibold uppercase">
                                  B
                                </h1>
                              </div>
                              <div className="flex w-full items-center gap-4">
                                {/* first card */}
                                <div className="">
                                  <img
                                    src={
                                      cardsData.find(
                                        (c) =>
                                          c.code ==
                                          individualResultData?.cards?.split(
                                            ","
                                          )[0]
                                      )?.image
                                    }
                                    className="h-[44px] md:h-[54px] rounded-sm img-fluid"
                                    alt={
                                      cardsData.find(
                                        (c) =>
                                          c.code ==
                                          individualResultData?.cards?.split(
                                            ","
                                          )[0]
                                      )?.name
                                    }
                                  />
                                </div>
                                {/* other cards */}
                                <div className="flex w-full flex-col gap-2">
                                  <div className="flex gap-8 text-white">
                                    <div className="w-28">
                                      <img
                                        src={
                                          cardsData.find(
                                            (c) =>
                                              c.code ==
                                              individualResultData?.cards?.split(
                                                ","
                                              )[2]
                                          )?.image
                                        }
                                        className="h-[44px] md:h-[54px] rounded-sm img-fluid"
                                        alt={
                                          cardsData.find(
                                            (c) =>
                                              c.code ==
                                              individualResultData?.cards?.split(
                                                ","
                                              )[2]
                                          )?.name
                                        }
                                      />
                                    </div>
                                    <div className="w-full flex flex-col items-center">
                                      <div className="flex gap-1 justify-start overflow-auto no-scrollbar items-center">
                                        {individualResultData?.cards
                                          ?.split(",")
                                          .slice(3, 51)
                                          .filter((_, index) => index % 2 !== 0)
                                          .map((value) => {
                                            let card;
                                            if (value != "1") {
                                              card = cardsData.find(
                                                (c) => c.code === value
                                              );
                                            } else {
                                              null;
                                            }
                                            return card ? (
                                              <img
                                                key={value}
                                                src={card.image}
                                                className="h-[44px] md:h-[54px] rounded-sm img-fluid"
                                                alt={card.name}
                                              />
                                            ) : null;
                                          })}
                                      </div>
                                    </div>
                                  </div>
                                  <div className="flex gap-8 text-white">
                                    <div className="">
                                      <img
                                        src={
                                          cardsData.find(
                                            (c) =>
                                              c.code ==
                                              individualResultData?.cards?.split(
                                                ","
                                              )[1]
                                          )?.image
                                        }
                                        className=" img-fluid"
                                        alt={
                                          cardsData.find(
                                            (c) =>
                                              c.code ==
                                              individualResultData?.cards?.split(
                                                ","
                                              )[1]
                                          )?.name
                                        }
                                      />
                                    </div>
                                    <div className="w-full flex flex-col items-center">
                                      <div className="flex gap-1 justify-start overflow-auto no-scrollbar items-center">
                                        {individualResultData?.cards
                                          ?.split(",")
                                          .slice(3, 51)
                                          .filter((_, index) => index % 2 === 0)
                                          .map((value) => {
                                            let card;
                                            if (value != "1") {
                                              card = cardsData.find(
                                                (c) => c.code === value
                                              );
                                            } else {
                                              null;
                                            }
                                            return card ? (
                                              <img
                                                key={value}
                                                src={card.image}
                                                className="h-[44px] md:h-[54px] rounded-sm img-fluid"
                                                alt={card.name}
                                              />
                                            ) : null;
                                          })}
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="flex flex-col justify-center items-center mt-4">
                            <div className="flex flex-col justify-center items-center mt-4">
                              <div className="shadow-2xl border border-1 p-4">
                                <div className="flex flex-col">
                                  <div className="text-black/60 text-md font-normal">
                                    Winner :
                                    <span className="mx-1 text-black">
                                      {individualResultData.win == "1"
                                        ? "Ander"
                                        : "Bahar"}
                                    </span>
                                  </div>
                                </div>

                                <div className="text-black/60 text-md font-normal">
                                  Suit:
                                  <span className="mx-1 text-black">
                                    {
                                      cardShapeForAndarBahar.find(
                                        (c) =>
                                          c.code ==
                                          individualResultData?.cards
                                            ?.split(",")[0]
                                            .substring(1)
                                      )?.dragonT
                                    }
                                  </span>
                                </div>
                                <div className="text-black/60 text-md font-normal">
                                  Odd/Even:
                                  <span className="mx-1 text-black">
                                    {(() => {
                                      const card = individualResultData?.cards
                                        ?.split(",")[0]
                                        ?.slice(0, -2);
                                      const cardValues = {
                                        A: 1,
                                        K: 13,
                                        Q: 12,
                                        J: 11,
                                        2: 2,
                                        3: 3,
                                        4: 4,
                                        5: 5,
                                        6: 6,
                                        7: 7,
                                        8: 8,
                                        9: 9,
                                        10: 10,
                                      };
                                      const value = cardValues[card];
                                      return value !== undefined
                                        ? value % 2 === 0
                                          ? "Even"
                                          : "Odd"
                                        : null;
                                    })()}
                                  </span>
                                </div>

                                <div className="text-black/60 text-md font-normal">
                                  Joker:
                                  <span className="mx-1 text-black">
                                    {individualResultData?.cards
                                      ?.split(",")[0]
                                      .slice(0, -2)}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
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
                <>No Results Found</>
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
                  time={remainingTime}
                  gameType="casino"
                  gameName={item?.slug}
                  item={item}
                  refetchCurrentBets={refetchCurrentBets}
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
        <div className="fixed inset-0 flex items-start justify-center z-50 md:hidden">
          <div className="absolute top-0 inset-0 bg-gray-900 opacity-50"></div>
          <div className="relative top-[-10px] w-full max-w-md mx-auto z-50">
            <CasinoMobileBetPopup
              time={remainingTime}
              gameType="casino"
              gameName={item?.slug}
              item={item}
              refetchCurrentBets={refetchCurrentBets}
              myCurrentBets={myCurrentCasinoBets}
            />
          </div>
        </div>
      </div>
      {bet && (
        <div className="md:w-[100%] md:hidden md:ms-1 h-fit flex-col">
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

export default ABJ;
