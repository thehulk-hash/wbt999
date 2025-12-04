import Swal from "sweetalert2";

const IntCasinoInfoPopup = async (title) => {
  const result = await Swal.fire({
    icon: "info",
    title: `<div style="text-align: center;">${title}</div>`,
    text: `Welcome to your new casino lobby ! Checkout the exciting Live Casino tables, Slots and much more, upto 200+ game and counting...`,
    confirmButtonText: "OK, I AGREE !",
    allowOutsideClick: false,
    confirmButtonColor: "#33996A",
    showCloseButton: true,
    customClass: {
      closeButton: "custom-swal-close",
    },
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
  if (result.isConfirmed) {
    return true; // Proceed if confirmed
  } else {
    return false; // Stop if closed or dismissed
  }
};

export default IntCasinoInfoPopup;
