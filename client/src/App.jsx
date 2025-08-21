import { useState, useEffect } from "react";
import "./App.css";
import SearchBar from "./components/SearchBar";
import AttractionCard from "./components/AttractionCard";

function App() {
  const [attractions, setAttractions] = useState([]);
  const [searchKeywords, setSearchKeywords] = useState("");
  const [loading, setLoading] = useState(false);

  // Fetch attractions from API
  const fetchAttractions = async (keywords = "") => {
    setLoading(true);
    try {
      const url = `http://localhost:4001/trips?keywords=${encodeURIComponent(keywords)}`;
      console.log("Fetching from:", url);
      
      const response = await fetch(url);
      console.log("Response status:", response.status);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      console.log("API Response:", data);
      
      if (data && data.data) {
        setAttractions(data.data);
      } else {
        console.error("Invalid data format:", data);
        setAttractions([]);
      }
    } catch (error) {
      console.error("Error fetching attractions:", error);
      setAttractions([]);
    } finally {
      setLoading(false);
    }
  };

  // Load all attractions on initial render
  useEffect(() => {
    fetchAttractions();
  }, []);

  // Handle search
  const handleSearch = (keywords) => {
    setSearchKeywords(keywords);
    fetchAttractions(keywords);
  };

  // Handle tag click
  const handleTagClick = (tag) => {
    const currentKeywords = searchKeywords.trim();
    const keywordArray = currentKeywords ? currentKeywords.split(" ") : [];
    
    // Check if tag already exists
    if (!keywordArray.includes(tag)) {
      const newKeywords = [...keywordArray, tag].join(" ");
      handleSearch(newKeywords);
    }
  };

  return (
    <div className="App">
      <header className="header">
        <h1>เที่ยวไหนดี</h1>
        <SearchBar 
          onSearch={handleSearch}
          searchKeywords={searchKeywords}
          setSearchKeywords={setSearchKeywords}
        />
      </header>
      
      <main className="main">
        {loading ? (
          <div className="loading">กำลังโหลด...</div>
        ) : (
          <div className="attractions-list">
            {attractions.length > 0 ? (
              attractions.map((attraction) => (
                <AttractionCard
                  key={attraction.eid}
                  attraction={attraction}
                  onTagClick={handleTagClick}
                />
              ))
            ) : (
              <div className="no-results">ไม่พบสถานที่ท่องเที่ยวที่ค้นหา</div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
