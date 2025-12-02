import { useState } from "react";
import axios from "axios";

export default function HybridRecommender() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!query) return;
    setLoading(true);
    try {
      const res = await axios.post("/api/recommend/hybrid", {
        query: query,
        top_k: 10,
      });
      setResults(res.data.results || []);
    } catch (err) {
      console.error("Hybrid search error:", err);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Hybrid Recommender</h2>

      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Enter movie or song"
        style={{ width: 300, padding: 8 }}
      />

      <button onClick={handleSubmit} style={{ marginLeft: 8 }}>
        {loading ? "Searching..." : "Recommend"}
      </button>

      <ul>
        {results.map((r, i) => (
          <li key={i}>
            {r.title} <em>({r.type})</em>
          </li>
        ))}
      </ul>
    </div>
  );
}
