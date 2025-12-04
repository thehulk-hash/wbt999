import React, { createContext, useState } from "react";
export const SearchUseContext = createContext();

const SearchContext = (props) => {
  const [universalSearch, setUniversalSearch] = useState(null);

  return (
    <SearchUseContext.Provider
      value={{
        universalSearch,
        setUniversalSearch,
      }}
    >
      {props.children}
    </SearchUseContext.Provider>
  );
};

export default SearchContext;
