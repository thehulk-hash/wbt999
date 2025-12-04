import React, { useState } from "react";
import { useQuery } from "react-query";
import {
  getMyCurrentBets,
  getMyCurrentCasinoBets,
} from "../helpers/currentBet";
import { useCookies } from "react-cookie";
import cricketBall from "../assets/Cricket_ball.svg";
import moment from "moment";
import Table from "../component/DataTable/Table";

const CurrentBet = () => {
  const [cookies] = useCookies(["user"]);
  const [activeTab, setActiveTab] = useState(false);
  const [myData, setMyData] = useState([]); // Initialize myData as empty array

  const { isLoading, isError, isSuccess, refetch } = useQuery(
    ["myCurrentBets", { cookies, activeTab }], // Add activeTab as a dependency
    async () => {
      let fetchData;
      switch (activeTab) {
        case "sports":
          fetchData = await getMyCurrentBets({ cookies, eventId: "" });
          setMyData(fetchData?.currentBets);
          break;
        case "casino":
          fetchData = await getMyCurrentCasinoBets({
            cookies,
            casinoGameName: "",
          });
          setMyData(fetchData?.currentCasinoBets);
          break;
        default:
          fetchData = []; // Set empty data for default
      }
      return fetchData;
    },
    { enabled: !!activeTab } // Only run query if activeTab is set
  );

  const selectHandler = (event) => {
    setActiveTab(event.target.value);
  };

  const columns = [
    {
      name: <p>Event</p>,
      selector: (row) => <p>{row.eventName}</p>,
      style: {
        border: "0.5px solid rgb(107 114 128)",
        borderTop: "none",
        whiteSpace: "normal",
      },
    },
    {
      name: <p>Bet</p>,
      selector: (row) => row.narration,
      style: {
        border: "0.5px solid rgb(107 114 128)",
        borderTop: "none",
        whiteSpace: "normal",
      },
    },
    {
      name: <p>Position</p>,
      width: "60px",
      selector: (row) => <p>{row.betPosition}</p>,
      style: {
        border: "0.5px solid rgb(107 114 128)",
        borderTop: "none",
        whiteSpace: "nowrap",
      },
    },
    {
      name: <p>Odds</p>,
      width: "60px",
      selector: (row) => <p>{row.matchOdd}</p>,
      style: {
        border: "0.5px solid rgb(107 114 128)",
        borderTop: "none",
        whiteSpace: "nowrap",
      },
    },
    {
      name: <p>Stake</p>,
      width: "80px",
      selector: (row) => row.amount,
      style: {
        border: "0.5px solid rgb(107 114 128)",
        borderTop: "none",
        whiteSpace: "nowrap",
      },
    },
    {
      name: <p>Place Date</p>,
      selector: (row) => row.placeDate,
      style: {
        border: "0.5px solid rgb(107 114 128)",
        borderTop: "none",
        whiteSpace: "nowrap",
      },
    },
    {
      name: <p>Bet Color</p>,
      selector: (row) => row.betColor,
      omit: true, // This should hide the column
    },
  ];

  const data = myData?.map((data, index) => {
    return {
      eventName: (
        <p className="whitespace-normal md:text-lg text-center ml-2">
          {data?.currentBet?.eventName}
        </p>
      ),
      narration: (
        <p className="whitespace-normal md:text-lg  ml-2">
          {data?.currentBet?.betName}
        </p>
      ),
      betPosition: (
        <p className="whitespace-normal md:text-lg  ml-2">
          {data?.currentBet?.oddCategory}
        </p>
      ),
      matchOdd: (
        <p className="whitespace-normal md:text-lg">
          {data?.currentBet?.matchOdd}
        </p>
      ),
      amount: (
        <p className="whitespace-normal md:text-lg">
          {Number(data?.currentBet?.stake)?.toFixed(2)}
        </p>
      ),
      placeDate: (
        <p className="whitespace-normal md:text-lg">
          {moment(data?.createdAt).format("DD/MM hh:mm A")}
        </p>
      ),
      betColor: data?.currentBet?.boxColor,
    };
  });

  return (
    <div className="w-full md:mr-1">
      <div>
        <h2 className="mb-4 text-xl py-2 px-4 font-semibold bg-secondaryBackground text-white">
          Current Bets
        </h2>
        <div className="p-2">
          <div className="w-full flex flex-col md:flex-row gap-4 justify-between px-2">
            <div>
              <select
                onChange={selectHandler}
                className="w-full h-[5vh] cursor-pointer px-3 rounded outline-none font-medium border border-zinc-400"
              >
                <option disabled selected>
                  Select Report Type
                </option>
                <option value="sports">Sports</option>
                <option value="casino">Casino</option>
              </select>
            </div>
            <div className="flex items-center gap-4 justify-between">
              <span className=" ">
                Total Bets: <span>{myData?.length}</span>
              </span>
              <span className=" ">
                Total Amount:
                <span>
                  {myData?.reduce((a, b) => a + Number(b.currentBet.stake), 0)}
                </span>
              </span>
            </div>
          </div>

          {/* TABLE DISPLAY HERE */}
          <div className={`w-full overflow-x-scroll relative`}>
            {isLoading && (
              <div className="absolute inset-0 flex items-center justify-center z-10">
                <img
                  src={cricketBall}
                  className="w-7 h-10 animate-spin m-auto"
                />
              </div>
            )}
            <Table columns={columns} data={data} selectableRows={false} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CurrentBet;
