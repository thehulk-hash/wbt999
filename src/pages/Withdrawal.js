import React, { useEffect, useRef, useState } from "react";
import cricketBall from "../assets/Cricket_ball.svg";
import { useCookies } from "react-cookie";
import { useMutation, useQuery } from "react-query";
import AddAccountPopup from "../PopUps/AddAccountPopup";
import {
  deleteWithdrawAccount,
  getAllWithdrawlAccounts,
} from "../helpers/withdrawlAccount";
import { getMyWithdrawRequests, sendWithdrawRequest } from "../helpers/request";
import SuccessPopup from "../PopUps/SuccessPopup";
import ErrorPopup from "../PopUps/ErrorPopup";
import moment from "moment";
import Swal from "sweetalert2";
import scanMe from "../assets/scanMe.webp";
import WhatsAppChatBot from "../whatsapp/whastappChatBot";
import { useWhatsAppBot } from "../hook/useWhatsappBot";
import Table from "../component/DataTable/Table";
import useIpAddressFinder from "../hook/useIpAddressFinder";
import successSoundFile from "../assets/sounds/success.mp3";
import errorSoundFile from "../assets/sounds/error.mp3";
import { useSound } from "../hook/useSound";
import useWhiteListData from "../hook/useWhiteListData";

const Withdrawal = () => {
  const [displayMenu, setDisplayMenu] = useState(false);
  const [cookies, setCookie, removeCookie] = useCookies(["user"]);
  const [openAddAccountForm, setOpenAddAccountForm] = useState(false);

  // Sound effects
  const playSuccessSound = useSound(successSoundFile);
  const playErrorSound = useSound(errorSoundFile);

  // Custom hook for white list data
  const { baseUrl, whiteListData, isLoading, error } = useWhiteListData();

  const closeRef = useRef();

  // Handle Click Outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!closeRef.current?.contains(event.target)) {
        setDisplayMenu(false);
      }
    };

    document.addEventListener("click", handleClickOutside);

    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);

  const { data: AllWithdrawlAccounts, refetch: refetchAllWithdrawlAcc } =
    useQuery(["getAllWithdrawlAccounts", { cookies }], () =>
      getAllWithdrawlAccounts(cookies)
    );

  const {
    isloading: isLoadingWithdrawReqs,
    data: AllWithdrawlRequests,
    refetch: refetchAllWithdrawlRequests,
  } = useQuery(["getAllWithdrawlRequest", { cookies }], () =>
    getMyWithdrawRequests(cookies)
  );

  //send withdrawal request
  const [IsLoading, setIsLoading] = useState(false);

  // Custom hook for ip data
  const { IpAddressData, isLoading: isLoadingIp } = useIpAddressFinder();

  const WithdrawFormMutation = useMutation(sendWithdrawRequest, {
    onSuccess: (data) => {
      setIsLoading(false);
      if (data.success === true) {
        playSuccessSound();
        SuccessPopup(data?.msg || "Request Sent", 4000).then((clicked) => {
          if (clicked) setPaymentForm(!paymentForm);
        });
        return refetchAllWithdrawlRequests();
      }
      if (data.success === false) {
        playErrorSound();
        return ErrorPopup(
          data?.error || data?.errors || "Something went wrong",
          2000
        );
      } else {
        playErrorSound();
        return ErrorPopup("Something went wrong", 2000);
      }
    },
    onError: (error) => {
      setIsLoading(false);
      playErrorSound();
      return ErrorPopup(error || "Something went wrong", 2000);
    },
  });

  const handleSubmit = (e, doc) => {
    e.preventDefault();

    setIsLoading(true);
    // Handle form submission
    const formdata = new FormData(e.target);

    if (!IpAddressData || !IpAddressData?.IpAddress) {
      setIsLoading(false);
      playErrorSound();
      return ErrorPopup("Please turn off content blockers", 2000);
    }

    WithdrawFormMutation.mutate({
      cookies,
      amount: formdata.get("amount"),
      IpAddress: IpAddressData?.IpAddress,
      WithdrawMethodId: doc?._id,
    });

    e.target.reset();
  };

  const deleteWithdrawMutation = useMutation(deleteWithdrawAccount, {
    onSuccess: (data) => {
      setIsLoading(false);
      if (data.success === true) {
        playSuccessSound();
        SuccessPopup(data?.msg || "Account Deleted", 2000);
        return refetchAllWithdrawlRequests();
      }
      if (data.success === false) {
        playErrorSound();
        return ErrorPopup(
          data?.error || data?.errors || "Something went wrong",
          2000
        );
      } else {
        playErrorSound();
        return ErrorPopup("Something went wrong", 2000);
      }
    },
    onError: (error) => {
      setIsLoading(false);
      playErrorSound();
      return ErrorPopup(error || "Something went wrong", 2000);
    },
  });

  // Handle Delete Withdraw Account
  const handleDeleteAccount = (e, doc) => {
    e.preventDefault();

    Swal.fire({
      icon: "warning",
      title: `<div style="text-align: center;">Are You Sure?</div>`,
      text: "You Want To Delete This Account",
      confirmButtonText: "Delete",
      confirmButtonColor: "#33996A",
      cancelButtonColor: "#DC2626",
      showCancelButton: true,
      showClass: {
        popup: "swal2-show",
        backdrop: "swal2-backdrop-show",
        icon: "swal2-icon-show",
      },
      hideClass: {
        popup: "swal2-hide",
        backdrop: "swal2-backdrop-hide",
        icon: "swal2-icon-hide",
      },
    }).then((result) => {
      if (result.isConfirmed) {
        deleteWithdrawMutation.mutate({
          cookies,
          WithdrawMethodId: doc?._id,
        });
      }
    });
  };

  // WITHDRAW REQUESTS TABLE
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
        name: "Amount(₹)",
        width: "60px",
        selector: (row) => <p>{row.amount}</p>,
        style: {
          border: "0.5px solid rgb(107 114 128)",
          borderTop: "none", // Set border-top to none
        },
      },
      {
        name: "Status",
        width: "60px",
        selector: (row) => <p>{row.status}</p>,
        style: {
          border: "0.5px solid rgb(107 114 128)",
          borderTop: "none", // Set border-top to none
          whiteSpace: "normal",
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
        name: "Reason",
        selector: (row) => row.reason,
        style: {
          border: "0.5px solid rgb(107 114 128)",
          borderTop: "none", // Set border-top to none
          whiteSpace: "nowrap",
        },
      },
    ];

    // Table Data
    const data = AllWithdrawlRequests?.withdrawRequests?.map((data, index) => {
      return {
        SrNo: (
          <p className="whitespace-normal md:text-lg text-center">
            {index + 1}
          </p>
        ),
        amount: (
          <p className="whitespace-normal md:text-lg ml-2">{data?.amount}</p>
        ),
        status: (
          <p
            className={`
            ${
              data?.status === "Approved"
                ? " text-green-600"
                : data?.status === "Pending"
                ? " text-yellow-600"
                : " border-red-500 text-red-600"
            }
            whitespace-normal md:text-lg ml-2`}
          >
            {data?.status === "Approved"
              ? "✅"
              : data?.status === "Pending"
              ? "⏳"
              : "❌"}
          </p>
        ),
        date: (
          <p className="whitespace-normal md:text-lg ml-2">
            {moment(data?.updatedAt).format("DD/MM hh:mm A")}
          </p>
        ),
        reason: (
          <p className="whitespace-normal md:text-lg ml-2">{data?.reason}</p>
        ),
      };
    });

    return (
      <div className="overflow-scroll h-fit">
        <Table
          columns={columns}
          data={isLoadingWithdrawReqs ? [] : data}
          selectableRows={false}
        />
      </div>
    );
  };

  // SHOW QR POPUP STATE
  const [showQrCode, setShowQrCode] = useState(false);

  // SHOW IMAGE POPUP STATE
  const [popupImage, setPopupImage] = useState(false);

  return (
    <div className="bg-slate-100 min-h-screen w-full pb-10">
      <div className="w-full text-center py-5 border-b border-t-0 border-x-0 border-dashed  border-black border-2">
        <button
          onClick={() => setOpenAddAccountForm(!openAddAccountForm)}
          className="py-2 px-4 bg-[#008D05] text-white rounded-2xl text-md font-semibold tracking-wider"
        >
          Add Account
        </button>
      </div>

      {openAddAccountForm && (
        <div className="fixed top-0 left-0 bg-black md:w-full z-50 h-full bg-opacity-60 md:bg-opacity-80 w-full">
          <div className="w-[90%] m-auto md:h-fit md:mx-auto">
            <AddAccountPopup
              openAddAccountForm={openAddAccountForm}
              setOpenAddAccountForm={setOpenAddAccountForm}
              refetchAllWithdrawlAcc={refetchAllWithdrawlAcc}
            />
          </div>
        </div>
      )}

      <div className="w-full px-2 md:px-4 flex gap-5 flex-col md:flex-row">
        <div className="w-full md:w-[60%]">
          <div className="w-full bg-white p-6 pb-10 shadow-md rounded-md my-6">
            <ol className="text-red-500 text-[13px] flex flex-col gap-4">
              <li>
                1. This form is only for withdrawing funds from the{" "}
                <span className="font-bold underline">main wallet</span>.
              </li>
              <li>
                2. The{" "}
                <span className="font-bold underline">
                  bonus wallet balance
                </span>{" "}
                cannot be withdrawn using this form.
              </li>
              <li>
                3. Do not submit a withdrawal request{" "}
                <span className="font-bold underline">
                  without placing bets using your deposit amount
                </span>
                . Such activity may be flagged as suspicious.
              </li>
              <li>
                4. If multiple users use the{" "}
                <span className="font-bold underline">
                  same withdrawal account
                </span>
                , all linked accounts will be blocked.
              </li>
              <li>
                5. The{" "}
                <span className="font-bold underline">
                  {" "}
                  maximum withdrawal processing time is 45 minutes
                </span>
                . Only contact support via WhatsApp after this period.
              </li>
              <li>
                5.{" "}
                <span className="font-bold underline">
                  Only one withdrawal request is allowed at a time.
                </span>{" "}
                Please wait until your current request is processed before
                submitting a new one.
              </li>
            </ol>
          </div>

          <div className="w-full mx-auto border rounded-2xl p-1">
            <div className="text-center text-sm bg-[#008D05] font-medium flex flex-col gap-4 py-4 rounded-2xl text-white">
              <p>
                FOR PAYMENT RELATED ISSUES CONNECT ON{" "}
                <i class="fa-brands fa-whatsapp text-xl ml-2"></i>
                <i class="fa-solid fa-square-phone-flip text-xl ml-2"></i>
              </p>
            </div>
          </div>

          <div className="m-auto text-center">
            <button className="mt-6 px-4 py-2 border-b text-white rounded-2xl bg-[#008D05] text-xl font-bold text-center underline">
              All Withdrawl Accounts
            </button>
          </div>

          {AllWithdrawlAccounts?.WithdrawlAccounts.length > 0 && (
            <div className="w-full my-2 p-1 rounded-tr-xl md:pb-8 grid md:grid-cols-2 gap-4">
              {AllWithdrawlAccounts?.WithdrawlAccounts?.map((doc, i) => (
                <form
                  onSubmit={(e) => handleSubmit(e, doc)}
                  className="bg-white rounded-tr-xl relative drop-shadow-xl"
                >
                  <div className="w-full flex justify-between">
                    <button
                      className={`${
                        doc?.isActive ? "bg-[#008D05]" : "bg-red-600"
                      } m-2 p-4 text-white rounded-full text-sm font-semibold`}
                    ></button>
                    <div
                      onClick={(e) => handleDeleteAccount(e, doc)}
                      className="text-center bg-red-600 text-white w-fit px-4 py-2 rounded-tr-xl cursor-pointer"
                    >
                      <i className="fa-solid fa-trash"></i>
                    </div>
                  </div>

                  <div className="w-full p-6">
                    <div className="w-full mb-4 flex justify-center">
                      <h3 className="pb-1 w-fit text-center border-b border-b-black ">
                        {doc?.gatewayDetails?.["Account Name"]}
                      </h3>
                    </div>
                    <div className="bg-slate-100 w-full px-2 md:px-8 py-4 flex  flex-col gap-1 rounded-xl mx-auto">
                      {doc?.gatewayMethod != "" && (
                        <div className="flex justify-between items-center">
                          <p>
                            Gateway Method :{" "}
                            <span className="select-all font-light">
                              {doc?.gatewayMethod}
                            </span>
                          </p>
                          <i className="fa-solid fa-copy cursor-pointer"></i>
                        </div>
                      )}
                      {doc?.gatewayDetails?.["A/C No."] != "" && (
                        <div className="flex justify-between items-center">
                          <p>
                            A/C No. :{" "}
                            <span className="select-all font-light">
                              {doc?.gatewayDetails?.["A/C No."]}
                            </span>
                          </p>
                          <i className="fa-solid fa-copy cursor-pointer"></i>
                        </div>
                      )}
                      {doc?.gatewayDetails?.["IFSC Code"] && (
                        <div className="flex justify-between items-center">
                          <p>
                            IFSC Code :{" "}
                            <span className="select-all font-light">
                              {doc?.gatewayDetails?.["IFSC Code"]}
                            </span>
                          </p>
                          <i className="fa-solid fa-copy cursor-pointer"></i>
                        </div>
                      )}
                      {doc?.gatewayDetails?.["UPI ID"] && (
                        <div className="flex justify-between items-center">
                          <p>
                            UPI ID :{" "}
                            <span className="select-all font-light">
                              {doc?.gatewayDetails?.["UPI ID"]}
                            </span>
                          </p>
                          <i className="fa-solid fa-copy cursor-pointer"></i>
                        </div>
                      )}
                      {doc?.qrImage && (
                        <div className="w-full mt-4">
                          <button
                            type="button"
                            onClick={() => {
                              return (
                                setShowQrCode(!showQrCode),
                                setPopupImage(doc?.qrImage)
                              );
                            }}
                            className="btn px-2 py-2 text-sm m-auto rounded-md border bg-[#04303E] hover:bg-[#0f0f0f] text-white w-fit"
                          >
                            <img
                              src={scanMe}
                              className="w-[22px] h-[24px] inline-block mr-3 text-white"
                            />
                            QR CODE
                          </button>
                        </div>
                      )}
                    </div>
                    <p className="text-center text-red-500">
                      *** ONLY ONE WITHDRAWL AT A TIME ***
                    </p>

                    <input
                      name="amount"
                      type="text"
                      className="focus:outline-none border w-full my-4 p-2"
                      placeholder="eg:- 1500"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      required
                      onChange={(event) => {
                        // Allow only numbers by removing non-numeric characters
                        event.target.value = event.target.value.replace(
                          /[^0-9]/g,
                          ""
                        );
                      }}
                    />

                    <button
                      type="submit"
                      className="p-2 bg-[#008D05] hover:bg-[#1b7a20] text-white w-full"
                    >
                      <span
                        className={`${
                          IsLoading ? "block" : "hidden"
                        } flex-auto w-64`}
                      >
                        <img
                          src={cricketBall}
                          className="w-7 h-10 animate-spin m-auto"
                        />
                      </span>
                      <span
                        className={`${
                          IsLoading ? "hidden" : "block"
                        } flex-auto w-full`}
                      >
                        Withdraw{" "}
                      </span>
                    </button>
                  </div>

                  {!doc?.isActive && (
                    <div className="w-full h-full bg-black bg-opacity-40 rounded-tr-xl absolute top-0 left-0 flex items-center justify-center">
                      <h4 className="text-center text-white font-bold text-2xl">
                        {doc.status}
                      </h4>
                    </div>
                  )}
                </form>
              ))}
            </div>
          )}
        </div>

        <div className="w-fit h-auto md:block hidden border-black border-dashed border-l"></div>

        {transactionTable()}
      </div>

      <div className="w-auto h-px md:block hidden border-black border-dashed border-t"></div>
      <hr></hr>

      {/* Popup Show/hide  */}
      {showQrCode && (
        <div className="fixed top-0 left-0 bg-black md:w-full z-50 h-full bg-opacity-60 md:bg-opacity-80 w-full">
          <div className="w-[90%] m-auto md:h-fit md:mx-auto">
            <div className="w-full h-full" id="passwordModal">
              <div className="w-full flex justify-center items-center">
                <div className="w-full md:w-1/3">
                  <div className="w-full  py-2 px-4 bg-primaryBackground text-xl font-bold text-white flex justify-between items-center">
                    <h3>QR CODE</h3>
                    <i
                      onClick={() => setShowQrCode(!showQrCode)}
                      className="cursor-pointer fa-solid fa-xmark"
                    ></i>
                  </div>

                  <div className="w-full bg-white p-4">
                    <img
                      // src={import.meta.env.VITE_SERVER_URL + "/" + popupImage}
                      src={`https://${import.meta.env.VITE_S3_BUCKET_NAME}.s3.${
                        import.meta.env.VITE_AWS_REGION
                      }.amazonaws.com/${popupImage}`}
                      className="w-[500px] h-[600px] sm:[400px] m-auto object-contain"
                    />
                  </div>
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

export default Withdrawal;
