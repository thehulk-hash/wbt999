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
  const [captchaText, setCaptchaText] = useState("");
  const [captchaInput, setCaptchaInput] = useState("");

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

  // Generate captcha on component mount
  useEffect(() => {
    generateCaptcha();
  }, []);

  // Generate random captcha
  const generateCaptcha = () => {
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    setCaptchaText(randomNum.toString());
    setCaptchaInput("");
  };

  // Change meta data
  useEffect(() => {
    if (whiteListData) {
      // Change favicon
      const favicon = document.querySelector("link[rel='icon']");
      if (favicon && whiteListData?.whiteListData?.Logo) {
        favicon.href = `https://${import.meta.env.VITE_S3_BUCKET_NAME}.s3.${
          import.meta.env.VITE_AWS_REGION
        }.amazonaws.com/${whiteListData?.whiteListData?.Logo}`;
      }

      // Change the title dynamically
      if (whiteListData?.whiteListData?.CommonName) {
        document.title = whiteListData.whiteListData.CommonName;
      }
    }
  }, [whiteListData]);

  // Use the login useMutation hook
  const loginMutation = useMutation(Login, {
    onSuccess: (data) => {
      setIsLoading(false);
      if (data.success === true) {
        playSuccessSound();
        return authenticate(
          data,
          () => {
            navigate("/rules");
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

    // Validate captcha
    if (captchaInput !== captchaText) {
      setIsLoading(false);
      playErrorSound();
      ErrorPopup("Invalid captcha code", 2000);
      generateCaptcha();
      return;
    }

    if (!IpAddressData?.IpAddress) {
      setIsLoading(false);
      return alert("Please turn off content blockers");
    }

    loginMutation.mutate({
      loginId: data.loginId,
      password: data.password,
      IpAddress: IpAddressData?.IpAddress,
      hostUrl: baseUrl,
    });
  };

  // Handle Demo Id Login Button
  const demoIdloginMutation = useMutation(DemoIdLogin, {
    onSuccess: (data) => {
      setIsDemoLoading(false);
      if (data.success === true) {
        playSuccessSound();
        return authenticate(
          data,
          () => {
            navigate("/rules");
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

  // Handle Toggle password visibility
  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };


  return (
    <>
      <div id="wrapper" className="bg-white h-100 pt-80">
        <div className="container-fluid p-0 mt-lg-4 bg-white pb-3">
          <div className="m-auto login_stripe login-box-color">
          {/* <div className="col-lg-4 col-md-4 col-sm-6 col-xs-10   m-auto login_stripe login-box-color"> */}
            <h1 className="login_heading text-uppercase fw-bold text-white "
            >Play2020
             {/* {whiteListData?.whiteListData?.CommonName || "Play2020"}  */}
             </h1>            
            <form onSubmit={handleSubmit(onSubmit)} className="login-detail">
              {/* Username Field */}
              <div className="form-group mt-5">
                <div className="input-formGroup">
                  {/* <input
                    {...register("loginId", { required: "*Required" })}
                    type="text"
                    placeholder="Enter Username"
                    required
                    className="form-control"
                  /> */}
                  <input
                    {...register("loginId", { required: "This field is required" })}
                    type="text"
                    placeholder="Enter Username"
                    className="form-control"
                 
                  />
                </div>
                {errors.loginId && (
                  <p className="error text-red-500 text-[12px] mt-1">
                    {errors.loginId.message}
                  </p>
                )}
              </div>

              {/* Password Field */}
              <div className="form-group position-relative mt-5">
                <div className="input-formGroup">
                  <input
                    {...register("password", { required: "This field is required" })}
                    placeholder="Enter Password"
                    className="form-control"
                    type="password"
                  />
                </div>
                {errors.password && (
                  <p className="error text-red-500 text-[12px] mt-1">
                    {errors.password.message}
                  </p>
                )}
              </div>

              {/* CAPTCHA Section */}
              <div>
                <div className="simple_captcha">
                  <p className="captcls text-center d-flex justify-content-center" style={{ textAlign: "center", marginTop: "40px" }}>
                    {captchaText.split('').map((char, index) => (
                      <span key={index} className="G1">
                        {char}
                      </span>
                    ))}
                  </p>
                </div>
              </div>

              {/* CAPTCHA Input */}
              <div className="form-group position-relative mt-5">
                <div className="input-formGroup">
                  <input
                    name="captcha"
                    placeholder="Enter captcha"
                    required
                    className="form-control"
                    value={captchaInput}
                    onChange={(e) => setCaptchaInput(e.target.value)}
                    type="text"
                  />
                </div>
              </div>

              {/* Login Button */}
              <div className="d-flex justify-content-center mb-1 text mt-5">
                <button 
                  type="sbmit" 
                  className="btn loginButton"
                  disabled={IsLoading || IsDemoLoading}
                >
                  <span className="animate-btn">
                    {IsLoading ? "LOGGING IN..." : "LOG IN"}
                  </span>
                </button>

                {/* Demo Login Button */}
                {whiteListData?.whiteListData?.websiteAccessSettings?.loginWithDemoIdFeature && (
                  <button
                    type="button"
                    onClick={handleDemoIdLoginClick}
                    disabled={IsLoading || IsDemoLoading}
                    className="btn loginButton ms-2 d-flex justify-content-center"
                  >
                    <span className="animate-btn">
                      {IsDemoLoading ? "LOGGING IN..." : "DEMO LOGIN"}
                    </span>
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* WhatsApp Chat Bot */}
      {/* {whiteListData?.whiteListData?.websiteAccessSettings?.whatsappNumber && (
        <div>
          <WhatsAppChatBot
            socialContacts={
              whiteListData?.whiteListData?.websiteAccessSettings?.whatsappNumberData
            }
          />
        </div>
      )} */}

    </>
  );
};

export default SignIn;

//bfs666 proper view
// import React, { useEffect, useState } from "react";
// import { useForm } from "react-hook-form";
// import { DemoIdLogin, getWhiteListData, Login } from "../helpers/auth";
// import { authenticate } from "../helpers/auth";
// import { useMutation, useQuery } from "react-query";
// import { useNavigate } from "react-router-dom";
// import { useCookies } from "react-cookie";
// import cricketBall from "../assets/Cricket_ball.svg";
// import ErrorPopup from "../PopUps/ErrorPopup";
// import WhatsAppChatBot from "../whatsapp/whastappChatBot";
// import useWhiteListData from "../hook/useWhiteListData";
// import GoogleAnalytics from "./GoogleAnalytics";
// import WebsiteAnalytics from "./WebsiteAnalytics";
// import useIpAddressFinder from "../hook/useIpAddressFinder";
// import successSoundFile from "../assets/sounds/success.mp3";
// import errorSoundFile from "../assets/sounds/error.mp3";
// import { useSound } from "../hook/useSound";

// const SignIn = () => {
//   const [IsLoading, setIsLoading] = useState(false);
//   const [IsDemoLoading, setIsDemoLoading] = useState(false);
//   const [cookies, setCookie] = useCookies(["User"]);
//   const [showPassword, setShowPassword] = useState(false);
//   const [captchaText, setCaptchaText] = useState("");
//   const [captchaInput, setCaptchaInput] = useState("");

//   const navigate = useNavigate();

//   // Sound effects
//   const playSuccessSound = useSound(successSoundFile);
//   const playErrorSound = useSound(errorSoundFile);

//   // Custom hook for white list data
//   const { baseUrl, whiteListData, isLoading, error } = useWhiteListData();

//   // Custom hook for ip data
//   const { IpAddressData, isLoading: isLoadingIp } = useIpAddressFinder();

//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//   } = useForm();

//   // Generate captcha on component mount
//   useEffect(() => {
//     generateCaptcha();
//   }, []);

//   // Generate random captcha
//   const generateCaptcha = () => {
//     const randomNum = Math.floor(1000 + Math.random() * 9000);
//     setCaptchaText(randomNum.toString());
//     setCaptchaInput("");
//   };

//   // Change meta data
//   useEffect(() => {
//     if (whiteListData) {
//       // Change favicon
//       const favicon = document.querySelector("link[rel='icon']");
//       if (favicon && whiteListData?.whiteListData?.Logo) {
//         favicon.href = `https://${import.meta.env.VITE_S3_BUCKET_NAME}.s3.${
//           import.meta.env.VITE_AWS_REGION
//         }.amazonaws.com/${whiteListData?.whiteListData?.Logo}`;
//       }

//       // Change the title dynamically
//       if (whiteListData?.whiteListData?.CommonName) {
//         document.title = whiteListData.whiteListData.CommonName;
//       }
//     }
//   }, [whiteListData]);

//   // Use the login useMutation hook
//   const loginMutation = useMutation(Login, {
//     onSuccess: (data) => {
//       setIsLoading(false);
//       if (data.success === true) {
//         playSuccessSound();
//         return authenticate(
//           data,
//           () => {
//             navigate("/rules");
//           },
//           setCookie
//         );
//       }
//       if (data.success === false) {
//         playErrorSound();
//         return ErrorPopup(
//           data?.error ||
//             data?.errors ||
//             data?.msg ||
//             data?.message ||
//             "Something went wrong",
//           2000
//         );
//       } else {
//         playErrorSound();
//         return ErrorPopup("Something went wrong", 2000);
//       }
//     },
//     onError: (error) => {
//       setIsLoading(false);
//       playErrorSound();
//       if (error instanceof TypeError && error.message === "Failed to fetch") {
//         return ErrorPopup("Currently offline", 2000);
//       } else {
//         return ErrorPopup(
//           error?.message || error?.error || "Something went wrong",
//           2000
//         );
//       }
//     },
//   });

//   const onSubmit = (data) => {
//     setIsLoading(true);

//     // Validate captcha
//     if (captchaInput !== captchaText) {
//       setIsLoading(false);
//       playErrorSound();
//       ErrorPopup("Invalid captcha code", 2000);
//       generateCaptcha();
//       return;
//     }

//     if (!IpAddressData?.IpAddress) {
//       setIsLoading(false);
//       return alert("Please turn off content blockers");
//     }

//     loginMutation.mutate({
//       loginId: data.loginId,
//       password: data.password,
//       IpAddress: IpAddressData?.IpAddress,
//       hostUrl: baseUrl,
//     });
//   };

//   // Handle Demo Id Login Button
//   const demoIdloginMutation = useMutation(DemoIdLogin, {
//     onSuccess: (data) => {
//       setIsDemoLoading(false);
//       if (data.success === true) {
//         playSuccessSound();
//         return authenticate(
//           data,
//           () => {
//             navigate("/rules");
//           },
//           setCookie
//         );
//       }
//       if (data.success === false) {
//         playErrorSound();
//         return ErrorPopup(
//           data?.error ||
//             data?.errors ||
//             data?.msg ||
//             data?.message ||
//             "Something went wrong",
//           2000
//         );
//       } else {
//         playErrorSound();
//         return ErrorPopup("Something went wrong", 2000);
//       }
//     },
//     onError: (error) => {
//       setIsDemoLoading(false);
//       playErrorSound();
//       if (error instanceof TypeError && error.message === "Failed to fetch") {
//         return ErrorPopup("Currently offline", 2000);
//       } else {
//         return ErrorPopup(
//           error?.message || error?.error || "Something went wrong",
//           2000
//         );
//       }
//     },
//   });

//   const handleDemoIdLoginClick = () => {
//     setIsDemoLoading(true);

//     if (!IpAddressData?.IpAddress) {
//       setIsDemoLoading(false);
//       return alert("Please turn off content blockers");
//     }

//     demoIdloginMutation.mutate({
//       IpAddress: IpAddressData?.IpAddress,
//       hostUrl: baseUrl,
//     });
//   };

//   // Handle Toggle password visibility
//   const togglePasswordVisibility = () => {
//     setShowPassword(!showPassword);
//   };

//   return (
//     <>
//       <div className="container set-login-page-bg-color overflow-y-hidden ">
//         <div className="row login-sub-container">
//           <div className="col-lg-4 col-md-4 col-sm-6 col-xs-10 col-centered login_stripe login-box-color">
            
//             {/* Logo Section */}
//             {/* <div className="py-4 text-center">
//               <img
//                 src={
//                   whiteListData?.success
//                     ? `https://ik.imagekit.io/0y8ndf2ljw/https://${
//                         import.meta.env.VITE_S3_BUCKET_NAME
//                       }.s3.${
//                         import.meta.env.VITE_AWS_REGION
//                       }.amazonaws.com/${whiteListData?.whiteListData?.Logo}`
//                     : null
//                 }
//                 loading="lazy"
//                 className="w-48 mx-auto"
//                 alt="Logo"
//               />
//             </div> */}

//             <h1 className="login_heading">LOG IN</h1>            
//             <form onSubmit={handleSubmit(onSubmit)}>
//               {/* Hidden inputs for form compatibility */}
//               <div style={{ display: "none" }}>
//                 <input name="utf8" type="hidden" defaultValue="✓" />
//                 <input
//                   name="authenticity_token"
//                   type="hidden"
//                   defaultValue="MuYYMyqdzesFeG7ryuPg86X+xYlZrmlx8rBMbV7MQUs="
//                 />
//               </div>              
//               <h4
//                 id="errortext"
//                 style={{
//                   color: "#FB3A3A !important",
//                   fontSize: "12px !important",
//                   fontWeight: "600 !important",
//                   letterSpacing: "1px"
//                 }}
//               ></h4>
              
//               {/* Username Field */}
//               <div className="row">
//                 <div className="col-lg-9 col-md-9 col-sm-10 col-xs-10 col-centered">
//                   <input
//                     {...register("loginId", { required: "*Required" })}
//                     id="user_user_name"
//                     placeholder="User Name"
//                     required
//                     type="text"
//                     className=" text-sm login_text_field form-control"
//                     style={{ textTransform: "uppercase" }}
//                   />
//                   {errors.loginId && (
//                     <p className="error text-red-500 text-[14px] mt-1">
//                       {errors.loginId.message}
//                     </p>
//                   )}
//                   <br />
//                 </div>
//               </div>

//               {/* Password Field */}
//               <div className="row">
//                 <div className="col-lg-9 col-md-9 col-sm-10 col-xs-10 col-centered">
//                   <div className="relative">
//                     <input
//                       {...register("password", { required: "*Required" })}
//                       id="user_password"
//                       placeholder="Password"
//                       required
//                       type={showPassword ? "text" : "password"}
//                       className="form-control login_text_field"
//                     />
//                     <button
//                       type="button"
//                       className="absolute inset-y-0 right-0 pr-3 flex items-center"
//                       onClick={togglePasswordVisibility}
//                     >
//                       {/* <i className={`text-gray-500 ${showPassword ? "ri-eye-fill" : "ri-eye-off-fill"}`}></i> */}
//                     </button>
//                   </div>
//                   {errors.password && (
//                     <p className="error text-red-500 text-sm mt-1">
//                       {errors.password.message}
//                     </p>
//                   )}
//                   <br />
//                 </div>
//               </div>

//               {/* CAPTCHA Section */}
//               <div className="row">
//                 <div className="col-lg-9 col-md-9 col-sm-10 col-xs-10 col-centered">
//                   <div className="simple_captcha">
//                     <p
//                       style={{
//                         fontFamily: "'Raleway', sans-serif",
//                         letterSpacing: "6px",
//                         background: "#fff",
//                         color: "#58825a",
//                         fontSize: "20px",
//                         textAlign: "center",
//                         fontWeight: "600",
//                         width: "120px",
//                         height: "44px",
//                         margin: "0 auto",
//                         // lineHeight: "44px"
//                       }}
//                     >
//                       {captchaText.split('').map((char, index) => (
//                         <span key={index} className="G1">
//                           {char}
//                         </span>
//                       ))}
//                     </p>
//                     <br />
//                     <div className="simple_captcha_field">
//                       <input
//                         name="username"
//                         type="number"
//                         id="validate2"
//                         className="form-control"
//                         style={{ display: "none" }}
//                       />
//                       <input
//                         id="captcha"
//                         placeholder="Enter Number"
//                         type="text"
//                         name="createdon"
//                         className="form-control"
//                         value={captchaInput}
//                         onChange={(e) => setCaptchaInput(e.target.value)}
//                         required
//                         style={{
//                           textAlign: "start"
//                         }}
//                       />
//                       <input type="hidden" />
//                     </div>
//                   </div>
//                   <br />
//                 </div>
//               </div>

//               {/* Login Button */}
//               <input
//                 name="commit"
//                 type="submit"
//                 value={IsLoading ? "" : "LOG IN"}
//                 className="btn btn-danger purp_btn "
//                 disabled={IsLoading || IsDemoLoading}
//                 style={{
//                   // width: "100%",
//                   // marginBottom: "15px"
//               // textAlign:'left',
//                 }}
//               />
              
//               {IsLoading && (
//                 <div className="text-center">
//                   {/* <img
//                     src={cricketBall}
//                     className="w-7 h-10 animate-spin mx-auto"
//                     alt="Loading"
//                   /> */}
//                 </div>
//               )}

//               {/* Demo ID Login Button */}
//               {/* {whiteListData?.whiteListData?.websiteAccessSettings?.loginWithDemoIdFeature && (
//                 <button
//                   type="button"
//                   onClick={handleDemoIdLoginClick}
//                   disabled={IsLoading || IsDemoLoading}
//                   className="btn btn-danger purp_btn d-inline-block"
//                   style={{
//                     // width: "100%",
//                     // marginBottom: "15px"
//                   }}
//                 >
//                   {IsDemoLoading ? (
//                    <> 
//                    <img
//                       src={""}
//                       className="w-6 h-6 animate-spin mx-auto"
//                       alt="Loading"
//                     />
//                     </>
//                   ) : (
//                     "Login with demo ID"
//                   )}
//                 </button>
//               )} */}

//               {/* <h5
//                 id="loginMessage"
//                 style={{ color: "#fff", fontWeight: "bold", textAlign: "center" }}
//               >
//                 -
//               </h5> */}

//                {whiteListData?.whiteListData?.websiteAccessSettings?.loginWithDemoIdFeature && (
//                 <button
//                   type="button"
//                   onClick={handleDemoIdLoginClick}
//                   disabled={IsLoading || IsDemoLoading}
//                   className="btn btn-danger purp_btn d-inline-block ms-2"
//                   style={{
//                     // width: "100%",
//                     // marginBottom: "15px"
//                   }}
//                 >
//                   {IsDemoLoading ? (
//                    <> 
//                    {/* <img
//                       src={""}
//                       className="w-6 h-6 animate-spin mx-auto"
//                       alt="Loading"
//                     /> */}
//                     </>
//                   ) : (
//                     "Login with demo ID"
//                   )}
//                 </button>
//               )}
//             </form>

//             {/* Register Link */}
//             {/* <div className="text-center mt-3">
//               {whiteListData?.whiteListData?.websiteAccessSettings?.autoSignUpFeature ? (
//                 <div className="text-sm font-semibold uppercase">
//                   Don't have an account?{" "}
//                   <span
//                     onClick={() => navigate("/sign-up")}
//                     className="cursor-pointer text-lg bg-yellow-200 rounded-md p-2 underline"
//                   >
//                     Register Now
//                   </span>
//                 </div>
//               ) : null}
//             </div> */}

//             {/* Privacy Policy */}
//             {/* <div className="text-sm text-center px-4 mt-3">
//               This site is protected by reCAPTCHA and the Google{" "}
//               <span className="text-primaryBackground cursor-pointer">
//                 Privacy Policy{" "}
//               </span>
//               and{" "}
//               <span className="text-primaryBackground cursor-pointer">
//                 Terms of Service
//               </span>{" "}
//               apply.
//             </div> */}
//           </div>
//         </div>
//       </div>

//       {/* WhatsApp Chat Bot */}
//       {/* {whiteListData?.whiteListData?.websiteAccessSettings?.whatsappNumber && (
//         <div>
//           <WhatsAppChatBot
//             socialContacts={
//               whiteListData?.whiteListData?.websiteAccessSettings?.whatsappNumberData
//             }
//           />
//         </div>
//       )} */}

//       {/* Footer Section */}
//       {/* <div className="fixed bottom-0 w-full flex flex-col md:flex-row items-center text-white text-lg md:justify-between bg-primaryBackground px-4 py-2 shadow-[0_-4px_6px_0px_rgba(0,0,0,0.35)]">
//         <div className="flex gap-4 w-full justify-between md:justify-start">
//           <h3 className="whitespace-nowrap font-semibold underline text-center cursor-pointer">
//             Terms and Conditions
//           </h3>
//           <h3 className="whitespace-nowrap font-semibold underline text-center cursor-pointer">
//             Responsible Gaming
//           </h3>
//         </div>
//         <div className="flex-1 text-2xl font-bold text-center">24X7 Support</div>
//         <div className="w-10 h-10 m-auto bg-white rounded-full flex justify-center items-center cursor-pointer">
//           <i className="text-primaryBackground fa-solid fa-message"></i>
//         </div>
//       </div> */}

//       {/* <GoogleAnalytics />
//       <WebsiteAnalytics /> */}
//     </>
//   );
// };

// export default SignIn;
