import { useState } from "react";
import axios from "axios";

export default function MovieRecommender() {
  const [movie, setMovie] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!movie) return;
    setLoading(true);
    try {
      const res = await axios.post("/api/recommend/movie", {
        query: movie,
        top_k: 10,
      });
      setResults(res.data.results || []);
    } catch (err) {
      console.error("Movie recommend error:", err);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Movie Recommender</h2>
      <input
        value={movie}
        onChange={(e) => setMovie(e.target.value)}
        placeholder="Enter movie title"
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
