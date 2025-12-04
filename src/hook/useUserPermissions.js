import { useQuery } from "react-query";
import { useCookies } from "react-cookie"; // If using react-cookie
import { getUserPermissions } from "../helpers/user";

export const useUserPermissions = () => {
  const [cookies] = useCookies(["user"]); // Only need cookies, no need for setters/removers here

  const { isLoading, data, error } = useQuery(
    ["UserPermissions", { cookies }],
    () => getUserPermissions(cookies),
    {
      enabled: !!cookies.token, // Ensure query only runs if user cookie is available
      onError: (error) => {
        console.error("Error fetching access permissions:", error); // Optional: handle error
      },
    }
  );

  return { isLoading, UserPermissions: data, error };
};
