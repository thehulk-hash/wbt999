import React from "react";
import whatsappLogo from "../assets/whatsapp_image.webp";

const WhatsAppChatBot = (socialContacts) => {
  return (
    <div>
      <a
        href={`https://wa.me/${socialContacts?.socialContacts}`} // no dashes or spaces
        className="whatsapp_float" // use className instead of class
        target="_blank"
        rel="noopener noreferrer" // correct attribute for security
      >
        <img
          src={whatsappLogo}
          className="animate-bounce max-w-24"
          alt="whatsapp"
          loading="eager"
        />
      </a>
    </div>
  );
};

export default WhatsAppChatBot;
