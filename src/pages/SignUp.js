import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { getWhiteListData, Login, Register } from "../helpers/auth";
import { authenticate } from "../helpers/auth";
import { useMutation, useQuery } from "react-query";
import { useNavigate } from "react-router-dom";
import { useCookies } from "react-cookie";
import Swal from "sweetalert2";
import cricketBall from "../assets/Cricket_ball.svg";
import ErrorPopup from "../PopUps/ErrorPopup";
import WhatsAppChatBot from "../whatsapp/whastappChatBot";
import useWhiteListData from "../hook/useWhiteListData";
import CountryList from "country-list-with-dial-code-and-flag";
import { io } from "socket.io-client";
import GoogleAnalytics from "./GoogleAnalytics";
import successSoundFile from "../assets/sounds/success.mp3";
import errorSoundFile from "../assets/sounds/error.mp3";
import { useSound } from "../hook/useSound";

const SignUp = () => {
  const [IsLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const [cookies, setCookie] = useCookies(["User"]);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [socket, setSocket] = useState(null);

  const countryData = CountryList.getAll();
  const [selectedFlag, setSelectedFlag] = useState(
    countryData.find((country) => country.code === "IN")?.data.flag
  );
  const [selectedDialCode, setSelectedDialCode] = useState(
    countryData.find((country) => country.code === "IN")?.data.dial_code
  );

  // Sound effects
  const playSuccessSound = useSound(successSoundFile);
  const playErrorSound = useSound(errorSoundFile);

  // Custom hook for white list data
  const { baseUrl, whiteListData, isLoading, error } = useWhiteListData();

  //handle country change
  const handleCountryChange = (e) => {
    const selectedCountry = countryData.find(
      (country) => country?.dial_code === e.target.value
    );
    setSelectedFlag(selectedCountry.flag);
    setSelectedDialCode(selectedCountry.dial_code);
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
    getValues,
    reset,
  } = useForm();

  // Change meta data
  useEffect(() => {
    if (whiteListData) {
      // Change favicon
      const favicon = document.querySelector("link[rel='icon']");
      if (favicon && whiteListData?.whiteListData?.Logo) {
        favicon.href = `${import.meta.env.VITE_SERVER_URL}/${
          whiteListData.whiteListData.Logo
        }`;
      }

      // Change the title dynamically
      if (whiteListData?.whiteListData?.CommonName) {
        document.title = whiteListData.whiteListData.CommonName;
      }
    }
  }, [whiteListData]); // Runs when whiteListData changes

  // CHECK USER EXISTS ----------------------------------------------------------------
  const [userExists, setUserExists] = useState(null);

  const [userIdCheckTimer, setUserIdCheckTimer] = useState(null);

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
      socket.on("loginIdCheck", (exists) => {
        setUserExists(exists);
      });
    }
  }, [socket]);

  // Effect for cleaning up the timer
  useEffect(() => {
    return () => {
      if (userIdCheckTimer) clearTimeout(userIdCheckTimer);
    };
  }, [userIdCheckTimer]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    // Emit socket event if the field is 'loginId'
    if (name === "loginId" && socket) {
      // Clear the previous timer if it exists
      if (userIdCheckTimer) clearTimeout(userIdCheckTimer);

      // Set a new timer to debounce the socket call
      const newTimer = setTimeout(() => {
        socket.emit("checkLoginId", value, whiteListData?.whiteListData?._id);
      }, 300); // Adjust the debounce delay if necessary

      setUserIdCheckTimer(newTimer);
    }
  };

  // ---------------------------------------------------------------- CHECK USER EXISTS

  // Use the useMutation hook
  const registerMutation = useMutation(Register, {
    onSuccess: (data) => {
      setIsLoading(false);

      if (data.success === true) {
        playSuccessSound();
        Swal.fire({
          icon: "success",
          title: data.msg || "Registered Successfully",
          html: `
                <div id="swal-html-content">
                  <div style="color: #DC2626; font-weight: bold; cursor: pointer; padding: 5px;">
                    *** Please do not refresh the page ***
                  </div>
                  <br>
                  <div style="padding: 10px;">
                    <strong>Login Credentials:</strong>
                    <table style="width: 100%; padding: 10px; border-collapse: collapse; border: 1px solid #ccc; margin-bottom: 5px;">
                      <tr style="border-bottom: 1px solid #ccc;">
                        <td style="font-weight: bold; color: #333; padding: 5px 10px; border-right: 1px solid #ccc;">Login ID:</td>
                        <td style="color: black; font-weight: bold; padding: 5px 10px; word-wrap: break-word; max-width: 200px; user-select: text;">
                          ${data.UserInformation.loginId}
                        </td>
                      </tr>
                      <tr>
                        <td style="font-weight: bold; color: #333; padding: 5px 10px; border-right: 1px solid #ccc;">Password:</td>
                        <td style="color: black; font-weight: bold; padding: 5px 10px; word-wrap: break-word; max-width: 200px; user-select: text;">
                          ${data.UserInformation.password}
                        </td>
                      </tr>
                    </table>
                    <span>Take Screenshot | Save It.</span>
                    <i id="screenshot-icon" class="ri-screenshot-2-fill" style="color: #22C55E; cursor: pointer;"></i>
                  </div>
                </div>
              `,
          confirmButtonText: "Sign In",
          confirmButtonColor: "#33996A",
          target: document.getElementById("signupModal"),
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
            // Reset the form values after confirmation
            reset(); // This clears the form
            window.location.href = "/sign-in"; // Navigate to sign-in page
          }
        });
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
    const {
      loginId,
      password,
      confirmPassword,
      countryCode,
      mobile,
      referallCode,
    } = data;

    if (password !== confirmPassword) {
      // if confirmPassword is not same as password
      setIsLoading(false);
      playErrorSound();
      return ErrorPopup("Password and Confirm Password should be same", 2000);
    }

    registerMutation.mutate({
      loginId,
      password,
      hostUrl: baseUrl,
      countryCode,
      mobile,
      referallCode,
    });
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="w-full h-dvh bg-gradient-to-b from-primaryBackground to-secondaryBackground">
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
                        }.s3.${import.meta.env.VITE_AWS_REGION}.amazonaws.com/${
                          whiteListData?.whiteListData?.Logo
                        }`
                      : null
                  }
                  loading="lazy"
                  className="w-48"
                />
              </div>
            </div>

            <div className="max-w-[90%] md:max-w-[70%] bg-white rounded-md py-4">
              <form onSubmit={handleSubmit(onSubmit)} id="signupModal">
                <div className="text-primaryBackground text-2xl w-full flex items-center text-center justify-center gap-2 my-4">
                  <h4 className="">Register </h4>
                  <i className="fa-solid fa-hand-point-down"></i>
                </div>

                <div className="mb-4 px-4">
                  <div className="w-full border rounded-md flex justify-between">
                    <input
                      {...register("loginId", {
                        required: "*Required",
                      })}
                      onChange={handleChange}
                      type="text"
                      className="py-2 px-4 outline-none  w-full"
                      placeholder="Username"
                    />
                    <i className="bg-gray-300 text-right py-3 px-3 w-10 border-l fa-solid fa-user"></i>
                  </div>

                  {userExists !== null && (
                    <p
                      className={userExists ? "text-red-500" : "text-green-500"}
                    >
                      {userExists ? "❌ User already exists" : "️✅ Available"}
                    </p>
                  )}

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
                <div className="mb-4 px-4">
                  <div className="border rounded-md flex justify-between w-full">
                    <input
                      {...register("confirmPassword", {
                        required: "*Required",
                      })}
                      type={showConfirmPassword ? "text" : "password"}
                      className="py-2 px-4 outline-none w-full"
                      placeholder="Confirm Password"
                    />
                    <i
                      className={`cursor-pointer text-right py-1 px-3 text-xl ${
                        showConfirmPassword ? "ri-eye-fill" : "ri-eye-off-fill"
                      }`}
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                    ></i>
                    <i className="bg-gray-300 text-right py-3 px-3 border-l fa-solid fa-key"></i>
                  </div>
                  {errors.confirmPassword && (
                    <p className="error text-red-500">
                      {errors.confirmPassword.message}
                    </p>
                  )}
                </div>

                <div className="mb-4 px-4">
                  <div className="w-full border rounded-md flex items-center">
                    <span className="px-2 cursor-pointer text-2xl">
                      {selectedFlag}
                    </span>
                    <select
                      className="max-w-5 outline-none border-r bg-white"
                      {...register("countryCode", { required: "*Required" })}
                      value={selectedDialCode}
                      onChange={(e) => {
                        const selectedCode = e.target.value;
                        setSelectedDialCode(selectedCode);
                        handleCountryChange(e);
                      }}
                    >
                      {countryData.map((country, index) => (
                        <option key={index} value={country.data.dial_code}>
                          {country.data.name} ({country.data.dial_code})
                        </option>
                      ))}
                    </select>

                    <input
                      {...register("mobile", {
                        required: "*Required",
                      })}
                      type="text"
                      className="py-2 px-4 outline-none w-full"
                      placeholder={`Mobile Number ${
                        selectedDialCode ? `(${selectedDialCode})` : ""
                      }`}
                    />
                    <i className="bg-gray-300 text-right py-3 px-3 w-10 border-l fa-solid fa-phone"></i>
                  </div>

                  {errors.mobile && (
                    <p className="error text-red-500">
                      {errors.mobile.message}
                    </p>
                  )}
                </div>

                <div className="mb-4 px-4">
                  <div className="border rounded-md flex justify-between w-full">
                    <input
                      {...register("referallCode")}
                      type={"text"}
                      className="py-2 px-4 outline-none w-full"
                      placeholder="Referall Code (Optional)"
                    />
                    <i className="bg-gray-300 text-right py-3 px-3 border-l fa-solid fa-tag"></i>
                  </div>
                  {errors.referallCode && (
                    <p className="error text-red-500">
                      {errors.referallCode.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-col w-full px-4">
                  <button
                    className="bg-primaryBackground hover:bg-primaryBackground90 py-2 mb-2 rounded-md text-white text-lg flex"
                    type="submit"
                    disabled={IsLoading}
                  >
                    <span
                      className={`${
                        IsLoading ? "block" : "hidden"
                      } flex-auto w-64`}
                    >
                      <img
                        src={""}
                        className="w-7 h-10 animate-spin m-auto"
                      />
                    </span>
                    <span
                      className={`${
                        IsLoading ? "hidden" : "block"
                      } flex-auto w-64`}
                    >
                      Register Now{" "}
                    </span>
                    <span className="flex-auto m-auto mr-2">
                      <i className="fa-solid fa-right-to-bracket animate-slide-in"></i>
                    </span>
                  </button>
                </div>

                <div className="text-sm mt-2 mb-4 font-semibold uppercase text-center px-4">
                  Already Registered?{" "}
                  <span
                    onClick={() => navigate("/sign-in")}
                    className="text-black cursor-pointer text-lg bg-yellow-200 rounded-md p-2 underline"
                  >
                    Login Here
                  </span>
                </div>
                <div className="text-sm mt-2 text-center px-4">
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
      </div>
      <GoogleAnalytics /> {/* Include the GoogleAnalytics component */}
    </div>
  );
};

export default SignUp;
