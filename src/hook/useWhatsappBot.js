import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { useQuery } from "react-query";
import { useCookies } from "react-cookie";
import { getSocialContacts } from "../helpers/socialContacts";

export const useWhatsAppBot = () => {
  const location = useLocation();
  const [cookies, setCookie, removeCookie] = useCookies(["user"]); // Adjust "user" to your actual cookie name
  const [showWhatsappBot, setShowWhatsappBot] = useState(true);

  // Fetch social contacts (e.g., WhatsApp number)
  const { data: socialContacts } = useQuery(
    ["socialContacts", { cookies }],
    () => getSocialContacts(cookies),
    {
      enabled: !!cookies.token, // Ensure query only runs if user cookie is available
    }
  );

  useEffect(() => {
    // Check for social contacts and update visibility based on the path
    const hasWhatsApp = socialContacts?.socialContacts?.whatsappNumber;
    const hiddenPaths = ["/gamedetails", "/reports", "/casino-game", "int-casino-game"];
    const isHiddenPath = hiddenPaths.some((path) =>
      location.pathname.includes(path)
    );

    setShowWhatsappBot(hasWhatsApp && !isHiddenPath);
  }, [location.pathname, socialContacts]);

  return { showWhatsappBot, socialContacts };
};
