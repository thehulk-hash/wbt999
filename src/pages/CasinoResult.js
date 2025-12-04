import React, { useEffect, useState } from "react";
import DatePicker from "react-datepicker";
import Table from "../component/DataTable/Table";
import { useQuery } from "react-query";
import { useCookies } from "react-cookie";
import moment from "moment";
import { text } from "@fortawesome/fontawesome-svg-core";
import { getCasinoGamesList, getCasinoResultList } from "../helpers/casino";
import { useLocation } from "react-router-dom";
import { faTrophy } from "@fortawesome/free-solid-svg-icons";
import cardsData, {
  cardShape,
  cardShapeForAndarBahar,
} from "../assets/cards/data";
import cricketBall from "../assets/Cricket_ball.svg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import IndividualBetHistoryTable from "../component/common/IndividualBetHistoryTable";
import { getMyCasinoBetHistory } from "../helpers/betHistory";
import useFilterIndividualBetHistory from "../hook/useFilterIndividualBetHistory";
import SliderForModal from "../component/common/SliderForModal";
import {
  getAmarAkbarAnthonyGameData,
  getBollywoodTableGameData,
  getDragonGameData,
  getLuckySevenGameData,
} from "../helpers/IndividualGameDataHelper";
import ball from "../assets/balls";

const CasinoResult = () => {
  const [cookies] = useCookies(["user"]);
  const [casinoGameSlug, setCasinoGameSlug] = useState("teen20");
  const location = useLocation();
  const gameSlug = location.state?.casinoGameSlug;

  const [individualResultData, setIndividualResultData] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (gameSlug) {
      setCasinoGameSlug(gameSlug);
    }
  }, [gameSlug]);

  const [startDate, setStartDate] = useState(() => {
    const today = new Date();
    const oneMonthAgo = new Date(
      today.getFullYear(),
      today.getMonth() - 1,
      today.getDate()
    );
    return oneMonthAgo.toLocaleDateString("en-CA");
  });

  const [endDate, setEndDate] = useState(() => {
    const today = new Date();
    return today.toLocaleDateString("en-CA"); // 'en-CA' gives the format 'yyyy-MM-dd'
  });

  const handleStartDateChange = (date) => {
    setStartDate(date.toISOString().substring(0, 10));
  };

  const handleEndDateChange = (date) => {
    setEndDate(date.toISOString().substring(0, 10));
  };

  // GET ALL CASINO GAMES
  const { data: CasinoGames } = useQuery(["casinogames", { cookies }], () =>
    getCasinoGamesList(cookies)
  );

  // GET CASINO RESULT
  const { isLoading, data: casinoResult } = useQuery(
    ["casinoResults", { cookies, casinoGameSlug, startDate, endDate }],
    () =>
      getCasinoResultList({
        cookies,
        casinoGameSlug,
        startDate,
        endDate,
      }),
    {
      enabled: !!casinoGameSlug,
    }
  );

  // Fetching My Casino Bet History
  const { data: CasinoBetHistory } = useQuery(
    ["getMyCasinoBetHistory", { cookies, casinoGameSlug }],
    () => getMyCasinoBetHistory({ cookies, casinoGameSlug }),
    {
      enabled: !!casinoGameSlug,
    }
  );

  const selectHandler = (event) => {
    setCasinoGameSlug(event.target.value);
  };

  // individual bet history
  const filteredBetHistory = useFilterIndividualBetHistory(
    CasinoBetHistory,
    individualResultData
  );

  // FOR MODAL
  const resultMappings = {
    "Teenpatti Test": {
      11: "T",
      21: "L",
      31: "D",
    },
    "20-20 Teenpatti": {
      1: "A",
      3: "B",
      0: "0",
    },
    "Teenpatti onday": {
      1: "A",
      2: "B",
    },
    "One Day Poker": {
      11: "A",
      21: "B",
      0: "T",
    },
    "20-20 Poker": {
      11: "A",
      21: "B",
      0: "tie",
    },
    "Poker 6 Player": {
      16: "6",
      15: "5",
      14: "4",
      13: "3",
      12: "2",
      11: "1",
      0: "0",
    },
    "Ander Bahar": {
      0: "R",
    },
    "20-20 Dragon Tiger": {
      1: "D",
      2: "T",
      3: "tie",
    },
    "20-20 Dragon Tiger 2": {
      1: "D",
      2: "T",
      3: "tie",
    },
    "20-20 DTL": {
      1: "D",
      21: "T",
      41: "L",
    },
    "Amar Akbar Anthony": {
      1: "A",
      3: "C",
      2: "B",
    },
    "Lucky 7": {
      1: "L",
      2: "H",
      0: "T",
    },
    "Lucky7 B": {
      1: "L",
      2: "H",
      0: "T",
    },
    "Five Cricket": {
      1: "A",
      2: "I",
      0: "AB",
    },
    "Super Over": {
      1: "E",
      2: "R",
      0: "T",
    },
    "32 Card A": {
      1: "8",
      2: "9",
      3: "10",
      4: "11",
    },
    "32 Cards B": {
      1: "8",
      2: "9",
      3: "10",
      4: "11",
    },
    "Ander Bahar 2": {
      1: "A",
      2: "B",
    },
    "Bollywood Casino": {
      1: "A",
      2: "B",
      3: "C",
      4: "D",
      5: "E",
      6: "F",
    },
    Baccarat: {
      1: "P",
      2: "B",
      3: "T",
    },
    "Baccarat 2": {
      1: "P",
      2: "B",
      3: "T",
    },
    "Teenpatti open": {
      0: "R",
    },
    "Casino war": {
      0: "R",
    },
    "3 Card": {
      0: "R",
    },
    "Cricket Match 20-20": {
      1: (
        <img
          src={ball.find((v) => v.name.includes("Run 1")).ball}
          className=""
        />
      ),
      2: (
        <img
          src={ball.find((v) => v.name.includes("Run 2")).ball}
          className=""
        />
      ),
      3: (
        <img
          src={ball.find((v) => v.name.includes("Run 3")).ball}
          className=""
        />
      ),
      4: (
        <img
          src={ball.find((v) => v.name.includes("Run 4")).ball}
          className=""
        />
      ),
      5: (
        <img
          src={ball.find((v) => v.name.includes("Run 5")).ball}
          className=""
        />
      ),
      6: (
        <img
          src={ball.find((v) => v.name.includes("Run 6")).ball}
          className=""
        />
      ),
      7: (
        <img
          src={ball.find((v) => v.name.includes("Run 7")).ball}
          className=""
        />
      ),
      8: (
        <img
          src={ball.find((v) => v.name.includes("Run 8")).ball}
          className=""
        />
      ),
      9: (
        <img
          src={ball.find((v) => v.name.includes("Run 9")).ball}
          className=""
        />
      ),
      10: (
        <img
          src={ball.find((v) => v.name.includes("Run 10")).ball}
          className=""
        />
      ),
    },
    "1 Day Dragon Tiger": {
      1: "D",
      2: "T",
    },
  };

  const getResultText = (result) => {
    const gameName = casinoResult?.casinoResults[0]?.casinoGameName;
    return resultMappings[gameName]?.[result] || "";
  };

  const getCard = (player, item) => {
    if (!item?.cards) {
      return [];
    }

    const cardsArray = item.cards.split(",");
    switch (player) {
      case "Player 1":
        return [cardsArray[0], cardsArray[9], cardsArray[18]];
      case "Player 2":
        return [cardsArray[1], cardsArray[10], cardsArray[19]];
      case "Player 3":
        return [cardsArray[2], cardsArray[11], cardsArray[20]];
      case "Player 4":
        return [cardsArray[3], cardsArray[12], cardsArray[21]];
      case "Player 5":
        return [cardsArray[4], cardsArray[13], cardsArray[22]];
      case "Player 6":
        return [cardsArray[5], cardsArray[14], cardsArray[23]];
      case "Player 7":
        return [cardsArray[6], cardsArray[15], cardsArray[24]];
      case "Player 8":
        return [cardsArray[7], cardsArray[16], cardsArray[25]];
      case "card":
        return [cardsArray[8], cardsArray[17], cardsArray[26]];
      default:
        return [];
    }
  };

  //individual game data
  const AmarAkbarAnthony = getAmarAkbarAnthonyGameData(
    individualResultData?.resultData?.desc
  );
  const BollyWoodTable = getBollywoodTableGameData(
    individualResultData?.resultData?.desc
  );
  const DragonTiger = getDragonGameData(individualResultData?.resultData?.desc);
  const Lucky7 = getLuckySevenGameData(individualResultData?.resultData?.desc);

  //individual Result
  const renderGameIndividualResult = (gameName) => {
    switch (gameName) {
      case "20-20 Teenpatti":
        return (
          <div className="grid grid-cols-2 place-items-center my-4">
            <div className="col-span-1 w-full place-items-start relative  border-e">
              <h1 className="md:text-lg flex justify-center items-center text-sm uppercase font-semibold">
                Player A
              </h1>
              <div className="flex gap-2 items-center justify-center">
                {individualResultData?.resultData?.cards
                  ?.split(",")
                  ?.filter((_, index) => index % 2 === 0) // Run only for even indexes
                  ?.map((item) => (
                    <img
                      key={item} // It's a good idea to add a unique key for each mapped item
                      className="md:h-[54px] h-[34px]"
                      src={cardsData.find((v) => v.code === item)?.image}
                      alt={`Card ${item}`}
                    />
                  ))}
              </div>

              {individualResultData?.resultData?.win == "1" && (
                <div className="absolute text-success text-2xl left-2 top-1/2 animate-bounce">
                  <i className="ri-trophy-fill" color="green"></i>
                </div>
              )}
            </div>
            <div className="col-span-1 w-full place-items-start relative">
              <h1 className="md:text-lg flex justify-center items-center text-sm uppercase font-semibold">
                Player B
              </h1>
              <div className="flex gap-2 items-center justify-center">
                {individualResultData?.resultData?.cards
                  ?.split(",")
                  ?.filter((_, index) => index % 2 !== 0) // Run only for odd indexes
                  ?.map((item) => (
                    <img
                      key={item} // Adding a unique key for each mapped item
                      className="md:h-[54px] h-[34px]"
                      src={cardsData.find((v) => v.code === item)?.image}
                      alt={`Card ${item}`}
                    />
                  ))}
              </div>

              {individualResultData?.resultData?.win == "3" && (
                <div className="absolute text-success text-2xl right-2 top-1/2 animate-bounce">
                  <i className="ri-trophy-fill" color="green"></i>
                </div>
              )}
            </div>
          </div>
        );
      case "Teenpatti Test":
        return (
          <div className="grid md:grid-cols-3 grid-cols-1 gap-10 place-items-center my-4">
            <div className="col-span-1 md:border-e md:px-4 w-fit md:w-full place-items-start relative">
              <h1 className="md:text-lg flex justify-center items-center text-sm uppercase font-semibold">
                Tiger
              </h1>
              <div className="flex gap-1 items-center justify-center">
                {individualResultData?.resultData?.cards
                  ?.split(",")
                  ?.filter((_, index) => (index + 0) % 3 === 0) // Run only for indices that are multiples of 3
                  ?.map((item) => (
                    <img
                      className="md:h-[54px] h-[34px] "
                      src={cardsData.find((v) => v.code == item).image}
                    />
                  ))}
              </div>
              {individualResultData?.resultData?.win == "11" && (
                <div className="absolute text-success text-2xl -right-10 top-1/2 animate-bounce">
                  <i className="ri-trophy-fill" color="green"></i>
                </div>
              )}
            </div>
            <div className="col-span-1 md:border-e md:px-4 w-fit md:w-full place-items-start relative">
              <h1 className="md:text-lg flex justify-center items-center text-sm uppercase font-semibold">
                Lion
              </h1>
              <div className="flex gap-1 items-center justify-center">
                {individualResultData?.resultData?.cards
                  ?.split(",")
                  ?.filter((_, index) => (index + 2) % 3 === 0) // Run only for indices 1, 4, 7, etc.
                  ?.map((item) => (
                    <img
                      className="md:h-[54px] h-[34px] "
                      src={cardsData.find((v) => v.code == item).image}
                    />
                  ))}
              </div>
              {individualResultData?.resultData?.win == "21" && (
                <div className="absolute text-success text-2xl -left-10 top-1/2 animate-bounce">
                  <i className="ri-trophy-fill" color="green"></i>
                </div>
              )}
            </div>
            <div className="col-span-1 md:border-e md:px-4 w-fit md:w-full place-items-start relative">
              <h1 className="md:text-lg flex justify-center items-center text-sm uppercase font-semibold">
                Dragon
              </h1>
              <div className="flex gap-1 items-center justify-center">
                {individualResultData?.resultData?.cards
                  ?.split(",")
                  ?.filter((_, index) => (index + 1) % 3 === 0) // Run only for indices 2, 5, 8, etc.
                  ?.map((item) => (
                    <img
                      className="md:h-[54px] h-[34px] "
                      src={cardsData.find((v) => v.code == item).image}
                    />
                  ))}
              </div>
              {individualResultData?.resultData?.win == "31" && (
                <div className="absolute text-success text-2xl -left-10 top-1/2 animate-bounce">
                  <i className="ri-trophy-fill" color="green"></i>
                </div>
              )}
            </div>
          </div>
        );
      case "Teenpatti onday":
        return (
          <div className="grid grid-cols-2 place-items-center my-4">
            <div className="col-span-1 border-e w-full place-items-start relative">
              <h1 className="md:text-lg flex justify-center items-center text-sm uppercase font-semibold">
                Player A
              </h1>
              <div className="flex gap-2 items-center justify-center">
                {individualResultData?.resultData?.cards
                  ?.split(",")
                  ?.filter((_, index) => (index + 0) % 2 === 0)
                  ?.map((item) => (
                    <img
                      className="md:h-[54px] h-[34px] "
                      src={cardsData.find((v) => v.code == item).image}
                    />
                  ))}
              </div>
              {individualResultData?.resultData?.win == "1" && (
                <div className="absolute text-success text-2xl left-2 top-1/2 animate-bounce">
                  <i className="ri-trophy-fill" color="green"></i>
                </div>
              )}
            </div>
            <div className="col-span-1  w-full place-items-start relative">
              <h1 className="md:text-lg flex justify-center items-center text-sm uppercase font-semibold">
                Player B
              </h1>
              <div className="flex gap-2 items-center justify-center">
                {individualResultData?.resultData?.cards
                  ?.split(",")
                  ?.filter((_, index) => (index + 1) % 2 === 0) // Run only for indices 1, 4, 7, etc.
                  ?.map((item) => (
                    <img
                      className="md:h-[54px] h-[34px] "
                      src={cardsData.find((v) => v.code == item).image}
                    />
                  ))}
              </div>
              {individualResultData?.resultData?.win == "2" && (
                <div className="absolute text-success text-2xl right-2 top-1/2 animate-bounce">
                  <i className="ri-trophy-fill" color="green"></i>
                </div>
              )}
            </div>
          </div>
        );
      case "Teenpatti open":
        return (
          <>
            <div className="grid md:grid-cols-4 grid-cols-3 mx-2 gap-2 place-items-center my-4 p-2">
              <div className="col-span-1 w-full place-items-start relative">
                <h1 className="flex font-semibold mb-1 justify-center items-center">
                  Player 1
                </h1>
                <div className="flex justify-center items-center gap-1">
                  {getCard("Player 1", individualResultData?.resultData).map(
                    (item) => (
                      <>
                        <img
                          src={cardsData.find((v) => v.code == item)?.image}
                          className="h-8"
                        />
                        <div className="absolute text-success text-lg -left-2 top-1/2 animate-bounce">
                          {individualResultData?.resultData?.sid.includes(
                            "1"
                          ) && <i className="ri-trophy-fill" color="green"></i>}
                        </div>
                      </>
                    )
                  )}
                </div>
              </div>
              <div className="col-span-1 w-full place-items-start relative">
                <h1 className="flex font-semibold mb-1 justify-center items-center">
                  Player 2
                </h1>
                <div className="flex justify-center items-center gap-1">
                  {getCard("Player 2", individualResultData?.resultData)?.map(
                    (item) => (
                      <>
                        <img
                          src={cardsData.find((v) => v.code == item)?.image}
                          className="h-8"
                        />
                        <div className="absolute text-success text-lg -left-2 top-1/2 animate-bounce">
                          {individualResultData?.resultData?.sid.includes(
                            "2"
                          ) && <i className="ri-trophy-fill" color="green"></i>}
                        </div>
                      </>
                    )
                  )}
                </div>
              </div>
              <div className="col-span-1 w-full place-items-start relative">
                <h1 className="flex font-semibold mb-1 justify-center items-center">
                  Player 3
                </h1>
                <div className="flex justify-center items-center gap-1">
                  {getCard("Player 3", individualResultData?.resultData).map(
                    (item) => (
                      <>
                        <img
                          src={cardsData.find((v) => v.code == item)?.image}
                          className="h-8"
                        />
                        <div className="absolute text-success text-lg -left-2 top-1/2 animate-bounce">
                          {individualResultData?.resultData?.sid.includes(
                            "3"
                          ) && <i className="ri-trophy-fill" color="green"></i>}
                        </div>
                      </>
                    )
                  )}
                </div>
              </div>
              <div className="col-span-1 w-full place-items-start relative">
                <h1 className="flex font-semibold mb-1 justify-center items-center">
                  Player 4
                </h1>
                <div className="flex justify-center items-center gap-1">
                  {getCard("Player 4", individualResultData?.resultData).map(
                    (item) => (
                      <>
                        <img
                          src={cardsData.find((v) => v.code == item)?.image}
                          className="h-8"
                        />
                        <div className="absolute text-success text-lg -left-2 top-1/2 animate-bounce">
                          {individualResultData?.resultData?.sid.includes(
                            "4"
                          ) && <i className="ri-trophy-fill" color="green"></i>}
                        </div>
                      </>
                    )
                  )}
                </div>
              </div>
              <div className="col-span-1 w-full place-items-start relative">
                <h1 className="flex font-semibold mb-1 justify-center items-center">
                  Player 5
                </h1>
                <div className="flex justify-center items-center gap-1">
                  {getCard("Player 5", individualResultData?.resultData).map(
                    (item) => (
                      <>
                        <img
                          src={cardsData.find((v) => v.code == item)?.image}
                          className="h-8"
                        />
                        <div className="absolute text-success text-lg -left-2 top-1/2 animate-bounce">
                          {individualResultData?.resultData?.sid.includes(
                            "5"
                          ) && <i className="ri-trophy-fill" color="green"></i>}
                        </div>
                      </>
                    )
                  )}
                </div>
              </div>
              <div className="col-span-1 w-full place-items-start relative">
                <h1 className="flex font-semibold mb-1 justify-center items-center">
                  Player 6
                </h1>
                <div className="flex justify-center items-center gap-1">
                  {getCard("Player 6", individualResultData?.resultData).map(
                    (item) => (
                      <>
                        <img
                          src={cardsData.find((v) => v.code == item)?.image}
                          className="h-8"
                        />
                        <div className="absolute text-success text-lg -left-2 top-1/2 animate-bounce">
                          {individualResultData?.resultData?.sid.includes(
                            "6"
                          ) && <i className="ri-trophy-fill" color="green"></i>}
                        </div>
                      </>
                    )
                  )}
                </div>
              </div>
              <div className="col-span-1 w-full place-items-start relative">
                <h1 className="flex font-semibold mb-1 justify-center items-center">
                  Player 7
                </h1>
                <div className="flex justify-center items-center gap-1">
                  {getCard("Player 7", individualResultData?.resultData).map(
                    (item) => (
                      <>
                        <img
                          src={cardsData.find((v) => v.code == item)?.image}
                          className="h-8"
                        />
                        <div className="absolute text-success text-lg -left-2 top-1/2 animate-bounce">
                          {individualResultData?.resultData?.sid.includes(
                            "7"
                          ) && <i className="ri-trophy-fill" color="green"></i>}
                        </div>
                      </>
                    )
                  )}
                </div>
              </div>
              <div className="col-span-1 w-full place-items-start relative">
                <h1 className="flex font-semibold mb-1 justify-center items-center">
                  Player 8
                </h1>
                <div className="flex justify-center items-center gap-1">
                  {getCard("Player 8", individualResultData?.resultData).map(
                    (item) => (
                      <>
                        <img
                          src={cardsData.find((v) => v.code == item)?.image}
                          className="h-8"
                        />
                        <div className="absolute text-success text-lg -left-2 top-1/2 animate-bounce">
                          {individualResultData?.resultData?.sid.includes(
                            "8"
                          ) && <i className="ri-trophy-fill" color="green"></i>}
                        </div>
                      </>
                    )
                  )}
                </div>
              </div>
            </div>
            <div className="flex flex-col justify-center items-center">
              <h1 className="flex font-semibold mb-1 justify-center items-center">
                Dealer
              </h1>
              <div className="flex justify-center items-center gap-1">
                {getCard("card", individualResultData?.resultData).map(
                  (item) => (
                    <>
                      <img
                        src={cardsData.find((v) => v.code == item)?.image}
                        className="h-8"
                      />
                    </>
                  )
                )}
              </div>
            </div>
          </>
        );
      case "One Day Poker":
      case "20-20 Poker":
        return (
          <>
            <div className="grid grid-cols-2 place-items-center my-4">
              <div className="col-span-1 border-e w-full place-items-start relative">
                <h1 className="md:text-lg flex justify-center items-center text-sm uppercase font-semibold">
                  Player A
                </h1>
                <div className="flex gap-2 items-center justify-center">
                  {individualResultData?.resultData?.cards
                    ?.split(",")
                    ?.slice(0, 2)
                    ?.map((item) => (
                      <img
                        className="md:h-[54px] h-[34px] "
                        src={cardsData.find((v) => v.code == item).image}
                      />
                    ))}
                </div>
                {individualResultData?.resultData?.win == "11" && (
                  <div className="absolute text-success text-2xl left-5 top-1/2 animate-bounce">
                    <i className="ri-trophy-fill" color="green"></i>
                  </div>
                )}
              </div>
              <div className="col-span-1 w-full place-items-start relative">
                <h1 className="md:text-lg flex justify-center items-center text-sm uppercase font-semibold">
                  Player B
                </h1>
                <div className="flex gap-2 items-center justify-center">
                  {individualResultData?.resultData?.cards
                    ?.split(",")
                    ?.slice(2, 4)
                    ?.map((item) => (
                      <img
                        className="md:h-[54px] h-[34px] "
                        src={cardsData.find((v) => v.code == item).image}
                      />
                    ))}
                </div>
                {individualResultData?.resultData?.win == "21" && (
                  <div className="absolute text-success text-2xl right-5 top-1/2 animate-bounce">
                    <i className="ri-trophy-fill" color="green"></i>
                  </div>
                )}
              </div>
            </div>
            <div className="flex flex-col justify-center items-center border-t  pb-2 w-fit mx-auto place-items-start relative">
              <h1 className="md:text-lg flex justify-center items-center text-sm uppercase font-semibold">
                Table
              </h1>
              <div className="flex gap-2 items-center justify-center">
                {individualResultData?.resultData?.cards
                  ?.split(",")
                  ?.slice(4, 9)
                  ?.map((item) => (
                    <img
                      className="md:h-[54px] h-[34px] "
                      src={cardsData.find((v) => v.code == item).image}
                    />
                  ))}
              </div>
              {individualResultData?.resultData?.win == "2" && (
                <div className="absolute text-success text-2xl right-0 top-1/2 animate-bounce">
                  <i className="ri-trophy-fill" color="green"></i>
                </div>
              )}
            </div>
          </>
        );
      case "Poker 6 Player":
        return (
          <>
            <div className="flex flex-col justify-center items-center">
              <h1 className="text-base md:text-xl">Board Card</h1>
              <div className="grid grid-cols-5 mt-3">
                {individualResultData?.resultData?.cards
                  ?.split(",")
                  .slice(12, 17)
                  .map((item) => (
                    <img
                      key={item}
                      className="w-2/3"
                      src={cardsData.find((v) => v.code === item).image}
                    />
                  ))}
              </div>
            </div>
            <div className="flex justify-center items-center my-2">
              <h1 className="text-base md:text-xl ">Player Cards</h1>
            </div>
            <div className="flex md:justify-around justify-center md:gap-0 gap-6 items-center my-2">
              <div className="text-center">
                <h1 className="text-base md:text-xl">1</h1>
                <div className="grid relative grid-cols-2 mt-3 px-4 md:border-0 border-e">
                  {individualResultData?.resultData?.cards
                    ?.split(",")
                    .filter((_, index) => index === 0 || index === 6)
                    .map((item) => (
                      <img
                        key={item}
                        className="w-2/3"
                        src={cardsData.find((v) => v.code === item)?.image}
                        alt={`Card ${item}`}
                      />
                    ))}
                  {individualResultData?.resultData?.win == "11" && (
                    <div className="absolute text-success text-2xl right-2 top-1/2 animate-bounce">
                      <i className="ri-trophy-fill" color="green"></i>
                    </div>
                  )}
                </div>
              </div>
              <div className="text-center">
                <h1 className="text-base md:text-xl">6</h1>
                <div className="grid relative grid-cols-2 mt-3">
                  {individualResultData?.resultData?.cards
                    ?.split(",")
                    .filter((_, index) => index === 5 || index === 11)
                    .map((item) => (
                      <img
                        key={item}
                        className="w-2/3"
                        src={cardsData.find((v) => v.code === item).image}
                      />
                    ))}
                  {individualResultData?.resultData?.win == "16" && (
                    <div className="absolute text-success text-2xl -right-3 top-1/2 animate-bounce">
                      <i className="ri-trophy-fill" color="green"></i>
                    </div>
                  )}
                </div>
              </div>
            </div>
            <div className="flex md:justify-between mx-5 justify-center md:gap-0 gap-6 items-center my-2">
              <div className="text-center">
                <h1 className="text-base md:text-xl">2</h1>
                <div className="grid relative  grid-cols-2 px-4 mt-3 md:border-0 border-e">
                  {individualResultData?.resultData?.cards
                    ?.split(",")
                    .filter((_, index) => index === 1 || index === 7)
                    .map((item) => (
                      <img
                        key={item}
                        className="w-2/3"
                        src={cardsData.find((v) => v.code === item).image}
                      />
                    ))}
                  {individualResultData?.resultData?.win == "12" && (
                    <div className="absolute text-success text-2xl right-2  top-1/2 animate-bounce">
                      <i className="ri-trophy-fill" color="green"></i>
                    </div>
                  )}
                </div>
              </div>
              <div className="text-center">
                <h1 className="text-base md:text-xl">5</h1>
                <div className="grid relative grid-cols-2  mt-3">
                  {individualResultData?.resultData?.cards
                    ?.split(",")
                    .filter((_, index) => index === 4 || index === 10)
                    .map((item) => (
                      <img
                        key={item}
                        className="w-2/3"
                        src={cardsData.find((v) => v.code === item).image}
                      />
                    ))}
                  {individualResultData?.resultData?.win == "15" && (
                    <div className="absolute text-success text-2xl -right-3 top-1/2 animate-bounce">
                      <i className="ri-trophy-fill" color="green"></i>
                    </div>
                  )}
                </div>
              </div>
            </div>
            <div className="flex md:justify-around justify-center md:gap-0 gap-6 items-center my-2">
              <div className="text-center">
                <h1 className="text-base md:text-xl">3</h1>
                <div className="grid relative grid-cols-2 px-4 md:border-0 border-e mt-3">
                  {individualResultData?.resultData?.cards
                    ?.split(",")
                    .filter((_, index) => index === 2 || index === 8)
                    .map((item) => (
                      <img
                        key={item}
                        className="w-2/3"
                        src={cardsData.find((v) => v.code === item).image}
                      />
                    ))}
                  {individualResultData?.resultData?.win == "13" && (
                    <div className="absolute text-success text-2xl right-2 top-1/2 animate-bounce">
                      <i className="ri-trophy-fill" color="green"></i>
                    </div>
                  )}
                </div>
              </div>
              <div className="text-center">
                <h1 className="text-base md:text-xl">4</h1>
                <div className="grid relative grid-cols-2 mt-3">
                  {individualResultData?.resultData?.cards
                    ?.split(",")
                    .filter((_, index) => index === 3 || index === 9)
                    .map((item) => (
                      <img
                        key={item}
                        className="w-2/3"
                        src={cardsData.find((v) => v.code === item).image}
                      />
                    ))}
                  {individualResultData?.resultData?.win == "14" && (
                    <div className="absolute text-success text-2xl -right-3 top-1/2 animate-bounce">
                      <i className="ri-trophy-fill" color="green"></i>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </>
        );
      case "Ander Bahar":
        return (
          <div className=" max-w-[80%] mx-auto my-3">
            <div className="grid grid-cols-1 place-items-center my-4">
              <div className="col-span-1 w-full place-items-start relative">
                <h4 className=" flex justify-center mb-2 items-center text-sm font-semibold">
                  Ander
                </h4>
                <SliderForModal
                  data={individualResultData?.resultData?.cards?.split("*")[0]}
                />
                <h4 className=" flex justify-center mb-2 items-center text-sm font-semibold">
                  Bahar
                </h4>
                <SliderForModal
                  data={individualResultData?.resultData?.cards?.split("*")[1]}
                />
              </div>
            </div>
          </div>
        );
      case "Lucky 7":
      case "Lucky7 B":
        return (
          <div className="grid grid-cols-1 place-items-center my-4">
            <div className="col-span-1 w-full place-items-start relative">
              <div className="flex gap-2 items-center justify-center">
                {individualResultData?.resultData?.cards
                  ?.split(",")
                  ?.slice(0, 3)
                  ?.map((item) => (
                    <img
                      className="md:h-[54px] h-[34px] "
                      src={cardsData.find((v) => v.code == item).image}
                    />
                  ))}
              </div>

              <div className="flex flex-col justify-center items-center mt-4">
                {Lucky7 && (
                  <div className="shadow-2xl border border-1 p-4 ">
                    <div className="flex flex-col">
                      <div className="text-black/60 text-md font-normal">
                        Winner :
                        <span className="mx-1 text-black">{Lucky7.winner}</span>
                      </div>
                    </div>

                    <div className="text-black/60 text-md font-normal">
                      Odd/Even:
                      <span className="mx-1 text-black">{Lucky7.type}</span>
                    </div>
                    <div className="text-black/60 text-md font-normal">
                      Color:
                      <span className="mx-1 text-black">{Lucky7.color}</span>
                    </div>

                    <div className="text-black/60 text-md font-normal">
                      Card:
                      <span className="mx-1 text-black">{Lucky7.card}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      case "Amar Akbar Anthony":
        return (
          <div className="grid grid-cols-1 place-items-center my-4">
            <div className="col-span-1 w-full place-items-start relative">
              <div className="flex gap-2 items-center justify-center">
                {individualResultData?.resultData?.cards
                  ?.split(",")
                  ?.slice(0, 3)
                  ?.map((item) => (
                    <img
                      className="md:h-[54px] h-[34px] "
                      src={cardsData.find((v) => v.code == item).image}
                    />
                  ))}
              </div>

              <div className="flex flex-col justify-center items-center mt-4">
                {AmarAkbarAnthony && (
                  <div className="shadow-2xl border border-1 p-4 ">
                    <div className="flex flex-col">
                      <div className="text-black/60 text-md font-normal">
                        Winner :
                        <span className="mx-1 text-black">
                          {AmarAkbarAnthony.winner}
                        </span>
                      </div>
                    </div>

                    <div className="text-black/60 text-md font-normal">
                      Odd/Even:
                      <span className="mx-1 text-black">
                        {AmarAkbarAnthony.type}
                      </span>
                    </div>
                    <div className="text-black/60 text-md font-normal">
                      Color:
                      <span className="mx-1 text-black">
                        {AmarAkbarAnthony.color}
                      </span>
                    </div>
                    <div className="text-black/60 text-md font-normal">
                      Under/Over:
                      <span className="mx-1 text-black">
                        {AmarAkbarAnthony.underOver}
                      </span>
                    </div>
                    <div className="text-black/60 text-md font-normal">
                      Card:
                      <span className="mx-1 text-black">
                        {AmarAkbarAnthony.card}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      case "Bollywood Casino":
        return (
          <div className="grid grid-cols-1 place-items-center my-4">
            <div className="col-span-1 w-full place-items-start relative">
              <div className="flex gap-2 items-center justify-center">
                {individualResultData?.resultData?.cards
                  ?.split(",")
                  ?.slice(0, 3)
                  ?.map((item) => (
                    <img
                      className="md:h-[54px] h-[34px] "
                      src={cardsData.find((v) => v.code == item).image}
                    />
                  ))}
              </div>

              <div className="flex flex-col justify-center items-center mt-4">
                {BollyWoodTable && (
                  <div className="shadow-2xl border border-1 p-4 ">
                    <div className="flex flex-col">
                      <div className="text-black/60 text-md font-normal">
                        Winner :
                        <span className="mx-1 text-black">
                          {BollyWoodTable.winner}
                        </span>
                      </div>
                    </div>

                    <div className="text-black/60 text-md font-normal">
                      Odd/Even:
                      <span className="mx-1 text-black">
                        {BollyWoodTable.type}
                      </span>
                    </div>
                    <div className="text-black/60 text-md font-normal">
                      Color:
                      <span className="mx-1 text-black">
                        {BollyWoodTable.color}
                      </span>
                    </div>
                    <div className="text-black/60 text-md font-normal">
                      Dulha Dulhan/Barati:
                      <span className="mx-1 text-black">
                        {BollyWoodTable.movieType}
                      </span>
                    </div>
                    <div className="text-black/60 text-md font-normal">
                      Card:
                      <span className="mx-1 text-black">
                        {BollyWoodTable.card}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      case "Five Cricket":
      case "Super Over":
        return (
          <div className="grid grid-cols-1 place-items-center my-4">
            <div className="col-span-1 w-full place-items-start relative">
              <p className="flex justify-center items-center">
                {individualResultData?.resultData?.desc}{" "}
                <span>
                  {" "}
                  | Winner :{" "}
                  {individualResultData?.resultData?.win == "1" ? "AUS" : "IND"}
                </span>
              </p>
            </div>
          </div>
        );
      case "32 Card A":
      case "32 Cards B":
        return (
          <div className="grid grid-cols-1 place-items-center my-4">
            <div className="col-span-1 w-full place-items-start relative">
              <div className="flex flex-col gap-2 items-center justify-center">
                {individualResultData?.resultData?.cards
                  ?.split(",")
                  ?.slice(0, 4)
                  ?.map((item, index) => (
                    <div className="flex justify-center relative items-center gap-2">
                      <h1> {`Player ${index + 8} :`}</h1>

                      <img
                        className="md:h-[54px] h-[34px] "
                        src={cardsData.find((v) => v.code == item).image}
                      />

                      {getResultText(individualResultData?.resultData?.win) ==
                        index + 8 && (
                        <div className="absolute text-success text-2xl -right-10 top-1/4 animate-bounce">
                          <i className="ri-trophy-fill" color="green"></i>
                        </div>
                      )}
                    </div>
                  ))}
              </div>
            </div>
          </div>
        );
      case "Race 20":
        return (
          <>
            <div className="flex flex-col justify-center items-center gap-2">
              <div className="flex justify-evenly w-full">
                <div>
                  {cardShape.map((item) => (
                    <div key={item.code} className="flex items-center">
                      <div>
                        <img className="w-[44px]" src={item.image} />
                      </div>
                      <div className="flex relative">
                        {individualResultData?.resultData?.cards
                          ?.split(",")
                          .filter((v) => v.includes(item.code))
                          .map((filteredCard) => {
                            const card = cardsData.find(
                              (card) => card.code === filteredCard
                            );
                            if (card && card.code.includes(item.code)) {
                              card.codeRace = item.codeRace;
                            }

                            return card ? (
                              <div key={card.codeRace} className="">
                                <img
                                  className="max-h-[44px]"
                                  key={card.code}
                                  src={card.image}
                                  alt={card.code}
                                />

                                {card.codeRace ==
                                  individualResultData?.resultData?.win && (
                                  <div className="absolute text-success text-2xl top-3 -right-[75%] animate-bounce">
                                    <i
                                      className="ri-trophy-fill"
                                      color="green"
                                    ></i>
                                  </div>
                                )}
                              </div>
                            ) : null;
                          })}
                      </div>
                    </div>
                  ))}
                </div>
                <div className=" h-full text-lg font-semibold  w-fit px-3 py-1 border-blue-400 flex flex-col justify-center items-center border-2">
                  <h1>W</h1>
                  <h1>I</h1>
                  <h1>N</h1>
                  <h1>N</h1>
                  <h1>E</h1>
                  <h1>R</h1>
                </div>
              </div>
            </div>
            <p className="flex my-3 justify-center items-center font-normal text-sm">
              Result:{individualResultData?.resultData?.desc}
            </p>
          </>
        );
      case "Ander Bahar 2":
        return (
          <>
            <div className="grid grid-cols-1 place-items-center my-4 ">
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
                                individualResultData?.resultData?.cards?.split(
                                  ","
                                )[0]
                            )?.image
                          }
                          className="h-[44px] md:h-[54px] rounded-sm img-fluid"
                          alt={
                            cardsData.find(
                              (c) =>
                                c.code ==
                                individualResultData?.resultData?.cards?.split(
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
                                    individualResultData?.resultData?.cards?.split(
                                      ","
                                    )[2]
                                )?.image
                              }
                              className="h-[44px] md:h-[54px] rounded-sm img-fluid"
                              alt={
                                cardsData.find(
                                  (c) =>
                                    c.code ==
                                    individualResultData?.resultData?.cards?.split(
                                      ","
                                    )[2]
                                )?.name
                              }
                            />
                          </div>
                          <div className="w-full flex flex-col items-center">
                            <div className="flex  gap-1  justify-center overflow-auto no-scrollbar items-center">
                              {individualResultData?.resultData?.cards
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
                          <div className="w-28">
                            <img
                              src={
                                cardsData.find(
                                  (c) =>
                                    c.code ==
                                    individualResultData?.resultData?.cards?.split(
                                      ","
                                    )[1]
                                )?.image
                              }
                              className="h-[44px] md:h-[54px] rounded-sm img-fluid"
                              alt={
                                cardsData.find(
                                  (c) =>
                                    c.code ==
                                    individualResultData?.resultData?.cards?.split(
                                      ","
                                    )[1]
                                )?.name
                              }
                            />
                          </div>
                          <div className="w-full flex flex-col items-center">
                            <div className="flex justify-center gap-1    overflow-auto no-scrollbar items-center">
                              {individualResultData?.resultData?.cards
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
                    <div className="shadow-2xl border border-1 p-4 ">
                      <div className="flex flex-col">
                        <div className="text-black/60 text-md font-normal">
                          Winner :
                          <span className="mx-1 text-black">
                            {" "}
                            {individualResultData?.resultData?.win == "1"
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
                                individualResultData?.resultData?.cards
                                  ?.split(",")[0]
                                  .substring(1)
                            ).dragonT
                          }
                        </span>
                      </div>
                      <div className="text-black/60 text-md font-normal">
                        Odd/Even:
                        <span className="mx-1 text-black">
                          {(() => {
                            const card = individualResultData?.resultData?.cards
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
                          {individualResultData?.resultData?.cards
                            ?.split(",")[0]
                            .slice(0, -2)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        );
      case "Baccarat":
      case "Baccarat 2":
        return (
          <div className="grid grid-cols-2 place-items-center my-4">
            <div className="col-span-1 border-e w-full place-items-start relative">
              <h1 className="md:text-lg flex justify-center items-center text-sm uppercase font-semibold">
                Player
              </h1>
              <div className="flex gap-2 items-center justify-center">
                {individualResultData?.resultData?.cards
                  ?.split(",")
                  ?.map((item, idx) => {
                    const isTargetIndex = idx === 0 || idx === 2 || idx === 4;

                    if (isTargetIndex) {
                      return (
                        <>
                          {item == "1" ? null : (
                            <img
                              key={idx}
                              className={`md:h-[54px] h-[34px] ${
                                idx === 4 ? "rotate-90" : ""
                              }`}
                              src={
                                cardsData.find((v) => v.code === item)?.image
                              }
                              alt={`Image ${idx}`}
                            />
                          )}
                        </>
                      );
                    }
                    return null;
                  })}
              </div>
              {individualResultData?.resultData?.win == "1" && (
                <div className="absolute text-success text-2xl left-2 top-1/2 animate-bounce">
                  <i className="ri-trophy-fill" color="green"></i>
                </div>
              )}
            </div>
            <div className="col-span-1 w-full place-items-start relative">
              <h1 className="md:text-lg flex justify-center items-center text-sm uppercase font-semibold">
                Banker
              </h1>
              <div className="flex gap-2 items-center justify-center">
                {individualResultData?.resultData?.cards
                  ?.split(",")
                  ?.map((item, idx) => {
                    const isTargetIndex = idx === 1 || idx === 3 || idx === 5;

                    if (isTargetIndex) {
                      return (
                        <>
                          {item == "1" ? null : (
                            <img
                              key={idx}
                              className={`md:h-[54px] h-[34px] ${
                                idx === 5 ? "-rotate-90" : ""
                              }`}
                              src={
                                cardsData.find((v) => v.code === item)?.image
                              }
                              alt={`Image ${idx}`}
                            />
                          )}
                        </>
                      );
                    }
                    return null;
                  })}
              </div>

              {individualResultData?.resultData?.win == "2" && (
                <div className="absolute text-success text-2xl right-2 top-1/2 animate-bounce">
                  <i className="ri-trophy-fill" color="green"></i>
                </div>
              )}
            </div>
          </div>
        );
      case "Casino war":
        return (
          <>
            <div className="flex flex-col justify-center items-center">
              <h2 className="text-sm font-semibold uppercase">Dealer</h2>
              {individualResultData?.resultData?.cards
                ?.split(",")
                ?.slice(6, 7)
                ?.map((item, index) => (
                  <>
                    <img
                      key={index}
                      className="md:h-[54px] mb-4 h-[34px] "
                      src={cardsData.find((v) => v.code == item).image}
                    />
                  </>
                ))}
            </div>

            <div className="flex md:flex-row flex-col md:gap-10 gap-2 items-center justify-center">
              {individualResultData?.resultData?.cards
                ?.split(",")
                ?.slice(0, 6)
                ?.map((item, index) => (
                  <div className="flex justify-center relative items-center">
                    <div className="flex  items-center justify-center flex-col">
                      <h1 className="text-sm font-semibold uppercase">{`Player ${
                        index + 1
                      } `}</h1>

                      <img
                        className="md:h-12 w-auto mx-3 h-[34px] "
                        src={cardsData.find((v) => v.code == item).image}
                      />
                    </div>
                    {individualResultData?.resultData?.sid
                      ?.split(",")
                      .includes(String(index + 1)) && (
                      <div className="absolute text-success md:text-2xl text-xl -right-8 top-1/2 animate-bounce">
                        <i className="ri-trophy-fill" color="green"></i>
                      </div>
                    )}
                  </div>
                ))}
            </div>

            <div className="flex flex-col justify-center items-center mt-4">
              <div className="flex flex-col justify-center items-center mt-4">
                {individualResultData?.resultData?.desc
                  ?.split("*")
                  .map((item, index) => {
                    const parts = item.split("|");
                    const label = parts[0];
                    const details = parts.slice(1).join(" | ");

                    const displayLabel =
                      index === 0 ? "Result" : index === 1 ? "Dragon" : "Tiger";

                    return (
                      <p key={index}>
                        {index === 0 ? (
                          `Result: ${label}`
                        ) : (
                          <span>{displayLabel}: </span>
                        )}
                        {details}
                      </p>
                    );
                  })}
              </div>
            </div>
          </>
        );
      case "Cricket Match 20-20":
        return (
          <>
            <div className="grid grid-cols-1 place-items-center my-4">
              <div className="col-span-1 w-full place-items-start relative">
                <div className="flex flex-col justify-center items-center">
                  <img
                    className="h-[44px] mb-2"
                    src={
                      cardsData?.find(
                        (card) =>
                          card.code == individualResultData?.resultData?.cards
                      )?.image
                    }
                  />
                </div>

                <p className="flex justify-center items-center border shadow-xl w-1/2 my-3 mx-auto">
                  Run : {individualResultData?.resultData?.win}
                </p>
              </div>
            </div>
          </>
        );
      case "20-20 DTL":
        return (
          <div className="grid grid-cols-1 place-items-center my-4">
            <div className="col-span-1 w-full place-items-start relative">
              <div className="flex gap-2 items-center justify-around">
                {individualResultData?.resultData?.cards
                  ?.split(",")
                  ?.slice(0, 3)
                  ?.map((item, idx) => (
                    <>
                      <div className="flex relative ">
                        <div className="flex flex-col justify-center items-center">
                          <h2 className="font-semibold md:text-md text-sm md:mb-2 mb-1 text-black">
                            {idx == 0 ? "Dragon" : "Tiger"}
                          </h2>
                          <img
                            className="md:h-[54px] h-[34px] "
                            src={cardsData.find((v) => v.code == item).image}
                          />
                        </div>
                        {idx + 1 == individualResultData?.resultData.win && (
                          <div className="absolute text-success md:text-2xl text-xl -right-14 top-1/2 animate-bounce">
                            <i className="ri-trophy-fill" color="green"></i>
                          </div>
                        )}
                      </div>
                    </>
                  ))}
              </div>

              <div className="flex flex-col justify-center items-center mt-4">
                <p>
                  <span>{"Result"}: </span>
                  {individualResultData?.resultData?.desc}
                </p>
              </div>
            </div>
          </div>
        );
      case "20-20 Dragon Tiger 2":
      case "20-20 Dragon Tiger":
      case "1 Day Dragon Tiger":
        return (
          <div className="grid grid-cols-1 place-items-center my-4">
            <div className="col-span-1 w-full place-items-start relative">
              <div className="flex gap-2 items-center justify-around">
                {individualResultData?.resultData?.cards
                  ?.split(",")
                  ?.slice(0, 3)
                  ?.map((item, idx) => (
                    <>
                      <div className="flex relative ">
                        <div className="flex flex-col justify-center items-center">
                          <h2 className="font-semibold md:text-md text-sm md:mb-2 mb-1 text-black">
                            {idx == 0 ? "Dragon" : "Tiger"}
                          </h2>
                          <img
                            className="md:h-[54px] h-[34px] "
                            src={cardsData.find((v) => v.code == item).image}
                          />
                        </div>
                        {idx + 1 == individualResultData?.resultData.win && (
                          <div className="absolute text-success md:text-2xl text-xl -right-14 top-1/2 animate-bounce">
                            <i className="ri-trophy-fill" color="green"></i>
                          </div>
                        )}
                      </div>
                    </>
                  ))}
              </div>

              <div className="flex flex-col justify-center items-center mt-4">
                <div className="flex flex-col justify-center items-center mt-4">
                  {DragonTiger && (
                    <div className="shadow-2xl border border-1 p-4 ">
                      <div className="flex flex-col">
                        <div className="text-black/60 text-md font-normal">
                          Winner :
                          <span className="mx-1 text-black">
                            {DragonTiger.winner}
                          </span>
                        </div>

                        <div className="text-black/60 text-md font-normal">
                          Pair :
                          <span className="mx-1 text-black">
                            {DragonTiger.pair}
                          </span>
                        </div>
                      </div>

                      <div className="text-black/60 text-md font-normal">
                        Odd/Even:
                        <span className="mx-1 text-black">
                          D: {DragonTiger.dType}
                        </span>
                        |
                        <span className="mx-1 text-black">
                          T: {DragonTiger.tType}
                        </span>
                      </div>
                      <div className="text-black/60 text-md font-normal">
                        Color:
                        <span className="mx-1 text-black">
                          D: {DragonTiger.dColor}
                        </span>
                        |
                        <span className="mx-1 text-black">
                          T: {DragonTiger.tColor}
                        </span>
                      </div>
                      <div className="text-black/60 text-md font-normal">
                        Suit:
                        <span className="mx-1 text-black">
                          D: {DragonTiger.dSuit}
                        </span>
                        |
                        <span className="mx-1 text-black">
                          T: {DragonTiger.tSuit}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      case "3 Card":
        return (
          <div className="my-3 max-w-[80%]  mx-auto">
            <div className="flex gap-2 justify-center items-center my-4">
              {individualResultData?.resultData?.cards
                ?.split(",")
                .map((item) => (
                  <img
                    src={cardsData.find((c) => c.code == item)?.image}
                    className="h-[34px] md:h-[44px] rounded-sm img-fluid"
                    alt={cardsData.find((c) => c.code == item)?.name}
                  />
                ))}
            </div>
          </div>
        );

      // Add other game cases here

      default:
        return [];
    }
  };

  const columns = [
    {
      name: "Sr No.",
      selector: (row) => <p>{row.SrNo}</p>,
      width: "50px",
      style: {
        border: "0.5px solid rgb(107 114 128)",
        borderTop: "none",
        whiteSpace: "normal",
        justifyContent: "center",
      },
    },
    {
      name: <p>Round ID</p>,
      width: "110px",
      selector: (row) => <p>{row.mid}</p>,
      style: {
        border: "0.5px solid rgb(107 114 128)",
        borderTop: "none",
        whiteSpace: "normal",
        justifyContent: "center",
      },
    },
    {
      name: <p>Winner</p>,
      selector: (row) => row.winner,
      style: {
        border: "0.5px solid rgb(107 114 128)",
        borderTop: "none",
        whiteSpace: "normal",
      },
    },
  ];

  const data = casinoResult?.casinoResults?.map((data, index) => {
    return {
      SrNo: <p className="whitespace-normal">{index + 1}</p>,
      mid: (
        <p
          className="whitespace-normal"
          onClick={(e) => {
            e.preventDefault();
            setIsModalOpen(true);
            setIndividualResultData(data);
          }}
        >
          {data?.mid}
        </p>
      ),
      winner: (
        <div className="flex justify-center gap-4 text-center">
          <div
            key={index}
            onClick={(e) => {
              e.preventDefault();
              setIsModalOpen(true);
              setIndividualResultData(data);
            }}
            className={` h-6  cursor-pointer font-semibold hover:bg-green-950  ${
              data.casinoGameName == "Race 20" ? "bg-white" : "bg-green-800"
            } ${
              data?.resultData?.win == 1
                ? "text-red-500"
                : data?.resultData?.win == 0
                ? "text-white"
                : "text-yellow-400"
            }  flex justify-center items-center w-6 rounded-full`}
          >
            {data.casinoGameName == "Race 20" ? (
              <>
                <img
                  src={
                    cardShape?.find((v) => v?.codeRace == data?.resultData?.win)
                      ?.image
                  }
                  key={index}
                  onClick={(e) => {
                    e.preventDefault();
                    casinoIndividualResult(cookies, item.mid).then((res) => {
                      setIndividualResultData(res.data.data.data[0]);
                    });
                    setIsModalOpen(true);
                  }}
                  className={`h-5 object-cover border border-1 border-black cursor-pointer hover:bg-gray-300 flex justify-center items-center w-5 rounded-full`}
                />
              </>
            ) : (
              getResultText(data?.resultData?.win)
            )}
          </div>
          <span className="flex items-center justify-center">
            {"- "}
            {data.casinoGameName}
          </span>
        </div>
      ),
      updatedt: (
        <p className="whitespace-normal">{moment(data?.createdAt).format()}</p>
      ),
    };
  });

  return (
    <div className="w-full md:mr-1">
      <div>
        <h2 className="mb-4 text-xl py-2 px-4 font-semibold bg-secondaryBackground text-white">
          Casino Results
        </h2>
        <div className="">
          <div className="px-2 md:p-0 grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className=" w-full flex items-center justify-between  gap-4 ">
              <div className="w-full text-black border rounded-md flex justify-between">
                <DatePicker
                  selected={new Date(startDate)}
                  onChange={handleStartDateChange}
                  className="w-full p-2"
                  dateFormat="yyyy-MM-dd"
                  maxDate={new Date()} // Exclude all future dates
                />
                <i class="ri-calendar-todo-fill m-auto mr-2"></i>
              </div>
              <div className="w-full text-black border rounded-md flex justify-between">
                <DatePicker
                  selected={new Date(endDate)}
                  onChange={handleEndDateChange}
                  className="w-full p-2"
                  dateFormat="yyyy-MM-dd"
                  maxDate={new Date()} // Exclude all future dates
                />
                <i class="ri-calendar-todo-fill m-auto mr-2"></i>
              </div>
            </div>
            <div className="w-full">
              <select
                className="w-full h-[5vh] cursor-pointer px-3 rounded outline-none font-medium border border-zinc-400"
                onChange={selectHandler}
                value={casinoGameSlug}
              >
                <option disabled selected>
                  Select Casino Game
                </option>
                {CasinoGames?.casinoGames?.map((doc) => (
                  <option
                    key={doc?.casinogame?.slug}
                    value={doc?.casinogame?.slug}
                  >
                    {doc?.casinogame?.gameName}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* TABLE DISPLAY HERE */}
          <div className={`w-full overflow-x-scroll relative`}>
            {isLoading && (
              <div className="absolute inset-0 flex items-center justify-center z-10">
                {/* <img
                  src={cricketBall}
                  className="w-7 h-10 animate-spin m-auto"
                /> */}
              </div>
            )}
            <Table columns={columns} data={data} selectableRows={false} />
          </div>
        </div>
        {isModalOpen && (
          <div className="fixed inset-0 flex items-center justify-center z-50">
            <div
              className="absolute inset-0 bg-gray-900 opacity-50"
              onClick={() => {
                setIsModalOpen(!isModalOpen);
              }}
            ></div>

            <div className="bg-white md:relative  absolute top-0 w-full z-50  max-w-3xl mx-auto">
              <div className="flex bg-secondaryBackground text-white py-3 px-4 justify-between items-center border-b mb-4">
                <h2 className="text-xl font-bold">
                  {individualResultData?.casinoGameName}
                </h2>
                <button
                  className=" focus:outline-none"
                  onClick={() => {
                    setIsModalOpen(!isModalOpen);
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
                  {renderGameIndividualResult(
                    individualResultData?.casinoGameName
                  )}

                  {/* table */}
                  <div>
                    {!filteredBetHistory.length <= 0 && (
                      <IndividualBetHistoryTable data={filteredBetHistory} />
                    )}
                  </div>
                </div>
              ) : (
                <div className="w-full h-full flex justify-center items-center my-4">
                  {/* <img src={cricketBall} className="w-16 h-16 animate-spin" />/ */}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CasinoResult;
