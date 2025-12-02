import MovieRecommender from "./components/MovieRecommender";
import MusicRecommender from "./components/MusicRecommender";
import HybridRecommender from "./components/HybridRecommender";

export default function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Hybrid Movie + Music Recommender</h1>

      <MovieRecommender />
      <hr />

      <MusicRecommender />
      <hr />

      <HybridRecommender />
    </div>
  );
}
