import { useState } from "react";
import axios from "axios";

export default function MusicRecommender() {
  const [song, setSong] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!song) return;
    setLoading(true);
    try {
      const res = await axios.post("/api/recommend/music", {
        query: song,
        top_k: 10,
      });
      setResults(res.data.results || []);
    } catch (err) {
      console.error("Music recommend error:", err);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Music Recommender</h2>

      <input
        value={song}
        onChange={(e) => setSong(e.target.value)}
        placeholder="Enter song name"
        style={{ width: 300, padding: 8 }}
      />

      <button onClick={handleSubmit} style={{ marginLeft: 8 }}>
        {loading ? "Searching..." : "Recommend"}
      </button>

      <ul>
        {results.map((r, i) => (
          <li key={i}>{r.title}</li>
        ))}
      </ul>
    </div>
  );
}
