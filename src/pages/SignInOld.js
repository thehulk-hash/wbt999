import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { DemoIdLogin, getWhiteListData, Login } from "../helpers/auth";
import { authenticate } from "../helpers/auth";
import { useMutation, useQuery } from "react-query";
import { useNavigate } from "react-router-dom";
import { useCookies } from "react-cookie";
import cricketBall from "../assets/Cricket_ball.svg";
import ErrorPopup from "../PopUps/ErrorPopup";
import WhatsAppChatBot from "../whatsapp/whastappChatBot";
import useWhiteListData from "../hook/useWhiteListData";
import GoogleAnalytics from "./GoogleAnalytics";
import WebsiteAnalytics from "./WebsiteAnalytics";
import useIpAddressFinder from "../hook/useIpAddressFinder";
import successSoundFile from "../assets/sounds/success.mp3";
import errorSoundFile from "../assets/sounds/error.mp3";
import { useSound } from "../hook/useSound";

const SignIn = () => {
  const [IsLoading, setIsLoading] = useState(false);
  const [IsDemoLoading, setIsDemoLoading] = useState(false);
  const [cookies, setCookie] = useCookies(["User"]);
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  // Sound effects
  const playSuccessSound = useSound(successSoundFile);
  const playErrorSound = useSound(errorSoundFile);

  // Custom hook for white list data
  const { baseUrl, whiteListData, isLoading, error } = useWhiteListData();

  // Custom hook for ip data
  const { IpAddressData, isLoading: isLoadingIp } = useIpAddressFinder();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  // Change meta data
  useEffect(() => {
    if (whiteListData) {
      // Change favicon
      const favicon = document.querySelector("link[rel='icon']");
      if (favicon && whiteListData?.whiteListData?.Logo) {
        favicon.href = `https://${import.meta.env.VITE_S3_BUCKET_NAME}.s3.${
          import.meta.env.VITE_AWS_REGION
        }.amazonaws.com/${whiteListData?.whiteListData?.Logo}`;
        // favicon.href = `${import.meta.env.VITE_SERVER_URL}/${
        //   whiteListData.whiteListData.Logo
        // }`;
      }

      // Change the title dynamically
      if (whiteListData?.whiteListData?.CommonName) {
        document.title = whiteListData.whiteListData.CommonName;
      }
    }
  }, [whiteListData]); // Runs when whiteListData changes

  // Use the login useMutation hook
  const loginMutation = useMutation(Login, {
    onSuccess: (data) => {
      setIsLoading(false);
      if (data.success === true) {
        playSuccessSound();
        return authenticate(
          data,
          () => {
            navigate("/");
          },
          setCookie
        );
      }
      if (data.success === false) {
        playErrorSound();
        return ErrorPopup(
          data?.error ||
            data?.errors ||
            data?.msg ||
            data?.message ||
            "Something went wrong",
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
      if (error instanceof TypeError && error.message === "Failed to fetch") {
        return ErrorPopup("Currently offline", 2000);
      } else {
        return ErrorPopup(
          error?.message || error?.error || "Something went wrong",
          2000
        );
      }
    },
  });

  const onSubmit = (data) => {
    setIsLoading(true);
    const { loginId, password } = data;

    if (!IpAddressData?.IpAddress) {
      setIsLoading(false);
      return alert("Please turn off content blockers");
    }

    loginMutation.mutate({
      loginId,
      password,
      IpAddress: IpAddressData?.IpAddress,
      hostUrl: baseUrl,
    });
  };

  // Handle Demo Id Login Button ----------------------------------------------------------------

  // Use the useMutation hook
  const demoIdloginMutation = useMutation(DemoIdLogin, {
    onSuccess: (data) => {
      setIsDemoLoading(false);
      if (data.success === true) {
        playSuccessSound();
        return authenticate(
          data,
          () => {
            navigate("/");
          },
          setCookie
        );
      }
      if (data.success === false) {
        playErrorSound();
        return ErrorPopup(
          data?.error ||
            data?.errors ||
            data?.msg ||
            data?.message ||
            "Something went wrong",
          2000
        );
      } else {
        playErrorSound();
        return ErrorPopup("Something went wrong", 2000);
      }
    },
    onError: (error) => {
      setIsDemoLoading(false);
      playErrorSound();
      if (error instanceof TypeError && error.message === "Failed to fetch") {
        return ErrorPopup("Currently offline", 2000);
      } else {
        return ErrorPopup(
          error?.message || error?.error || "Something went wrong",
          2000
        );
      }
    },
  });

  const handleDemoIdLoginClick = () => {
    setIsDemoLoading(true);

    if (!IpAddressData?.IpAddress) {
      setIsDemoLoading(false);
      return alert("Please turn off content blockers");
    }

    demoIdloginMutation.mutate({
      IpAddress: IpAddressData?.IpAddress,
      hostUrl: baseUrl,
    });
  };

  // Handle Toggle password visibility  -----------
  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <>
      <div className="w-full  bg-gradient-to-b h-full from-primaryBackground to-secondaryBackground">
        <div className="w-full flex flex-col justify-between min-h-screen">
          <div className="w-full flex justify-center items-center">
            <div className="flex flex-col items-center">
              <div className="py-2 md:py-8">
                <div className=" ">
                  <img
                    src={
                      whiteListData?.success
                        ? `https://ik.imagekit.io/0y8ndf2ljw/https://${
                            import.meta.env.VITE_S3_BUCKET_NAME
                          }.s3.${
                            import.meta.env.VITE_AWS_REGION
                          }.amazonaws.com/${whiteListData?.whiteListData?.Logo}`
                        : null
                    }
                    loading="lazy"
                    className="w-48"
                  />
                </div>
              </div>

              <div className="max-w-[90%] md:max-w-[70%] bg-white rounded-md py-4">
                <form onSubmit={handleSubmit(onSubmit)}>
                  <div className="text-primaryBackground text-2xl w-full flex items-center text-center justify-center gap-2 my-4">
                    <h4 className="">Login </h4>
                    <i className="fa-solid fa-hand-point-down"></i>
                  </div>

                  <div className="mb-4 px-4">
                    <div className="w-full border rounded-md flex justify-between">
                      <input
                        {...register("loginId", {
                          required: "*Required",
                        })}
                        type="text"
                        className="py-2 px-4 outline-none  w-full"
                        placeholder="Username"
                      />
                      <i className="bg-gray-300 text-right py-3 px-3 w-10 border-l fa-solid fa-user"></i>
                    </div>

                    {errors.loginId && (
                      <p className="error text-red-500">
                        {errors.loginId.message}
                      </p>
                    )}
                  </div>

                  <div className="mb-4 px-4">
                    <div className="border rounded-md flex justify-between w-full">
                      <input
                        {...register("password", {
                          required: "*Required",
                        })}
                        type={showPassword ? "text" : "password"}
                        className="py-2 px-4 outline-none w-full"
                        placeholder="Password"
                      />
                      <i
                        className={`cursor-pointer text-right py-1 px-3 text-xl ${
                          showPassword ? "ri-eye-fill" : "ri-eye-off-fill"
                        }`}
                        onClick={togglePasswordVisibility}
                      ></i>
                      <i className="bg-gray-300 text-right py-3 px-3 border-l fa-solid fa-key"></i>
                    </div>
                    {errors.password && (
                      <p className="error text-red-500">
                        {errors.password.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col w-full px-4">
                    <button
                      className="bg-primaryBackground hover:bg-primaryBackground90 py-2 rounded-md text-white text-lg flex"
                      type="submit"
                      disabled={IsLoading || IsDemoLoading}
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
                        } flex-auto w-64`}
                      >
                        Login{" "}
                      </span>
                      <span className="flex-auto m-auto mr-2">
                        <i className="fa-solid fa-right-to-bracket animate-slide-in"></i>
                      </span>
                    </button>
                    {whiteListData?.whiteListData?.websiteAccessSettings
                      ?.loginWithDemoIdFeature && (
                      <button
                        type="button"
                        onClick={handleDemoIdLoginClick}
                        disabled={IsLoading || IsDemoLoading}
                        className="bg-primaryBackground hover:bg-primaryBackground90 py-2 px rounded-md text-white text-lg flex my-2"
                      >
                        <span
                          className={`${
                            IsDemoLoading ? "block" : "hidden"
                          } flex-auto w-64`}
                        >
                          <img
                            src={cricketBall}
                            className="w-7 h-10 animate-spin m-auto"
                          />
                        </span>
                        <span
                          className={`${
                            IsDemoLoading ? "hidden" : "block"
                          } flex-auto w-64`}
                        >
                          Login with demo ID{" "}
                        </span>
                        <span className="flex-auto m-auto mr-2">
                          <i className="fa-solid fa-right-to-bracket animate-slide-in"></i>
                        </span>
                      </button>
                    )}
                  </div>

                  <div className="text-sm mt-2 mb-4 font-semibold uppercase text-center">
                    {whiteListData?.whiteListData?.websiteAccessSettings
                      .autoSignUpFeature ? (
                      <>
                        Don't have an account?{" "}
                        <span
                          onClick={() => navigate("/sign-up")}
                          className="text-black cursor-pointer text-lg bg-yellow-200 rounded-md p-2 underline"
                        >
                          Register Now
                        </span>
                      </>
                    ) : null}
                  </div>

                  <div className="text-sm text-center px-4">
                    This site is protected by reCAPTCHA and the Google{" "}
                    <span className="text-primaryBackground cursor-pointer">
                      Privacy Policy{" "}
                    </span>
                    and{" "}
                    <span className="text-primaryBackground cursor-pointer">
                      Terms of Service
                    </span>{" "}
                    apply.
                  </div>
                </form>
              </div>
            </div>
          </div>

          {/* Only For No Logged In User */}
          {whiteListData?.whiteListData?.websiteAccessSettings
            ?.whatsappNumber && (
            <div>
              <WhatsAppChatBot
                socialContacts={
                  whiteListData?.whiteListData?.websiteAccessSettings
                    ?.whatsappNumberData
                }
              />
            </div>
          )}

          <div className="fixed bottom-0 w-full flex flex-col md:flex-row items-center text-white text-lg  md:justify-between bg-primaryBackground px-4 py-2 shadow-[0_-4px_6px_0px_rgba(0,0,0,0.35)]">
            <div className="flex gap-4 w-full justify-between md:justify-start">
              <h3 className="whitespace-nowrap font-semibold underline text-center">
                Terms and Conditions
              </h3>
              <h3 className="whitespace-nowrap font-semibold underline text-center">
                Responsible Gaming
              </h3>
            </div>
            <div className="flex-1 text-2xl font-bold">24X7 Support</div>
            <div className="w-10 h-10 m-auto bg-white rounded-full flex justify-center items-center">
              <i className="text-primaryBackground fa-solid fa-message"></i>
            </div>
          </div>
        </div>
      </div>
      <GoogleAnalytics /> {/* Include the GoogleAnalytics component */}
      <WebsiteAnalytics /> {/* Include the GoogleAnalytics component */}
    </>
  );
};

export default SignIn;
