import React, { useState } from "react";
import "./SearchBar.css";

function SearchBar() {
  const [query, setQuery] = useState("");

  const handleChange = (event) => {
    setQuery(event.target.value);
  };

  return (
    <div className="search-container">

      <h2>🔍 Search Courses</h2>

      <p className="search-label">
        Find a course by typing its name
      </p>

      <input
        type="text"
        placeholder="e.g. Data Structures"
        value={query}
        onChange={handleChange}
      />

      <div className="search-result">
        <strong>Searching:</strong> {query || "Nothing yet..."}
      </div>

    </div>
  );
}

export default SearchBar;