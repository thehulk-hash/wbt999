import React, { useState } from "react";
import { decodedTokenData, signout, updatePassword } from "../helpers/auth";
import { useMutation } from "react-query";
import ErrorPopup from "../PopUps/ErrorPopup";
import Swal from "sweetalert2";
import { useCookies } from "react-cookie";
import cricketBall from "../assets/Cricket_ball.svg";
import { useNavigate } from "react-router-dom";

const ChangePasswordPopup = ({ setChangPassPop }) => {
  const [cookies, setCookie, removeCookie] = useCookies(["user"]);

  const { PersonalDetails, userId } = decodedTokenData(cookies) || {};

  const [isLoading, setIsLoading] = useState(false);

  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const updatePasswordMutation = useMutation(updatePassword, {
    onSuccess: (data) => {
      setIsLoading(false);
      if (data.success === true) {
        Swal.fire({
          icon: "success",
          title: "Password Updated",
          confirmButtonText: "Ok",
          confirmButtonColor: "#33996A",
          target: document.getElementById("passwordModal"),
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
            handlerSignOut();
          }
        });
      } else {
        return ErrorPopup(
          data?.error || data?.errors || "Something went wrong",
          2000,
          document.getElementById("passwordModal")
        );
      }
    },
    onError: (error) => {
      setIsLoading(false);
      return ErrorPopup(
        error || "Something went wrong",
        2000,
        document.getElementById("passwordModal")
      );
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    const formData = new FormData(e.target);

    if (formData.get("Newpassword") !== formData.get("Confirmpassword")) {
      ErrorPopup(
        "Passwords Mismatched",
        2000,
        document.getElementById("passwordModal")
      );
      return setIsLoading(false);
    }

    updatePasswordMutation.mutate({
      cookies,
      currentPassword: formData.get("Currentpassword"),
      newPassword: formData.get("Newpassword"),
    });
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handlerSignOut = () => {
    signout(userId, removeCookie, () => {
      navigate("/sign-in");
      return null;
    });
  };

  return (
    <div className="w-full h-full border border-info" id="passwordModal">
      <div className="w-full flex justify-center items-center">
        <div className="w-full md:w-1/3">
          <form onSubmit={handleSubmit}>
            <div className="w-full  py-2 px-4 bg-primaryBackground text-xl font-bold text-white flex justify-between items-center">
              <h3>Change Password</h3>
              <i
                onClick={() =>
                  setChangPassPop(PersonalDetails?.idIsActive ? false : true)
                }
                className="cursor-pointer fa-solid fa-xmark"
              ></i>
            </div>

            <div className="w-full bg-white p-4">
              <div className="flex gap-1 flex-col mb-2">
                <label className="text-lg">Current Password</label>
                <div className="w-full border rounded-md flex justify-between">
                  <input
                    name="Currentpassword"
                    type={showPassword ? "text" : "password"}
                    required
                    className="outline-none px-2 py-1 w-full"
                  />
                  <i
                    class={`cursor-pointer text-right py-1 px-3 text-xl ${
                      showPassword ? "ri-eye-fill" : "ri-eye-off-fill"
                    }`}
                    onClick={togglePasswordVisibility}
                  ></i>
                </div>
              </div>
              <div className="flex gap-1 flex-col mb-2">
                <label className="text-lg">New Password</label>
                <div className="w-full border rounded-md flex justify-between">
                  <input
                    name="Newpassword"
                    type={showPassword ? "text" : "password"}
                    required
                    className="outline-none px-2 py-1 w-full"
                  />
                  <i
                    class={`cursor-pointer text-right py-1 px-3 text-xl ${
                      showPassword ? "ri-eye-fill" : "ri-eye-off-fill"
                    }`}
                    onClick={togglePasswordVisibility}
                  ></i>
                </div>
              </div>
              <div className="flex gap-1 flex-col mb-2">
                <label className="text-lg">Confirm Password</label>
                <div className="w-full border rounded-md flex justify-between">
                  <input
                    name="Confirmpassword"
                    type={showPassword ? "text" : "password"}
                    required
                    className="outline-none px-2 py-1 w-full"
                  />
                  <i
                    class={`cursor-pointer text-right py-1 px-3 text-xl ${
                      showPassword ? "ri-eye-fill" : "ri-eye-off-fill"
                    }`}
                    onClick={togglePasswordVisibility}
                  ></i>
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full px-2 py-2 bg-primaryBackground hover:opacity-[0.90] text-white my-4 flex items-center justify-center"
                >
                  {isLoading ? (
                   <>
                    {/* <img
                      src={cricketBall}
                      className="w-7 h-10 animate-spin"
                      alt="Loading"
                    /> */}
                    </>
                  ) : (
                    <div className="flex gap-4">
                      <span className="text-center">Submit</span>
                      <span className={`flex-auto w-14 text-end`}>
                        <i className="fa-solid fa-right-to-bracket animate-slide-in"></i>
                      </span>
                    </div>
                  )}
                </button>
                {PersonalDetails?.idIsActive == false && (
                  <button
                    type="button"
                    onClick={handlerSignOut}
                    className="w-full px-2 py-2 bg-red-600 hover:opacity-[0.90] text-white my-4 flex items-center justify-center"
                  >
                    Log-Out <i class="ri-logout-box-r-line ml-1"></i>
                  </button>
                )}
              </div>
            </div>
          </form>
        </div>
      </div>

      
    </div>
  );
};

export default ChangePasswordPopup;
