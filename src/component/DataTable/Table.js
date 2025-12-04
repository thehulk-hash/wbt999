import React, { useContext, useState, useEffect } from "react";
import DataTable from "react-data-table-component";
import SearchInput from "./SearchInput";

const Table = ({ columns, data, selectableRows }) => {
  const [searchInput, setSearchInput] = useState(data);
  const [originalData, setOriginalData] = useState(data);
  const [searchValue, setSearchValue] = useState("");

  // Update searchInput and originalData whenever data prop changes
  useEffect(() => {
    setOriginalData(data);
    if (searchValue === "") {
      setSearchInput(data);
    }
  }, [data]);

  const searchHander = (e) => {
    const { value } = e.target;
    setSearchValue(value);
    const regex = new RegExp(value, "i");
    const searchData = originalData.filter((search) => {
      return (
        regex.test(search?.credit?.props?.children) ||
        regex.test(search?.debit?.props?.children) ||
        regex.test(search?.SrNo?.props?.children) ||
        regex.test(search?.Date?.props?.children) ||
        regex.test(search?.Pts?.props?.children) ||
        regex.test(search?.Narration?.props?.children) ||
        regex.test(search?.narration?.props?.children) ||
        regex.test(search?.eventName?.props?.children) ||
        regex.test(search?.userRate?.props?.children) ||
        regex.test(search?.amount?.props?.children) ||
        regex.test(search?.placeDate?.props?.children) ||
        regex.test(search?.mid?.props?.children) ||
        regex.test(search?.refNo?.props?.children) ||
        regex.test(search?.status?.props?.children)
      );
    });
    setSearchInput(searchData);
  };

  return (
    <div className={`md:w-full px-2 py-3 transition-all duration-200`}>
      <div className="w-full flex items-center justify-start">
        <SearchInput
          onChange={searchHander}
          value={searchValue}
          widthSize={"md:w-[300px] mb-2 w-full"}
          onClear={(e) => {
            return setSearchValue(""), setSearchInput(originalData);
          }}
        />
      </div>
      <DataTable
        columns={columns}
        data={searchInput}
        key={"key"}
        customStyles={{
          headRow: {
            style: {
              backgroundColor: "var(--primary-background)",
              color: "#fff",
              fontSize: "14px",
              minHeight: "40px",
            },
          },
          headCells: {
            style: {
              border: "0.5px solid rgb(107 114 128)",
              borderBottom: "0.5px solid #f5f5f5",
            },
          },
          rows: {
            style: {
              minHeight: "30px",
              // Default row colors applied in conditionalRowStyles
            },
          },
        }}
        conditionalRowStyles={[
          {
            when: (row) =>
              row.betColor && /bg-\[#([0-9A-Fa-f]{6})\]/.test(row.betColor),
            style: (row) => {
              const colorMatch = row.betColor.match(/bg-\[#([0-9A-Fa-f]{6})\]/);
              const color = colorMatch ? `#${colorMatch[1]}` : "#f5f5f5";
              return {
                backgroundColor: color, // Use extracted color
              };
            },
          },
          {
            // Fallback for rows without betColor
            when: (row) => !row.betColor,
            style: {
              "&:nth-of-type(odd)": {
                backgroundColor: "#f5f5f5", // Light gray for odd rows
              },
              "&:nth-of-type(even)": {
                backgroundColor: "rgb(209, 213, 219)", // Custom gray color for even rows
              },
            },
          },
        ]}
        selectableRows={selectableRows}
        pagination
        responsive
      />
    </div>
  );
};

export default Table;
