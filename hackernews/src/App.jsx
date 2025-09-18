import { useEffect, useState } from "react";
import axios from "axios";
import StoryCard from "./components/StoryCard";

function App() {
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStories = async () => {
      try {
        const { data: ids } = await axios.get(
          "https://hacker-news.firebaseio.com/v0/topstories.json"
        );
        const top10 = ids.slice(0, 10);
        const storyPromises = top10.map((id) =>
          axios.get(`https://hacker-news.firebaseio.com/v0/item/${id}.json`)
        );
        const results = await Promise.all(storyPromises);
        setStories(results.map((res) => res.data));
        setLoading(false);
      } catch (err) {
        console.error("Error fetching stories", err);
      }
    };

    fetchStories();
  }, []);

  return (
    <div className="app">
      <h1>🔥 Hacker News</h1>
      {loading ? <p>Loading...</p> : stories.map((story) => (
        <StoryCard key={story.id} story={story} />
      ))}
    </div>
  );
}

export default App;
