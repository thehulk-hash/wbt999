import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useCookies } from "react-cookie";
import DepositInfoBox from "../component/DepositInfoBox";
import { useQuery } from "react-query";
import { getMyAssignedPaymentGateways } from "../helpers/paymentGateway";
import { getMyDepositRequests } from "../helpers/request";
import moment from "moment";
import WhatsAppChatBot from "../whatsapp/whastappChatBot";
import Table from "../component/DataTable/Table";
import { decodedTokenData, signout } from "../helpers/auth";
import useWhiteListData from "../hook/useWhiteListData";

const Deposit = () => {
  const [secondPage, setSecondPage] = useState(false);
  const [amount, setAmount] = useState();
  const [displayMenu, setDisplayMenu] = useState(false);
  const [cookies, setCookie, removeCookie] = useCookies(["user"]);

  // Decode token safely
  const { userId } = cookies.user ? decodedTokenData(cookies) || {} : {};

  // Custom hook for white list data
  const { baseUrl, whiteListData, isLoading, error } = useWhiteListData();

  const closeRef = useRef();

  const navigate = useNavigate();

  const PageHandler = () => {
    if (amount) {
      setSecondPage(true);
    } else {
      toast.warn("Amount field is required");
    }
  };

  // SHOW ACTIVE TAB STATE
  const [activeTab, setActiveTab] = useState(0); // Initial active tab index

  // CHANGE ACTIVE TAB STATE HANDLER
  const handleClick = (index) => {
    setActiveTab(index);
  };

  // GET ASSIGNED PAYMENT GATEWAYS
  const { data: data1 } = useQuery(
    ["assignedpaymentgateways", { cookies }],
    () => getMyAssignedPaymentGateways(cookies)
  );

  // ALL DEPOSIT REQUESTS API
  const {
    isLoading: isLoadingDepositReqs,
    data: data2,
    refetch: refetchRequests,
  } = useQuery(["mydepositrequest", { cookies }], () =>
    getMyDepositRequests(cookies)
  );

  // HANDLE DEPOSIT REQUESTS ERROR
  if (
    data1?.error === "Token has expired" ||
    data1?.error === "Invalid token"
  ) {
    signout(userId, removeCookie, () => {
      navigate("/sign-in");
      return null;
    });
  }

  // HANDLE PAYMENT GATEWAYS PAGES
  const tabs =
    data1?.paymentGateway?.map((item) => {
      return {
        title: item?.gatewayMethod,
        img: item?.gatewayImage,
        mobileNumber: item?.gatewayDetails?.["Whatsapp Number"],
        content: (
          <DepositInfoBox
            item={item}
            amount={amount}
            refetch={refetchRequests}
          />
        ),
      };
    }) || [];

  // SHOW PAYMENT PROOF POPUP STATE
  const [showQrCode, setShowQrCode] = useState(false);

  // SHOW IMAGE POPUP STATE
  const [popupImage, setPopupImage] = useState(false);

  const transactionTable = () => {
    // Table Columns
    const columns = [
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
        name: "Ref No.",
        width: "130px",
        selector: (row) => <p>{row.refNo}</p>,
        style: {
          border: "0.5px solid rgb(107 114 128)",
          borderTop: "none", // Set border-top to none
          whiteSpace: "nowrap",
          justifyContent: "left",
          textAlign: "left",
        },
      },
      {
        name: "Amount(₹)",
        selector: (row) => <p>{row.amount}</p>,
        style: {
          border: "0.5px solid rgb(107 114 128)",
          borderTop: "none", // Set border-top to none
        },
      },
      {
        name: "Date",
        width: "140px",
        selector: (row) => <p>{row.date}</p>,
        style: {
          border: "0.5px solid rgb(107 114 128)",
          borderTop: "none", // Set border-top to none
          whiteSpace: "nowrap",
        },
      },
      {
        name: "Slip",
        selector: (row) => row.slip,
        style: {
          border: "0.5px solid rgb(107 114 128)",
          borderTop: "none", // Set border-top to none
          whiteSpace: "nowrap",
        },
      },
    ];

    // Table Data
    const data = data2?.depositRequests?.map((data, index) => {
      return {
        SrNo: (
          <p className="whitespace-normal h-[5vh] md:text-lg text-center">
            {index + 1}
          </p>
        ),
        refNo: (
          <p className="text-left h-[5vh] md:[7vh] md:text-lg  ml-2">
            {data?.transactionNo}
          </p>
        ),
        amount: (
          <p className="h-[5vh] md:[7vh] md:text-lg ml-2">
            {data?.amount} -{" "}
            {data?.status === "Approved"
              ? "✅"
              : data?.status === "Pending"
              ? "⏳"
              : "❌"}
          </p>
        ),
        date: (
          <p className="h-[5vh] md:h[7vh] md:text-lg ml-2">
            {moment(data?.updatedAt).format("DD/MM hh:mm A")}
          </p>
        ),
        slip: (
          <p className="whitespace-normal h-[7vh] md:text-lg ml-2 mt-2">
            <img
              onClick={() => {
                return (
                  setShowQrCode(!showQrCode), setPopupImage(data?.paymentProof)
                );
              }}
              className="w-10 h-10 mx-auto cursor-pointer"
              // src={import.meta.env.VITE_SERVER_URL + "/" + data?.paymentProof}
              src={`https://${import.meta.env.VITE_S3_BUCKET_NAME}.s3.${
                import.meta.env.VITE_AWS_REGION
              }.amazonaws.com/${data?.paymentProof}`}
              alt="proof"
            />
          </p>
        ),
      };
    });

    return (
      <div className="overflow-scroll h-fit">
        <Table
          columns={columns}
          data={isLoadingDepositReqs ? [] : data}
          selectableRows={false}
        />
      </div>
    );
  };

  return (
    <div className="bg-slate-100 min-h-screen w-full ">
      {secondPage ? (
        <div className="w-full p-4 gap-4 flex flex-col md:flex-row">
          <div className="w-full md:w-[60%]">
            <div className="flex flex-col rounded-md">
              <ul className="flex space-x-2 bg-white shadow-md p-4 rounded-t-md flex-nowrap overflow-scroll">
                {tabs?.length > 0 ? (
                  tabs?.map((tab, index) =>
                    tab.title.includes("WHATSAPP") ? (
                      <li
                        key={index}
                        className={`flex flex-col items-center py-2 px-6 rounded-xl border cursor-pointer  ${
                          activeTab === index
                            ? "bg-blue-950 text-white"
                            : "text-gray-600"
                        }`}
                      >
                        <a
                          href={`https://wa.me/91${tab?.mobileNumber}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-center"
                        >
                          <button>{tab?.title}</button>
                          <img
                            // src={
                            //   import.meta.env.VITE_SERVER_URL + "/" + tab?.img
                            // }
                            src={`https://${
                              import.meta.env.VITE_S3_BUCKET_NAME
                            }.s3.${
                              import.meta.env.VITE_AWS_REGION
                            }.amazonaws.com/${tab?.img}`}
                            className="w-[25px] h-[25px] m-auto"
                            alt="whatsapp"
                          />
                        </a>
                      </li>
                    ) : (
                      <li
                        key={index}
                        className={`flex flex-col items-center py-2 px-6 rounded-xl border cursor-pointer  ${
                          activeTab === index
                            ? "bg-blue-950 text-white"
                            : "text-gray-600"
                        }`}
                        onClick={() => handleClick(index)}
                      >
                        <button>{tab?.title}</button>
                        <img
                          // src={import.meta.env.VITE_SERVER_URL + "/" + tab?.img}
                          src={`https://${
                            import.meta.env.VITE_S3_BUCKET_NAME
                          }.s3.${
                            import.meta.env.VITE_AWS_REGION
                          }.amazonaws.com/${tab?.img}`}
                          className="w-[25px] h-[25px]"
                        />
                      </li>
                    )
                  )
                ) : (
                  <div className="m-auto font-bold">
                    <i class="fa fa-hourglass-half"></i> No Merchants Available
                  </div>
                )}
              </ul>
              {tabs?.length > 0 && (
                <div className="p-4 rounded-b-md my-4 bg-white w-full shadow-md">
                  {tabs[activeTab]?.content}
                </div>
              )}
            </div>

            <div className="w-full">
              <div className="bg-white p-6 pb-10 shadow-md rounded-md my-4">
                <ol className="text-red-500 text-[10px] sm:text-base flex flex-col gap-2">
                  <li>
                    1. Deposit money only in the below available accounts to get
                    the fastest credits and avoid possible delays.
                  </li>
                  <li>
                    2. Deposits made 45 minutes after the account removal from
                    the site are valid & will be added to their wallets.
                  </li>
                  <li>
                    3. Site is not responsible for money deposited to Old,
                    Inactive or Closed accounts.
                  </li>
                  <li>
                    4. After deposit, add your UTR and amount to receive
                    balance.
                  </li>
                  <li>
                    5. NEFT receiving time varies from 40 minutes to 2 hours.
                  </li>
                  <li>
                    6. In case of account modification: payment valid for 1 hour
                    after changing account details in deposit page
                  </li>
                </ol>
              </div>
            </div>
          </div>
          <div className="w-px h-auto md:block hidden border-black border-dashed border-l"></div>

          {transactionTable()}
        </div>
      ) : (
        <div className="w-full px-2 py-2 md:px-4 flex flex-col md:flex-row justify-between  md:gap-4 min-h-screen">
          <div className="w-full md:w-[60%]">
            <div className=" bg-white p-4 md:p-6 shadow-md rounded-md">
              <div className="w-auto md:w-full">
                <h1 className="text-xl mb-2">
                  Deposit Funds{" "}
                  <i class="ri-money-rupee-circle-fill text-2xl text-green-600"></i>
                </h1>
                <div className="w-full border rounded-md flex">
                  <input
                    type="text"
                    className="focus:outline-none p-2 md:p-3 md:w-[100%] h-full "
                    placeholder="eg:- 1500"
                    value={amount}
                    required
                    onChange={(event) => {
                      // Strip out non-numeric characters
                      const numericValue = event.target.value.replace(
                        /[^0-9]/g,
                        ""
                      );
                      setAmount(numericValue);
                    }}
                    inputMode="numeric"
                    pattern="[0-9]*"
                    // min={0}
                  />
                  <button
                    className="h-full p-2 md:p-3 bg-[#008000] hover:bg-[#1b7a20] px-5 rounded-r-md  text-white w-[50%]"
                    onClick={PageHandler}
                  >
                    Deposit
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 pb-10 shadow-md rounded-md my-9">
              <ol className="text-red-500 text-[12px] sm:text-base flex flex-col gap-2">
                <li>
                  1. Deposit money only in the below available accounts to get
                  the fastest credits and avoid possible delays.
                </li>
                <li>
                  2. Deposits made 45 minutes after the account removal from the
                  site are valid & will be added to their wallets.
                </li>
                <li>
                  3. Site is not responsible for money deposited to Old,
                  Inactive or Closed accounts.
                </li>
                <li>
                  4. After deposit, add your UTR and amount to receive balance.
                </li>
                <li>
                  5. NEFT receiving time varies from 40 minutes to 2 hours.
                </li>
                <li>
                  6. In case of account modification: payment valid for 1 hour
                  after changing account details in deposit page
                </li>
              </ol>
            </div>
          </div>

          <div className="w-px h-auto md:block hidden border-black border-dashed border-l"></div>

          {transactionTable()}
        </div>
      )}

      {/* Popup Show/hide  */}
      {showQrCode && (
        <div className="fixed top-0 left-0 bg-black md:w-full z-50 h-full bg-opacity-60 md:bg-opacity-80 w-full">
          <div className="w-[90%] m-auto md:h-fit md:mx-auto">
            <div className="w-full h-full" id="passwordModal">
              <div className="w-full flex justify-center items-center">
                <div className="w-full md:w-1/3">
                  <form>
                    <div className="w-full  py-2 px-4 bg-primaryBackground text-xl font-bold text-white flex justify-between items-center">
                      <h3>PAYMENT PROOF</h3>
                      <i
                        onClick={() => setShowQrCode(!showQrCode)}
                        className="cursor-pointer fa-solid fa-xmark"
                      ></i>
                    </div>

                    <div className="w-full bg-white p-4">
                      <img
                        src={`https://${
                          import.meta.env.VITE_S3_BUCKET_NAME
                        }.s3.${
                          import.meta.env.VITE_AWS_REGION
                        }.amazonaws.com/${popupImage}`}
                        // src={import.meta.env.VITE_SERVER_URL + "/" + popupImage}
                        className="w-[500px] h-[600px] sm:[400px] m-auto object-contain"
                      />
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div
        className={`${
          whiteListData?.whiteListData?.websiteAccessSettings?.whatsappNumber
            ? "block"
            : "hidden"
        }`}
      >
        <WhatsAppChatBot
          socialContacts={
            whiteListData?.whiteListData?.websiteAccessSettings
              ?.whatsappNumberData
          }
        />
      </div>
    </div>
  );
};

export default Deposit;
