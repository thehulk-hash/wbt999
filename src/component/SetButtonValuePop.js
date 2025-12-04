import React, { useState } from "react";
import { useCookies } from "react-cookie";
import { useMutation, useQuery } from "react-query";
import { getMyButtonValues, updateMyButtonValues } from "../helpers/user";
import cricketBall from "../assets/Cricket_ball.svg";
import Swal from "sweetalert2";

const SetButtonValuePop = ({ setButtonValue }) => {
  const [activeTab, setActiveTab] = useState("game"); 

  const [cookies, setCookie, removeCookie] = useCookies(["user"]);

  const {
    isLoading: loadingButtonValues,
    data: buttonValues,
    refetch,
  } = useQuery(["myButtonsValues", { cookies }], () =>
    getMyButtonValues(cookies)
  );

  const [isLoading, setIsLoading] = useState(false);

  const updateButtonValuesMutation = useMutation(updateMyButtonValues, {
    onSuccess: (data) => {
      setIsLoading(false);
      if (data.success === true) {
        Swal.fire({
          icon: "success",
          title: "Values Updated",
          confirmButtonText: "Ok",
          confirmButtonColor: "#33996A",
          target: document.getElementById("buttonValueModal"),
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
          allowOutsideClick: false,
        }).then((result) => {
          if (result.isConfirmed) {
            refetch();
          }
        });
      } else {
        return ErrorPopup(
          data?.error || data?.errors || "Something went wrong",
          2000,
          document.getElementById("buttonValueModal")
        );
      }
    },
    onError: (error) => {
      setIsLoading(false);
      return ErrorPopup(
        error || "Something went wrong",
        2000,
        document.getElementById("buttonValueModal")
      );
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    const formData = new FormData(e.target);

    // Gather game button values
    const gameButtons = buttonValues?.gameButtons?.map((_, index) => ({
      priceLabel: formData.get(`game-priceLabel-${index}`),
      priceValue: formData.get(`game-priceValue-${index}`),
    }));

    // Gather casino button values
    const casinoButtons = buttonValues?.casinoButtons?.map((_, index) => ({
      priceLabel: formData.get(`casino-priceLabel-${index}`),
      priceValue: formData.get(`casino-priceValue-${index}`),
    }));

    updateButtonValuesMutation.mutate({
      cookies,
      gameButtons: activeTab === "game" ? gameButtons : [],
      casinoButtons: activeTab === "casino" ? casinoButtons : [],
    });
  };

  const handleClick = (tab) => {
    setActiveTab(tab);
  };
  return (
    <div
      className="w-full h-full bg-opacity-60 flex justify-center"
      id="buttonValueModal"
    >
      <div className="w-full">
        <div className=" w-full py-2 px-4 bg-primaryBackground text-xl font-bold text-white flex justify-between items-center">
          <h3>Set Button Value</h3>
          <i
            onClick={() => setButtonValue(false)}
            className="cursor-pointer fa-solid fa-xmark"
          ></i>
        </div>

        <div className="flex flex-col w-full border border-gray-200 ">
          <div className="flex items-center  bg-white  px-4 py-2">
            <button
              className={`py-2 px-4 font-medium  focus:outline-none ${
                activeTab === "game" ? "bg-secondaryBackground text-white" : "bg-gray-300"
              }`}
              onClick={() => handleClick("game")}
            >
              Game Buttons
            </button>
            <button
              className={`py-2 px-4 font-medium  focus:outline-none ${
                activeTab === "casino"
                  ? "bg-secondaryBackground text-white"
                  : "bg-gray-300"
              }`}
              onClick={() => handleClick("casino")}
            >
              Casino Buttons
            </button>
          </div>
          <div className="bg-white px-4 py-2">
            {activeTab === "game" && (
              <form onSubmit={handleSubmit}>
                <div className="flex gap-1 md:gap-4">
                  {loadingButtonValues ? (
                    <div className="w-full h-full flex justify-center items-center my-4">
                      <img
                        src=""
                        className="w-16 h-16 animate-spin"
                      />
                    </div>
                  ) : (
                    <>
                      <div className="flex flex-col gap-2">
                        <h4 className="font-bold">Price Label: </h4>
                        {buttonValues?.gameButtons?.map((doc, index) => (
                          <input
                            type="tel"
                            name={`game-priceLabel-${index}`}
                            defaultValue={doc?.priceLabel}
                            className="border p-2 rounded-md  w-full"
                          />
                        ))}
                      </div>

                      <div className="flex flex-col gap-2">
                        <h4 className="font-bold">Price Value: </h4>
                        {buttonValues?.gameButtons?.map((doc, index) => (
                          <input
                            type="tel"
                            name={`game-priceValue-${index}`}
                            defaultValue={doc?.priceValue}
                            className="border p-2 rounded-md  w-full"
                          />
                        ))}
                      </div>
                    </>
                  )}
                </div>
                <button
                  type="submit"
                  className="py-2 px-12 my-4 bg-primaryBackground hover:bg-primaryBackground90 rounded-md text-white text-lg"
                >
                  <span
                    className={`${
                      isLoading ? "block" : "hidden"
                    } flex-auto w-64`}
                  >
                    <img
                      src={cricketBall}
                      className="w-7 h-10 animate-spin m-auto"
                    />
                  </span>
                  <span
                    className={`${
                      isLoading ? "hidden" : "block"
                    } flex-auto w-64`}
                  >
                    Update
                  </span>
                </button>
              </form>
            )}
            {activeTab === "casino" && (
              <form onSubmit={handleSubmit}>
                <div className="flex gap-1 md:gap-4">
                  {loadingButtonValues ? (
                    <div className="w-full h-full flex justify-center items-center my-4">
                      <img
                        src={cricketBall}
                        className="w-16 h-16 animate-spin"
                      />
                    </div>
                  ) : (
                    <>
                      <div className="flex flex-col gap-2">
                        <h4 className="font-bold">Price Label: </h4>
                        {buttonValues?.casinoButtons?.map((doc, index) => (
                          <input
                            type="tel"
                            name={`casino-priceLabel-${index}`}
                            defaultValue={doc?.priceLabel}
                            className="border p-2 rounded-md w-full "
                          />
                        ))}
                      </div>
                      <div className="flex flex-col gap-2">
                        <h4 className="font-bold">Price Value: </h4>
                        {buttonValues?.casinoButtons?.map((doc, index) => (
                          <input
                            type="tel"
                            name={`casino-priceValue-${index}`}
                            defaultValue={doc?.priceValue}
                            className="border p-2 rounded-md w-full "
                          />
                        ))}
                      </div>
                    </>
                  )}
                </div>
                <button
                  type="submit"
                  className="py-2 px-12 my-4 bg-primaryBackground hover:bg-primaryBackground90 rounded-md text-white text-lg"
                >
                  <span
                    className={`${
                      isLoading ? "block" : "hidden"
                    } flex-auto w-64`}
                  >
                    <img
                      src={cricketBall}
                      className="w-7 h-10 animate-spin m-auto"
                    />
                  </span>
                  <span
                    className={`${
                      isLoading ? "hidden" : "block"
                    } flex-auto w-64`}
                  >
                    Update
                  </span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SetButtonValuePop;
