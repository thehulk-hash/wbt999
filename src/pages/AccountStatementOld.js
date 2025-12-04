import React, { useEffect, useState } from "react";
import { useCookies } from "react-cookie";
import { useQuery } from "react-query";
import {
  getCasinoReport,
  getDepositWithdraw,
  getSportReport,
} from "../helpers/accountStatements";
import moment from "moment";
import cricketBall from "../assets/Cricket_ball.svg";
import { useNavigate } from "react-router-dom";
import Table from "../component/DataTable/Table";
import DatePicker from "react-datepicker";
import { getRefundReport } from "../helpers/refundStatement";

const AccountStatement = () => {
  const [cookies, setCookie, removeCookie] = useCookies(["user"]);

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

  const [activeTab, setActiveTab] = useState(false); // active tab state
  const [myData, setMyData] = useState([]); // Initialize myData as empty array

  const { isLoading, isError, isSuccess, refetch } = useQuery(
    ["account-statements", { cookies, activeTab }], // Add activeTab as a dependency
    async () => {
      let fetchData;
      switch (activeTab) {
        case "0":
          fetchData = await getDepositWithdraw(cookies);
          break;
        case "1":
          fetchData = await getSportReport(cookies);
          break;
        case "2":
          fetchData = await getCasinoReport(cookies);
          break;
        case "3":
          // For third-party casino reports, do nothing
          fetchData = { data: [] }; // Empty data
          break;
        case "4":
          // For refund reports
          fetchData = await getRefundReport(cookies);
          break;
        default:
          fetchData = []; // Set empty data for default
      }
      setMyData(fetchData?.data || []);
      return fetchData;
    },
    { enabled: !!activeTab } // Only run query if activeTab is set
  );

  const selectHandler = (event) => {
    setActiveTab(event.target.value);
  };

  // Combined Table Columns
  const columns = [
    {
      name: "Date",
      width: "110px",
      selector: (row) => <p>{row.Date}</p>,
      style: {
        border: "0.5px solid rgb(107 114 128)",
        borderTop: "none", // Set border-top to none
      },
    },
    {
      name: "S No.",
      selector: (row) => <p>{row.SrNo}</p>,
      width: "40px",
      style: {
        border: "0.5px solid rgb(107 114 128)",
        borderTop: "none", // Set border-top to none
        whiteSpace: "nowrap",
        justifyContent: "center",
      },
    },
    {
      name: <p>Refund</p>,
      width: "100px",
      selector: (row) => <p>{row.refund}</p>,
      omit: activeTab != 4,
      style: {
        border: "0.5px solid rgb(107 114 128)",
        borderTop: "none", // Set border-top to none
        whiteSpace: "normal",
      },
    },
    {
      name: <p>P/L</p>,
      width: "100px",
      selector: (row) => <p>{row.PorL}</p>,
      omit: activeTab != 1 && activeTab != 2,
      style: {
        border: "0.5px solid rgb(107 114 128)",
        borderTop: "none", // Set border-top to none
        whiteSpace: "normal",
      },
    },
    {
      name: <p>Credit</p>,
      width: "80px",
      selector: (row) => <p>{row.credit}</p>,
      omit: activeTab != 0,
      style: {
        border: "0.5px solid rgb(107 114 128)",
        borderTop: "none", // Set border-top to none
        whiteSpace: "nowrap",
      },
    },
    {
      name: <p>Debit</p>,
      width: "80px",
      selector: (row) => row.debit,
      omit: activeTab != 0,
      style: {
        border: "0.5px solid rgb(107 114 128)",
        borderTop: "none", // Set border-top to none
        whiteSpace: "nowrap",
      },
    },
    {
      name: <p>Pts</p>,
      width: "100px",
      selector: (row) => row.Pts,
      style: {
        border: "0.5px solid rgb(107 114 128)",
        borderTop: "none", // Set border-top to none
        whiteSpace: "nowrap",
      },
    },
    {
      name: <p>Narration</p>,
      // width: "180px",
      selector: (row) => row.narration,
      style: {
        border: "0.5px solid rgb(107 114 128)",
        borderTop: "none", // Set border-top to none
        whiteSpace: "nowrap",
      },
    },
  ];

  // Combined Table Data
  const data = (() => {
    let cumulativeSum = 0; // Initialize cumulative sum

    return [...myData]?.reverse()?.map((data, index) => {
      const profitOrLoss =
        data?.profitOrLoss ||
        data?.credit ||
        -data?.debit ||
        data?.refundAmount ||
        0;
      cumulativeSum += profitOrLoss; // Add profit/loss to cumulative sum

      return {
        Date: (
          <p className="whitespace-nowrap md:text-base">
            {moment(data?.createdAt).format("DD/MM hh:mm A")}
          </p>
        ),
        SrNo: (
          <p className="whitespace-normal md:text-base">
            {myData.length - index}
          </p>
        ),

        // FOR REFUND OPTION
        refund: (
          <p className="whitespace-normal text-green-600 md:text-base ml-2">
            {data?.refundAmount?.toFixed(2)
              ? `+${data.refundAmount?.toFixed(2)}`
              : "0"}
          </p>
        ),

        // FOR D/W OPTION
        credit: (
          <p className="whitespace-normal text-green-600 md:text-base ml-2">
            {data?.credit?.toFixed(2) ? `+${data.credit?.toFixed(2)}` : "0"}
          </p>
        ),

        // FOR SPORT AND CASINO OPTIONS
        PorL: (
          <p
            className={`whitespace-normal md:text-base ml-2 ${
              data?.profitOrLoss >= 0 ? "text-green-600" : "text-red-600"
            }`}
          >
            {data?.profitOrLoss?.toFixed(2)}
          </p>
        ),

        Pts: (
          <p className="whitespace-normal md:text-base ml-2">
            {cumulativeSum.toFixed(2) || "-"}
          </p>
        ),

        // FOR D/W OPTION
        debit: (
          <p className="whitespace-normal text-red-500 md:text-base ml-2">
            {data?.debit?.toFixed(2) ? `-${data.debit?.toFixed(2)}` : "0"}
          </p>
        ),

        narration: (
          <p className="whitespace-normal md:text-base ml-2">
            {data?.narration}
          </p>
        ),
      };
    });
  })().reverse();

  return (
    <div className="w-full md:mr-1 ">
      <div>
        <h2 className="mb-4 text-xl py-2 px-4 font-semibold bg-secondaryBackground text-white">
          Account Statement
        </h2>
        <div>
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

            <div className="w-full">
              <select
                className="h-[5vh] w-full cursor-pointer px-3 rounded outline-none font-medium border border-zinc-400"
                onChange={selectHandler}
              >
                <option disabled selected>
                  Select Report Type
                </option>
                <option value={"0"}>Deposite/Withdraw Reports</option>
                <option value={"4"}>Refund Reports</option>
                <option value={"1"}>Sport Report</option>
                <option value={"2"}>Casino Reports</option>
                <option value={"3"}>Third-Party Casino Reports</option>
              </select>
            </div>
          </div>

          {/* TABLE DISPLAY HERE */}
          <div className={`w-full overflow-x-scroll relative`}>
            {isLoading && (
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
      </div>
    </div>
  );
};

export default AccountStatement;
