// swalAlerts.js
import Swal from "sweetalert2";

const ErrorPopup = (title, timer = 2000, target = document.body) => {
  return Swal.fire({
    icon: "error",
    title: `<div style="text-align: center;">${title}</div>`,
    timer: timer,
    confirmButtonText: "Ok",
    confirmButtonColor: "#33996A",
    target: target,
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
  });
};

export default ErrorPopup;

