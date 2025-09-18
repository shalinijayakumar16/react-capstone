import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [query, setQuery] = useState("");
  const [filtered, setFiltered] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const API_KEY = "4de4ba4d285b629ba25f527bda0296694b5a9919"; // replace with your key

  const handleSearch = async () => {
    if (!query) return;
    try {
      const response = await axios.get(
        `https://emoji-api.com/emojis?search=${query}&access_key=${API_KEY}`
      );
      const results = response.data.map((item) => ({
        emoji: item.character,
        name: item.unicodeName,
      }));
      setFiltered(results);
      setCurrentIndex(0);
    } catch (error) {
      console.error("Error fetching emojis:", error);
      setFiltered([]);
    }
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % filtered.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
  };

  const currentEmoji = filtered[currentIndex];

  return (
    <div className="app">
      <h1>
        <span className="emoji-title">🔎</span> Emoji Search <span className="emoji-title">✨</span>
      </h1>
      <div className="search-section">
        <input
          type="text"
          placeholder="Type to search for an emoji… 😊"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => { if(e.key === "Enter") handleSearch(); }}
        />
        <button onClick={handleSearch}>
          <span role="img" aria-label="search">🔍</span> Search
        </button>
      </div>
      {filtered.length > 0 ? (
        <div className="card glass">
          <div className="emoji">{currentEmoji.emoji}</div>
          <p className="emoji-name">{currentEmoji.name}</p>
          {filtered.length > 1 && (
            <div className="nav-buttons">
              <button className="nav-btn prev" onClick={handlePrev}>
                ⬅ Prev
              </button>
              <button className="nav-btn next" onClick={handleNext}>
                Next ➡
              </button>
            </div>
          )}
        </div>
      ) : (
        query && <p className="not-found">No emoji found <span>😢</span></p>
      )}
      <footer className="footer">
        <span>Made with <span className="emoji-title">❤️</span> using React</span>
      </footer>
    </div>
  );
}

export default App;
