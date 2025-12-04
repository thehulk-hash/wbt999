import React, { useEffect, useRef, useState } from "react";
import { useMutation } from "react-query";
import ErrorPopup from "../PopUps/ErrorPopup";
import SuccessPopup from "../PopUps/SuccessPopup";
import { sendDepositRequest } from "../helpers/request";
import cricketBall from "../assets/Cricket_ball.svg";
import { useCookies } from "react-cookie";
import scanMe from "../assets/scanMe.webp";
import { io } from "socket.io-client";
import useIpAddressFinder from "../hook/useIpAddressFinder";
import successSoundFile from "../assets/sounds/success.mp3";
import errorSoundFile from "../assets/sounds/error.mp3";
import { useSound } from "../hook/useSound";
import { decodedTokenData } from "../helpers/auth";

const DepositInfoBox = ({ item, amount, refetch }) => {
  const [copiedKey, setCopiedKey] = useState(null);
  const textAreaRef = useRef(null);

  const handleCopy = (key, value) => {
    const textArea = textAreaRef.current;
    textArea.value = value;
    textArea.select();

    try {
      document.execCommand("copy");
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000); // Reset after 2 seconds
    } catch (err) {
      console.error("Failed to copy: ", err);
    }

    // Deselect the text
    textArea.blur();
  };

  const [cookies] = useCookies(["user"]);

  const [isLoading, setIsLoading] = useState(false);

  // Sound effects
  const playSuccessSound = useSound(successSoundFile);
  const playErrorSound = useSound(errorSoundFile);

  // Custom hook for ip data
  const { IpAddressData, isLoading: isLoadingIp } = useIpAddressFinder();

  // Decode token safely
  const { PersonalDetails } = decodedTokenData(cookies) || {};

  // SOCKET SECTION STARTS HERE  ----------------------------------------------------------------
  const [socket, setSocket] = useState(null);

  const [transactionNoExists, setTransactionNoExists] = useState(null);

  const [transactionNoCheckTimer, setTransactionNoCheckTimer] = useState(null);

  useEffect(() => {
    // Connect to the socket server
    const newSocket = io(import.meta.env.VITE_SERVER_URL, {
      transports: ["websocket", "polling"],
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
    });
    setSocket(newSocket);

    // Clean up the socket connection when the component unmounts
    return () => newSocket.close();
  }, []);

  useEffect(() => {
    if (socket) {
      // Listen for the response from the server
      socket.on("transactionNoCheck", (exists) => {
        setTransactionNoExists(exists);
      });
    }
  }, [socket]);

  // Effect for cleaning up the timer
  useEffect(() => {
    return () => {
      if (transactionNoCheckTimer) clearTimeout(transactionNoCheckTimer);
    };
  }, [transactionNoCheckTimer]);

  // ------------------------------------------------------------------ SOCKET SECTION ENDS HERE

  // Handle Change
  const handleChange = (e) => {
    const { name, value } = e.target;

    // Only emit socket event if the changed field is userId
    if (name === "transactionNo" && socket) {
      if (transactionNoCheckTimer) clearTimeout(transactionNoCheckTimer);

      const newTimer = setTimeout(() => {
        socket.emit("checkTransactionNo", value, PersonalDetails.loginId);
      }, 300);

      setTransactionNoCheckTimer(newTimer);
    }
  };

  const depositFormMutation = useMutation(sendDepositRequest, {
    onSuccess: (data) => {
      setIsLoading(false);
      if (data.success === true) {
        playSuccessSound();
        SuccessPopup(data?.msg || "Request Sent").then((clicked) => {
          if (clicked) setPaymentForm(!paymentForm);
        });
        return refetch();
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

  // Handle Deposit Request
  const handleSubmit = (e) => {
    e.preventDefault();

    if (transactionNoExists) {
      playErrorSound();
      return ErrorPopup("UTR Incorrect !! Change It.", 4000);
    }

    setIsLoading(true);
    // Handle form submission
    const formdata = new FormData(e.target);

    if (!IpAddressData || !IpAddressData?.IpAddress) {
      setIsLoading(false);
      playErrorSound();
      return ErrorPopup("Please turn off content blockers", 2000);
    }

    formdata.append("IpAddress", IpAddressData?.IpAddress);
    formdata.append("GatewayMethodId", item?._id);

    depositFormMutation.mutate({
      cookies,
      formdata,
    });

    e.target.reset();
  };

  // SHOW QR POPUP STATE
  const [showQrCode, setShowQrCode] = useState(false);

  return (
    <div className="w-full">
      <h2 className="text-center py-4 mb-2">
        <span className="border-b px-4 py-1 mb-4">{item?.gatewayMethod}</span>
      </h2>

      <div className="pb-4 md:flex md:divide-x">
        <div className="w-full pr-2 mb-6 md:mb-0">
          <div className="bg-slate-100 w-full px-8 py-4 flex  flex-col gap-1 rounded-xl mx-auto">
            <textarea
              ref={textAreaRef}
              style={{ position: "absolute", left: "-9999px" }}
              readOnly
            />
            {Object.entries(item?.gatewayDetails || {}).map(
              ([key, value], index) => (
                <div
                  key={index}
                  className="flex justify-between items-center relative"
                >
                  <p>
                    {key}: <span className="font-thin">{value}</span>
                  </p>
                  <div className="flex items-center">
                    {copiedKey === key && (
                      <span className="text-emerald-500 text-sm mr-2">
                        Copied!
                      </span>
                    )}
                    <i
                      className="fa-solid fa-copy cursor-pointer"
                      onClick={() => handleCopy(key, value)}
                    ></i>
                  </div>
                </div>
              )
            )}
            {item?.qrImage && (
              <div className="w-full mt-4">
                <button
                  onClick={() => setShowQrCode(!showQrCode)}
                  className="btn px-2 py-2 text-sm m-auto rounded-md border bg-[#04303E] text-white w-fit"
                >
                  <img
                    src={scanMe}
                    className="w-[22px] h-[24px] inline-block mr-3 text-white  "
                  />
                  SHOW QR
                </button>
                {showQrCode && (
                  <div className="fixed top-0 left-0 bg-black md:w-full z-50 h-full bg-opacity-60 md:bg-opacity-80 w-full">
                    <div className="w-[90%] m-auto md:h-fit md:mx-auto">
                      <div className="w-full h-full" id="passwordModal">
                        <div className="w-full flex justify-center items-center">
                          <div className="w-full md:w-1/3">
                            <form>
                              <div className="w-full  py-2 px-4 bg-primaryBackground text-xl font-bold text-white flex justify-between items-center">
                                <h3>QR CODE</h3>
                                <i
                                  onClick={() => setShowQrCode(!showQrCode)}
                                  className="cursor-pointer fa-solid fa-xmark"
                                ></i>
                              </div>

                              <div className="w-full bg-white p-4">
                                <img
                                  // src={
                                  //   import.meta.env.VITE_SERVER_URL +
                                  //   "/" +
                                  //   item?.qrImage
                                  // }
                                  src={`https://${
                                    import.meta.env.VITE_S3_BUCKET_NAME
                                  }.s3.${
                                    import.meta.env.VITE_AWS_REGION
                                  }.amazonaws.com/${item?.qrImage}`}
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
              </div>
            )}
          </div>

          <div className="w-full mx-auto border rounded-full p-2 my-4">
            <p className="text-center text-sm text-amber-600 font-medium">
              HOW TO TRANSFER UPI TO BANK
              <br />
              CLICK HERE WWW.UPITOBANK.COM
            </p>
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
        </div>

        <form onSubmit={handleSubmit}>
          <div className="w-full pl-2">
            <div className="flex flex-col ">
              <label className="font-bold">Unique Transaction ID *</label>
              <input
                type="text"
                name="transactionNo"
                onChange={handleChange}
                required
                className="p-2 w-full border rounded-md focus:outline-none my-1"
                placeholder="6 to 12 Digit UTR Number"
              />
              {transactionNoExists !== null && (
                <p
                  className={
                    transactionNoExists ? "text-red-500" : "text-green-500"
                  }
                >
                  {transactionNoExists
                    ? "❌ UTR Already Present"
                    : "️✅ Available"}
                </p>
              )}
            </div>

            <div className="flex flex-col my-4">
              <label id="file" className="font-bold">
                Upload Your Payment Proof *
              </label>
              <input
                type="file"
                name="paymentProof"
                required
                className="p-2 w-full border rounded-md focus:outline-none my-1"
                placeholder="6 to 12 Digit UTR Number"
              />
            </div>
            <div className="flex flex-col my-4">
              <label id="file" className="font-bold">
                Amount *
              </label>
              <input
                type="text"
                name="amount"
                defaultValue={amount}
                required
                className="p-2 w-full border rounded-md focus:outline-none my-1"
                placeholder="6 to 12 Digit UTR Number"
              />
            </div>
            <div className="flex items-start gap-2 border-b pb-6">
              <input
                type="checkbox"
                required
                className="p-2  border  focus:outline-none my-1"
                placeholder="6 to 12 Digit UTR Number"
              />
              <label id="file" className="text-sm">
                I have read and agree with the{" "}
                <span className="hover:underline text-blue-800">
                  terms of payment and withdrawal policy.
                </span>
              </label>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="text-white bg-[#008D05] w-full py-3 hover:bg-[#1b7a20] my-4 text-center flex justify-center items-center"
            >
              <span
                className={`${
                  isLoading ? "block" : "hidden"
                } flex justify-center`}
              >
                <img
                  src=""
                  className="w-7 h-10 animate-spin m-auto"
                />
              </span>
              <span
                className={`${
                  isLoading ? "hidden" : "block"
                } flex justify-center`}
              >
                SUBMIT {" ┈┈➤"}
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default DepositInfoBox;
