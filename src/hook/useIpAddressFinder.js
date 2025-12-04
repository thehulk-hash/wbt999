import { useState, useEffect } from "react";
import { useQuery } from "react-query";
import { getIpAddress, getWhiteListData } from "../helpers/auth";

// Custom hook to get the white list data based on the environment
const useIpAddressFinder = () => {
  // Fetch Ip-Address data
  const {
    data: IpAddressData,
    isLoading,
    error,
  } = useQuery(["whiteListData"], () => getIpAddress(), {
    keepPreviousData: true,
  });

  return {
    IpAddressData,
    isLoading,
    error,
  };
};

export default useIpAddressFinder;
