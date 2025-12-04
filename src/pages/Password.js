
import React, { useState } from "react";
import { decodedTokenData, signout, updatePassword } from "../helpers/auth";
import { useMutation } from "react-query";
import ErrorPopup from "../PopUps/ErrorPopup";
import Swal from "sweetalert2";
import { useCookies } from "react-cookie";
import cricketBall from "../assets/Cricket_ball.svg";
import { useNavigate } from "react-router-dom";

const ChangePasswordPage = () => {
  const [cookies, setCookie, removeCookie] = useCookies(["user"]);
  const { PersonalDetails, userId } = decodedTokenData(cookies) || {};
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState({
    current: false,
    new: false,
    confirm: false
  });
  const [formErrors, setFormErrors] = useState({});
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
        setFormErrors({
          main: data?.error || data?.errors || "Something went wrong"
        });
      }
    },
    onError: (error) => {
      setIsLoading(false);
      setFormErrors({
        main: error || "Something went wrong"
      });
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setFormErrors({});

    const formData = new FormData(e.target);
    const currentPassword = formData.get("currentPassword");
    const newPassword = formData.get("newPassword");
    const confirmPassword = formData.get("confirmPassword");

    // Validation
    if (newPassword !== confirmPassword) {
      setFormErrors({
        confirmPassword: "Passwords do not match"
      });
      setIsLoading(false);
      return;
    }

    if (newPassword.length < 6) {
      setFormErrors({
        newPassword: "Password must be at least 6 characters long"
      });
      setIsLoading(false);
      return;
    }

    updatePasswordMutation.mutate({
      cookies,
      currentPassword,
      newPassword,
    });
  };

  const togglePasswordVisibility = (field) => {
    setShowPassword(prev => ({
      ...prev,
      [field]: !prev[field]
    }));
  };

  const handlerSignOut = () => {
    signout(userId, removeCookie, () => {
      navigate("/sign-in");
      return null;
    });
  };

  return (
    <div className="content-page m-0 w-full">
      <div className="content">
        <div className="container chng-pass-container" style={{background:'var(--background-color)',boxShadow:'0 0 0 0'}}>
          <div className="row content-top-padding mx-0 px-2 px-md-0 mt-4 mt-md-5 py-5">
            <div className="col-lg-4 col-md-4 col-sm-6 col-xs-10 mx-auto login_stripe change-password-box-color"
            style={{
              boxSizing:' border-box',
              fontFamily:'open sans, sans-serif ',
              width: '380px',
              margin:' 0 auto',
              boxShadow:' 0 1px 10px 1px rgba(0, 0, 0, 0.3)',
              borderRadius: '3px',
              backgroundColor: 'var(--bg_white)' ,
              padding: '0 0 30px' ,
              position: 'inherit' ,
            }}>
              <h1 className="login_heading"
              //  style={{
              //       height: '100px',
              //      width: '100%',
              //     fontSize: '24px',
              //     fontWeight: '500',
              //     fontFamily: 'open sans, sans-serif ',
              //     textAlign: center,
              //     background: 'var(--bg_theme_color)',
              //     color:' var(--text_white)',
              //     lineHeight: '100px',
              //     borderRadius: '3px 3px 0 0',
              //     boxShadow: '0 2px 5px 1px #0003',
              //     letterSpacing: '2px',
              //     marginTop: '0',
              //     paddingBottom: '25px',
              // }}
             >Change Password</h1>
              
              {formErrors.main && (
                <div className="error-message text-center mb-3" style={{color: 'red'}}>
                  {formErrors.main}
                </div>
              )}

              <form onSubmit={handleSubmit} className="pt-2 form-password-change">
                <div className="form-group mb-4 position-relative">
                  <input 
                    name="currentPassword"
                    type={showPassword.current ? "text" : "password"}
                    placeholder="OLD PASSWORD"
                    className="form-control"
                    required
                  />
                  {/* <i
                    className={`password-toggle-icon position-absolute ${
                      showPassword.current ? "ri-eye-fill" : "ri-eye-off-fill"
                    }`}
                    style={{right: '15px', top: '50%', transform: 'translateY(-50%)', cursor: 'pointer'}}
                    onClick={() => togglePasswordVisibility('current')}
                  ></i> */}
                </div>

                <div className="form-group mb-4 position-relative fg-2">
                  <input 
                    name="newPassword"
                    type={showPassword.new ? "text" : "password"}
                    placeholder="NEW PASSWORD"
                    className="form-control"
                    style={{borderRadius: 'none'}}
                    required
                  />
                  {/* <i
                    className={`password-toggle-icon position-absolute ${
                      showPassword.new ? "ri-eye-fill" : "ri-eye-off-fill"
                    }`}
                    style={{right: '15px', top: '50%', transform: 'translateY(-50%)', cursor: 'pointer'}}
                    onClick={() => togglePasswordVisibility('new')}
                  ></i> */}
                </div>

                <div className="form-group mb-4 position-relative fg-2">
                  <input 
                    name="confirmPassword"
                    type={showPassword.confirm ? "text" : "password"}
                    placeholder="CONFIRM PASSWORD"
                    className="form-control"
                    required
                  />
                  {/* <i
                    className={`password-toggle-icon position-absolute ${
                      showPassword.confirm ? "ri-eye-fill" : "ri-eye-off-fill"
                    }`}
                    style={{right: '15px', top: '50%', transform: 'translateY(-50%)', cursor: 'pointer'}}
                    onClick={() => togglePasswordVisibility('confirm')}
                  ></i> */}
                </div>

                <div className="form-group mb-4 text-center">
                  <button 
                    type="submit" 
                    disabled={isLoading}
                    className="btn btn-danger main-btn-passwoed-change change_password_btn"
                    style={{
                      border: 'none',
                      background: 'var(--bg_theme_color)',
                      cursor: 'pointer',
                      borderRadius: '3px',
                      padding: '10px',
                      // width: '320px',
                      color: 'var(--text_white)',
                      boxShadow: '0 3px 6px #0003',
                      fontSize: '12px' ,
                      letterSpacing: '2px',
                    }}
                  >
                    {isLoading ? (
                      <img
                        src=""
                        className="loading-spinner"
                        alt="Loading"
                      />
                    ) : (
                      "Done"
                    )}
                  </button>
                </div>
              </form>

              {PersonalDetails?.idIsActive === false && (
                <div className="text-center mt-3">
                  <button
                    type="button"
                    onClick={handlerSignOut}
                    className="btn btn-outline-secondary  logout-btn"
                  >
                    Log-Out <i className="ri-logout-box-r-line ml-1"></i>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
      .login_heading {
     height: 100px;
    width: 100%;
    font-size: 24px;
    font-weight: 500;
    font-family: open sans, sans-serif !important;
    text-align: center;
    background: var(--bg_theme_color);
    color: var(--text_white);
    line-height: 100px;
    border-radius: 3px 3px 0 0;
    box-shadow: 0 2px 5px 1px #0003;
    letter-spacing: 2px;
    margin-top: 0;
    padding-bottom: 25px;
}
    input {
    margin: 20px 25px 38px;
    width: 330px;
    display: block;
    border: none;
    padding: 0;
    border: solid 1px rgba(175, 116, 25, .38);
    color: #47388c;
    border-radius: 0;
    outline: 0;
    box-shadow: 0 3px 6px #0003;
    letter-spacing: .4px;
    line-height: 1.42857143;
    height: 40px;
    font-size: 14px;
    font-family: open sans, sans-serif;
    text-indent: 15px;
}

.main-btn-passwoed-change{
width:320px}
      @media (max-width: 767.9px) {
    form {
        padding: 0 33px !important ;
    }
    button.btn.btn-danger.purp_btn {
        width: 200px !important;
    }
        .main-btn-passwoed-change{
        width:200px}
}

      `}</style>
    </div>
  );
};

export default ChangePasswordPage;




// import React, { useState } from "react";
// import { decodedTokenData, signout, updatePassword } from "../helpers/auth";
// import { useMutation } from "react-query";
// import ErrorPopup from "../PopUps/ErrorPopup";
// import Swal from "sweetalert2";
// import { useCookies } from "react-cookie";
// import cricketBall from "../assets/Cricket_ball.svg";
// import { useNavigate } from "react-router-dom";

// const ChangePasswordPage = () => {
//   const [cookies, setCookie, removeCookie] = useCookies(["user"]);
//   const { PersonalDetails, userId } = decodedTokenData(cookies) || {};
//   const [isLoading, setIsLoading] = useState(false);
//   const [showPassword, setShowPassword] = useState({
//     current: false,
//     new: false,
//     confirm: false
//   });
//   const [formErrors, setFormErrors] = useState({});
//   const navigate = useNavigate();

//   const updatePasswordMutation = useMutation(updatePassword, {
//     onSuccess: (data) => {
//       setIsLoading(false);
//       if (data.success === true) {
//         Swal.fire({
//           icon: "success",
//           title: "Password Updated",
//           confirmButtonText: "Ok",
//           confirmButtonColor: "#33996A",
//           showClass: {
//             popup: "swal2-show",
//             backdrop: "swal2-backdrop-show",
//             icon: "swal2-icon-show",
//           },
//           hideClass: {
//             popup: "swal2-hide",
//             backdrop: "swal2-backdrop-hide",
//             icon: "swal2-icon-hide",
//           },
//           allowOutsideClick: false,
//         }).then((result) => {
//           if (result.isConfirmed) {
//             handlerSignOut();
//           }
//         });
//       } else {
//         setFormErrors({
//           main: data?.error || data?.errors || "Something went wrong"
//         });
//       }
//     },
//     onError: (error) => {
//       setIsLoading(false);
//       setFormErrors({
//         main: error || "Something went wrong"
//       });
//     },
//   });

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setIsLoading(true);
//     setFormErrors({});

//     const formData = new FormData(e.target);
//     const currentPassword = formData.get("currentPassword");
//     const newPassword = formData.get("newPassword");
//     const confirmPassword = formData.get("confirmPassword");

//     // Validation
//     if (newPassword !== confirmPassword) {
//       setFormErrors({
//         confirmPassword: "Passwords do not match"
//       });
//       setIsLoading(false);
//       return;
//     }

//     if (newPassword.length < 6) {
//       setFormErrors({
//         newPassword: "Password must be at least 6 characters long"
//       });
//       setIsLoading(false);
//       return;
//     }

//     updatePasswordMutation.mutate({
//       cookies,
//       currentPassword,
//       newPassword,
//     });
//   };

//   const togglePasswordVisibility = (field) => {
//     setShowPassword(prev => ({
//       ...prev,
//       [field]: !prev[field]
//     }));
//   };

//   const handlerSignOut = () => {
//     signout(userId, removeCookie, () => {
//       navigate("/sign-in");
//       return null;
//     });
//   };

//   return (
//     <div className="chng-pass-container container">
//       <div className="content-top-padding">
//         <div className="login_stripe">
//           <form onSubmit={handleSubmit} className="form-horizontal">
//             <h1 className="login_heading">Change Password</h1>
            
//             {formErrors.main && (
//               <label id="mainError" style={{display: 'block'}}>
//                 {formErrors.main}
//               </label>
//             )}
            
//             <div className="password-field-container ">
//               <div className="password-input-wrapper">
//                 <input
//                   type={showPassword.current ? "text" : "password"}
//                   id="currentPassword"
//                   name="currentPassword"
//                   placeholder="OLD PASSWORD"
//                   className="login_text_field"
//                   required
//                 />
//                 <i
//                   className={`password-toggle-icon ${
//                     showPassword.current ? "ri-eye-fill" : "ri-eye-off-fill"
//                   }`}
//                   onClick={() => togglePasswordVisibility('current')}
//                 ></i>
//               </div>
//               {formErrors.currentPassword && (
//                 <div className="error-text">{formErrors.currentPassword}</div>
//               )}
//             </div>
            
//             <div className="password-field-container">
//               <div className="password-input-wrapper">
//                 <input
//                   type={showPassword.new ? "text" : "password"}
//                   id="newPassword"
//                   name="newPassword"
//                   placeholder="NEW PASSWORD"
//                   className="login_text_field"
//                   required
//                 />
//                 <i
//                   className={`password-toggle-icon ${
//                     showPassword.new ? "ri-eye-fill" : "ri-eye-off-fill"
//                   }`}
//                   onClick={() => togglePasswordVisibility('new')}
//                 ></i>
//               </div>
//               {formErrors.newPassword && (
//                 <div className="error-text">{formErrors.newPassword}</div>
//               )}
//             </div>
            
//             <div className="password-field-container">
//               <div className="password-input-wrapper">
//                 <input
//                   type={showPassword.confirm ? "text" : "password"}
//                   id="confirmPassword"
//                   name="confirmPassword"
//                   placeholder="CONFIRM PASSWORD"
//                   className="login_text_field"
//                   required
//                 />
//                 <i
//                   className={`password-toggle-icon ${
//                     showPassword.confirm ? "ri-eye-fill" : "ri-eye-off-fill"
//                   }`}
//                   onClick={() => togglePasswordVisibility('confirm')}
//                 ></i>
//               </div>
//               {formErrors.confirmPassword && (
//                 <div className="error-text">{formErrors.confirmPassword}</div>
//               )}
//             </div>
            
//             <div className="button-container">
//               <button
//                 type="submit"
//                 disabled={isLoading}
//                 className="purp_btn change_password_btn"
//               >
//                 {isLoading ? (
//                   <img
//                     src={cricketBall}
//                     className="loading-spinner"
//                     alt="Loading"
//                   />
//                 ) : (
//                   "Done"
//                 )}
//               </button>
//             </div>
//           </form>
          
//           {PersonalDetails?.idIsActive === false && (
//             <div className="logout-container">
//               <button
//                 type="button"
//                 onClick={handlerSignOut}
//                 className="logout-btn"
//               >
//                 Log-Out <i className="ri-logout-box-r-line ml-1"></i>
//               </button>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ChangePasswordPage;
