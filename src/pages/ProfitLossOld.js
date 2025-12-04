import React, { useMemo, useState } from "react";
import DatePicker from "react-datepicker";
import Table from "../component/DataTable/Table";
import { useQuery } from "react-query";
import { useCookies } from "react-cookie";
import {
  getClientOldProfitLossReport,
  getProfitLossReport,
  getQtGamesProfitLossReport,
} from "../helpers/profitLoss";
import moment from "moment";
import { text } from "@fortawesome/fontawesome-svg-core";
import {
  getMyCasinoBetHistory,
  getMyQtGamesBetHistory,
  getMySportBetHistory,
} from "../helpers/betHistory";
import useFilterIndividualBetHistory from "../hook/useFilterIndividualBetHistory";
import IndividualBetHistoryTable from "../component/common/IndividualBetHistoryTable";
import cricketBall from "../assets/Cricket_ball.svg";
import { getDepositWithdraw } from "../helpers/accountStatements";
import { getRefundReport } from "../helpers/refundStatement";
import IntCasinoIndividualBetHistoryTable from "../component/common/IntCasinoIndividualBetHistoryTable";

const ProfitLoss = () => {
  const [cookies, setCookie, removeCookie] = useCookies(["user"]);

  const [mid, setMid] = useState(null);

  const [eventId, setEventId] = useState(null);

  const [gameId, setGameId] = useState(null);

  const [docId, setDocId] = useState(null);

  const [isModalOpen, setIsModalOpen] = useState(false);

  // Date Filter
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

  //get deposit/withdraw reports
  const { isLoading: isLoadingDepositWithdraw, data: depositWithdrawReport } =
    useQuery(
      ["account-statements", { cookies, startDate, endDate }],
      () => getDepositWithdraw(cookies),
      { enabled: !!cookies }
    );

  //get profit/loss reports
  const { isLoading: isLoadingProfitLoss, data: myProfitLossReport } = useQuery(
    ["profitLossReport", { cookies, startDate, endDate }],
    () => getProfitLossReport({ cookies, startDate, endDate }),
    { enabled: !!cookies }
  );

  //get Int. Casino profit/loss reports
  const {
    isLoading: isLoadingQtGamesProfitLoss,
    data: myQtGamesProfitLossReport,
  } = useQuery(
    ["qtGamesProfitLossReport", { cookies, startDate, endDate }],
    () => getQtGamesProfitLossReport({ cookies, startDate, endDate }),
    { enabled: !!cookies }
  );

  //get refund reports
  const { isLoading: isLoadingRefund, data: myRefundReport } = useQuery(
    ["refundReport", { cookies, startDate, endDate }],
    () => getRefundReport(cookies),
    { enabled: !!cookies }
  );

  //get old profit/loss reports
  const { isLoading: isLoadingOldProfitLossReport, data: oldProfitLossReport } =
    useQuery(
      ["oldProfitLoss", { cookies }],
      () => getClientOldProfitLossReport({ cookies }),
      { enabled: !!cookies }
    );

  // Combined data for profit/loss and deposit/withdraw
  const combinedData = useMemo(() => {
    if (
      !depositWithdrawReport ||
      !myProfitLossReport ||
      !myQtGamesProfitLossReport ||
      !oldProfitLossReport ||
      !myRefundReport
    )
      return [];

    const mergedData = [
      ...depositWithdrawReport?.data,
      ...myProfitLossReport?.data,
      ...myQtGamesProfitLossReport?.data,
      ...[oldProfitLossReport?.data?.[0]],
      ...myRefundReport?.data,
    ];

    return mergedData.sort(
      (a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)
    );
  }, [
    depositWithdrawReport?.data,
    myProfitLossReport?.data,
    myQtGamesProfitLossReport?.data,
    oldProfitLossReport?.data,
    myRefundReport?.data,
  ]);

  // Fetching Casino Bet History
  const { data: CasinoBetHistory, refetch: refetchCasinoBetHistory } = useQuery(
    ["getMyCasinoBetHistory", { cookies, mid }],
    ({ queryKey }) => {
      const [, { cookies, mid }] = queryKey;
      return getMyCasinoBetHistory({ cookies, mid });
    },
    {
      enabled: !!mid,
    }
  );

  // Fetching Casino Bet History
  const { data: SportBetHistory, refetch: refetchSportBetHistory } = useQuery(
    ["getMySportBetHistory", { cookies, eventId }],
    ({ queryKey }) => {
      const [, { cookies, eventId }] = queryKey;
      return getMySportBetHistory({ cookies, eventId });
    },
    {
      enabled: !!eventId,
    }
  );

  // Fetching Int.Casino Bet History
  const { data: qtGamesBetHistory, refetch: refetchQtGamesBetHistory } =
    useQuery(
      ["getMyQtGamesBetHistory", { cookies, gameId }],
      ({ queryKey }) => {
        const [, { cookies, gameId }] = queryKey;
        return getMyQtGamesBetHistory({ cookies, gameId });
      },
      {
        enabled: !!gameId,
      }
    );

  // Combined Table Columns
  const columns = [
    {
      name: "Date",
      width: "110px",
      selector: (row) => <p>{row.Date}</p>,
      style: {
        border: "0.5px solid rgb(107 114 128)",
        borderTop: "none", // Set border-top to none
        textAlign: "center",
      },
    },
    {
      name: "S No.",
      selector: (row) => <p>{row.SrNo}</p>,
      width: "40px",
      style: {
        border: "0.5px solid rgb(107 114 128)",
        borderTop: "none", // Set border-top to none
        whiteSpace: "normal",
        justifyContent: "center",
        textAlign: "center", // Ensure it's aligned to the center
      },
    },
    {
      name: <p>Cr/Dr</p>,
      width: "100px",
      selector: (row) => <p>{row.PorL}</p>,
      style: {
        border: "0.5px solid rgb(107 114 128)",
        borderTop: "none", // Set border-top to none
        whiteSpace: "normal",
        textAlign: "center", // Ensure text is centered
      },
    },
    {
      name: <p>Pts</p>,
      width: "100px",
      selector: (row) => row.Pts,
      style: {
        border: "0.5px solid rgb(107 114 128)",
        borderTop: "none", // Set border-top to none
        whiteSpace: "normal",
        textAlign: "center", // Ensure text is centered
      },
    },
    {
      name: <p>Narration</p>,
      selector: (row) => row.narration,
      style: {
        border: "0.5px solid rgb(107 114 128)",
        borderTop: "none", // Set border-top to none
        whiteSpace: "normal",
        textAlign: "left", // Align text to the left for narration
        paddingLeft: "5px", // Optional: add padding for better readability
      },
    },
  ];

  // Combined Table Data
  const data = (() => {
    let cumulativeSum = 0; // Initialize cumulative sum

    return [...combinedData]?.reverse()?.map((data, index) => {
      const profitOrLoss =
        data?.sportType == "casino" ||
        data?.sportType == "Int_Casino" ||
        data?.sportType == "cricket" ||
        data?.sportType == "tennis" ||
        data?.sportType == "soccer" ||
        data?.sportType == "football"
          ? data?.profitOrLoss
          : data?.__type == "withdrawrequest"
          ? -data?.amount
          : data?.__type == "chips"
          ? data?.credit || -data?.debit
          : data?.refundAmount || data?.userPts || 0;
      cumulativeSum += profitOrLoss; // Add profit/loss to cumulative sum

      const handleClick = () => {
        if (data?.sportType === "casino") {
          setMid(data?.mid);
          setEventId(null);
          setDocId(data?._id);
          setIsModalOpen(true);
        } else if (data?.sportType === "Int_Casino") {
          // For Int_Casino  --------------------------------------------
          setGameId(data?.gameId);
          setEventId(null);
          setMid(null);
          setDocId(data?._id);
          setIsModalOpen(true);
        } else if (
          data?.sportType === "cricket" ||
          data?.sportType === "football" ||
          data?.sportType === "tennis" ||
          data?.sportType === "football"
        ) {
          setEventId(data?.eventId);
          setMid(null);
          setDocId(data?._id);
          setIsModalOpen(true);
        }
      };

      return {
        Date: (
          <p className="whitespace-nowrap md:text-base">
            {moment(data?.updatedAt).format("DD/MM hh:mm A")}
          </p>
        ),
        SrNo: (
          <p className="whitespace-normal md:text-lg">
            {combinedData?.length - index}
          </p>
        ),
        PorL: (
          <p
            className={`whitespace-normal md:text-base ml-2 text-gray-800 ${
              profitOrLoss >= 0 ? "text-green-600" : "text-red-600"
            }`}
            onClick={handleClick}
          >
            {profitOrLoss.toFixed(2)}
          </p>
        ),
        Pts: (
          <p
            className="whitespace-normal md:text-base ml-2"
            onClick={handleClick}
          >
            {cumulativeSum.toFixed(2)}
          </p>
        ),
        narration: (
          <p
            onClick={handleClick}
            className="whitespace-normal font-medium md:text-base ml-2 flex flex-col" // text-left instead of text-center
          >
            <span className="font-bold select-text">{data?.narration}</span>
          </p>
        ),
      };
    });
  })().reverse();

  return (
    <div className="w-full md:mr-1">
      <div>
        <h2 className="mb-4 text-xl py-2 px-4 font-semibold bg-secondaryBackground text-white">
          Profit/Loss
        </h2>

        <div className="">
          <div className="px-2 md:p-0 grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className=" w-full flex items-center justify-between  gap-4 ">
              <div className="w-full text-black border rounded-md flex justify-between">
                <DatePicker
                  selected={startDate}
                  onChange={(date) => setStartDate(date)}
                  className="w-full p-2"
                  dateFormat="yyyy-MM-dd"
                  maxDate={new Date()} // Exclude all future dates
                />
                <i class="ri-calendar-todo-fill m-auto mr-2"></i>
              </div>
              <div className="w-full text-black border rounded-md flex justify-between">
                <DatePicker
                  selected={endDate}
                  onChange={(date) => setEndDate(date)}
                  className="w-full p-2"
                  dateFormat="yyyy-MM-dd"
                  maxDate={new Date()} // Exclude all future dates
                />
                <i class="ri-calendar-todo-fill m-auto mr-2"></i>
              </div>
            </div>
          </div>

          {/* TABLE DISPLAY HERE */}
          <div className={`w-full overflow-x-scroll relative`}>
            {(isLoadingProfitLoss ||
              isLoadingDepositWithdraw ||
              isLoadingRefund) && (
              <div className="absolute inset-0 flex items-center justify-center z-10">
                <img
                  src=""
                  className="w-7 h-10 animate-spin m-auto"
                />
              </div>
            )}
            <Table columns={columns} data={data} selectableRows={false} />
          </div>
        </div>

        {/* Modal dialog */}
        {isModalOpen && (
          <div className="fixed inset-0 flex items-center justify-center z-50">
            <div
              className="absolute inset-0 bg-gray-900 opacity-50"
              onClick={() => {
                setIsModalOpen(!isModalOpen);
                setMid(null);
                setEventId(null);
                setDocId(null);
              }}
            ></div>

            <div className="bg-white md:relative  absolute top-0 w-full z-50  max-w-3xl md:max-w-4xl mx-auto">
              <div className="flex bg-secondaryBackground text-white py-3 px-4 justify-between items-center border-b mb-4">
                {mid != null
                  ? CasinoBetHistory?.betsHistory?.length > 0 && (
                      <h2 className="text-xl font-bold">
                        {
                          CasinoBetHistory?.betsHistory?.[0]?.currentBet
                            ?.eventName
                        }
                      </h2>
                    )
                  : eventId != null
                  ? SportBetHistory?.betsHistory?.length > 0 && (
                      <h2 className="text-xl font-bold">
                        {
                          SportBetHistory?.betsHistory?.[0]?.currentBet
                            ?.eventName
                        }
                      </h2>
                    )
                  : gameId != null
                  ? qtGamesBetHistory?.betsHistory?.length > 0 && (
                      <h2 className="text-xl font-bold">
                        {qtGamesBetHistory?.betsHistory?.[0]?.payload?.gameId}
                      </h2>
                    )
                  : null}
                <button
                  className=" focus:outline-none"
                  onClick={() => {
                    setIsModalOpen(!isModalOpen);
                    setMid(null);
                    setEventId(null);
                    setGameId(null);
                    setDocId(null);
                  }}
                >
                  <i className="cursor-pointer fa-solid fa-xmark text-red-500 hover:text-red-400"></i>
                </button>
              </div>
              {mid != null ? (
                CasinoBetHistory?.betsHistory?.length > 0 ? (
                  <div className="my-1 w-full ">
                    <div>
                      <h4 className=" flex justify-end items-center text-sm font-semibold px-2">
                        Round Id: #{mid}
                      </h4>
                    </div>
                    {/* table */}
                    <div>
                      <IndividualBetHistoryTable
                        data={CasinoBetHistory?.betsHistory?.filter(
                          (doc) => doc?._id?.toString() == docId?.toString()
                        )}
                      />
                    </div>
                  </div>
                ) : (
                  <div className="w-full h-full flex justify-center items-center my-4">
                    No Records Found
                  </div>
                )
              ) : eventId != null ? (
                SportBetHistory?.betsHistory?.length > 0 ? (
                  <div className="my-1 w-full ">
                    <div>
                      <h4 className=" flex justify-end items-center text-sm font-semibold px-2">
                        Event Id: #{eventId}
                      </h4>
                    </div>
                    {/* table */}
                    <div>
                      <IndividualBetHistoryTable
                        data={SportBetHistory?.betsHistory?.filter(
                          (doc) => doc?._id?.toString() == docId?.toString()
                        )}
                      />
                    </div>
                  </div>
                ) : (
                  <div className="w-full h-full flex justify-center items-center my-4">
                    <img src={cricketBall} className="w-16 h-16 animate-spin" />
                  </div>
                )
              ) : gameId != null ? (
                qtGamesBetHistory?.betsHistory?.length > 0 ? (
                  <div className="my-1 w-full ">
                    <div>
                      <h4 className=" flex justify-end items-center text-sm font-semibold px-2">
                        Game Id: #{gameId}
                      </h4>
                    </div>
                    {/* table */}
                    <div>
                      <IntCasinoIndividualBetHistoryTable
                        data={qtGamesBetHistory?.betsHistory?.filter(
                          (doc) => doc?._id?.toString() == docId?.toString()
                        )}
                      />
                    </div>
                  </div>
                ) : (
                  <div className="w-full h-full flex justify-center items-center my-4">
                    <img src={cricketBall} className="w-16 h-16 animate-spin" />
                  </div>
                )
              ) : null}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfitLoss;
