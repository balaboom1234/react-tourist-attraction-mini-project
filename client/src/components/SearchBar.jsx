import { useState } from "react";
import "./SearchBar.css";

const SearchBar = ({ onSearch, searchKeywords, setSearchKeywords }) => {
  const [inputValue, setInputValue] = useState(searchKeywords);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(inputValue.trim());
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    setInputValue(value);
    setSearchKeywords(value);
    
    // Real-time search as user types
    onSearch(value.trim());
  };

  return (
    <div className="search-bar">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="ค้นหาที่เที่ยว..."
          value={inputValue}
          onChange={handleInputChange}
          className="search-input"
        />
      </form>
    </div>
  );
};

export default SearchBar;
