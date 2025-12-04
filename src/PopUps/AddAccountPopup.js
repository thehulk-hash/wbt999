import React, { useState } from "react";
import { useMutation } from "react-query";
import ErrorPopup from "../PopUps/ErrorPopup";
import Swal from "sweetalert2";
import { useCookies } from "react-cookie";
import cricketBall from "../assets/Cricket_ball.svg";
import { useNavigate } from "react-router-dom";
import { createWithdrawlAccount } from "../helpers/withdrawlAccount";
import SuccessPopup from "./SuccessPopup";

const AddAccountPopup = ({ setOpenAddAccountForm, refetchAllWithdrawlAcc }) => {
  const [cookies, setCookie, removeCookie] = useCookies(["user"]);

  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  const [accountFrom, setAccountForm] = useState({
    gatewayMethod: "IMPS Account",
    accountNumber: "",
    holderName: "",
    upiId: "",
    qrCode: null,
    bankName: "",
    bankType: "",
    ifsc: "",
    userId: "",
  });

  const accountOnChangeHanlder = (name) => (e) => {
    const { value, type, files } = e.target;
    setAccountForm({
      ...accountFrom,
      [name]: type == "file" ? files[0] : value,
    });
  };

  const createWithdrawlAccountMutation = useMutation(createWithdrawlAccount, {
    onSuccess: (data) => {
      setIsLoading(false);
      if (data.success === true) {
        SuccessPopup(data?.msg || "Account Request Sent", 4000);
        return refetchAllWithdrawlAcc(), setOpenAddAccountForm(false);
      }
      if (data.success === false) {
        return ErrorPopup(
          data?.error ||
            data?.errors ||
            data?.msg ||
            data?.message ||
            "Something went wrong",
          2000
        );
      } else {
        return ErrorPopup("Something went wrong", 2000);
      }
    },
    onError: (error) => {
      setIsLoading(false);
      return ErrorPopup(error || "Something went wrong", 2000);
    },
  });

  // Handle Add Withdrawl Account
  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsLoading(true);

    const withdrawAccountForm = new FormData(event.target);

    withdrawAccountForm.append("gatewayMethod", accountFrom.gatewayMethod);
    withdrawAccountForm.append(
      "gatewayDetails",
      JSON.stringify({
        "Bank Name": accountFrom.bankName,
        "Bank Type": accountFrom.bankType,
        "A/C No.": accountFrom.accountNumber,
        "IFSC Code": accountFrom.ifsc,
        "Account Name": accountFrom.holderName,
        "UPI ID": accountFrom.upiId,
      })
    );
    try {
      await createWithdrawlAccountMutation.mutateAsync({
        userId: accountFrom.userId,
        cookies,
        withdrawAccountForm,
      });
      event.target.reset();
    } catch (error) {
      // console.error("Error creating user:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full h-full" id="passwordModal">
      <div className="w-full flex justify-center items-center">
        <div className="w-full md:w-1/3">
          <form onSubmit={handleSubmit}>
            <div className="w-full  py-2 px-4 bg-secondaryBackground text-xl font-bold text-white flex justify-between items-center">
              <h3>Add New Account</h3>
              <i
                onClick={() => setOpenAddAccountForm(false)}
                className="cursor-pointer fa-solid fa-xmark"
              ></i>
            </div>

            <div className="w-full bg-white p-4">
              <div className="flex gap-1 flex-col mb-2">
                <label className="text-lg">Gateway Method</label>
                <select
                  onChange={accountOnChangeHanlder("gatewayMethod")}
                  className={`w-full h-[5vh] cursor-pointer px-3 rounded outline-none font-medium border border-zinc-400`}
                >
                  <option disabled selected>
                    -:Select A Option:-
                  </option>
                  <option className="cursor-pointer" value={"Bank Account"}>
                    Bank Account
                  </option>
                  <option className="cursor-pointer" value={"IMPS Account"}>
                    IMPS Account
                  </option>
                  <option className="cursor-pointer" value={"Google Pay"}>
                    Google Pay
                  </option>
                  <option className="cursor-pointer" value={"Paytm Pay"}>
                    Paytm Pay
                  </option>
                  <option className="cursor-pointer" value={"Phone Pay"}>
                    Phone Pay
                  </option>
                </select>
              </div>
              <div className="flex gap-1 flex-col mb-2">
                <label className="text-lg">Account Holder Name</label>
                <input
                  type="text"
                  value={accountFrom.holderName}
                  onChange={accountOnChangeHanlder("holderName")}
                  placeholder="eg : Rakesh Singh"
                  required
                  className="focus:outline-none border px-2 py-1"
                />
              </div>
              {(accountFrom.gatewayMethod == "IMPS Account" ||
                accountFrom.gatewayMethod == "Bank Account") && (
                <>
                  <div className="flex gap-1 flex-col mb-2">
                    <label className="text-lg">Account Number</label>
                    <input
                      type="text"
                      placeholder="eg :5432XXXX459"
                      value={accountFrom.accountNumber}
                      onChange={accountOnChangeHanlder("accountNumber")}
                      className="focus:outline-none border px-2 py-1 uppercase"
                    />
                  </div>
                  <div className="flex gap-1 flex-col mb-2">
                    <label className="text-lg">Account Type</label>
                    <select
                      onChange={accountOnChangeHanlder("bankType")}
                      className={`w-full h-[5vh] cursor-pointer px-3 rounded outline-none font-medium border border-zinc-400`}
                    >
                      <option disabled selected>
                        -:Select A Option:-
                      </option>
                      <option
                        className="cursor-pointer"
                        value={"Saving account"}
                      >
                        Saving account
                      </option>
                      <option
                        className="cursor-pointer"
                        value={"Current account"}
                      >
                        Current account
                      </option>
                    </select>
                  </div>
                  <div className="flex gap-1 flex-col mb-2">
                    <label className="text-lg">Bank Name</label>
                    <input
                      type="text"
                      placeholder="eg :State Bank Of India"
                      value={accountFrom.bankType}
                      onChange={accountOnChangeHanlder("bankType")}
                      className="focus:outline-none border px-2 py-1"
                    />
                  </div>
                  <div className="flex gap-1 flex-col mb-2">
                    <label className="text-lg">IFSC Code</label>
                    <input
                      type="text"
                      placeholder="eg :SBIN05429"
                      value={accountFrom.ifsc}
                      onChange={accountOnChangeHanlder("ifsc")}
                      className="focus:outline-none border px-2 py-1 uppercase"
                    />
                  </div>
                </>
              )}
              {accountFrom.gatewayMethod == "Google Pay" ||
              accountFrom.gatewayMethod == "Phone Pay" ||
              accountFrom.gatewayMethod == "Paytm Pay" ? (
                <>
                  <div className="flex gap-1 flex-col mb-2">
                    <label className="text-lg">UPI Id</label>
                    <input
                      type="text"
                      placeholder="eg :SBIN05429"
                      value={accountFrom.upiId}
                      onChange={accountOnChangeHanlder("upiId")}
                      className="focus:outline-none border px-2 py-1"
                    />
                  </div>
                  <div className="flex gap-1 flex-col mb-2">
                    <label className="text-lg">Qr Code</label>
                    <input
                      type="file"
                      name="qrImage"
                      placeholder="eg :SBIN05429"
                      className="focus:outline-none border px-2 py-1"
                    />
                  </div>
                </>
              ) : null}

              <button
                type="submit"
                disabled={isLoading}
                className="w-full px-2 py-2 bg-primaryBackground text-white my-4 flex"
              >
                <span
                  className={`${isLoading ? "block" : "hidden"} flex-auto w-64`}
                >
                  <img
                    src=""
                    className="w-7 h-10 animate-spin m-auto"
                  />
                </span>
                <span
                  className={`${
                    isLoading ? "hidden" : "block"
                  } flex-auto w-full`}
                >
                  Submit
                </span>
                <span
                  className={`flex-auto w-14 ${isLoading ? "hidden" : "block"}`}
                >
                  <i className="fa-solid fa-right-to-bracket animate-slide-in"></i>
                </span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddAccountPopup;
