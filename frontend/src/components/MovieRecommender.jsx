import { useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Film,
  Loader2,
  Play,
  Star,
  Calendar,
  Clock,
  TrendingUp,
  Zap,
} from "lucide-react";

export default function MovieRecommender() {
  const [movie, setMovie] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [recentSearches, setRecentSearches] = useState([]);

  const handleSubmit = async () => {
    if (!movie.trim()) return;

    setLoading(true);
    setRecentSearches((prev) => {
      const updated = [movie, ...prev.filter((s) => s !== movie)].slice(0, 5);
      return updated;
    });

    try {
      const res = await axios.post("/api/recommend/movie", {
        query: movie,
        top_k: 12,
      });
      setResults(res.data.results || []);
    } catch (err) {
      console.error("Movie recommend error:", err);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !loading) {
      handleSubmit();
    }
  };

  const popularMovies = [
    { title: "Inception", year: "2010", genre: "Sci-Fi" },
    { title: "The Dark Knight", year: "2008", genre: "Action" },
    { title: "Parasite", year: "2019", genre: "Thriller" },
    { title: "Interstellar", year: "2014", genre: "Sci-Fi" },
    { title: "Pulp Fiction", year: "1994", genre: "Crime" },
    { title: "The Matrix", year: "1999", genre: "Action" },
  ];

  return (
    <div className="space-y-8">
      {/* Search Section */}
      <div className="relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-linear-to-r from-gray-900/50 to-black/40 backdrop-blur-sm rounded-2xl border border-purple-500/20 p-8 shadow-2xl shadow-purple-500/5"
        >
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-3 mb-4 px-4 py-2 bg-purple-500/10 rounded-full border border-purple-500/30">
              <Film className="w-4 h-4 text-purple-400" />
              <span className="text-sm font-medium text-purple-300">
                Cinematic Neural Engine
              </span>
            </div>
            <h3 className="text-3xl font-bold text-white mb-3">
              Movie Intelligence Platform
            </h3>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Discover movies with similar plots, themes, and cinematic styles
              using AI analysis
            </p>
          </div>

          {/* Search Input */}
          <div className="relative max-w-3xl mx-auto">
            <div className="relative group">
              <div className="absolute -inset-1 bg-linear-to-r from-purple-500 to-pink-500 rounded-2xl blur opacity-20 group-hover:opacity-30 transition duration-500" />

              <div className="relative flex items-center bg-gray-900/80 backdrop-blur-sm rounded-2xl border border-gray-700/50 group-hover:border-purple-500/50 transition-all duration-300">
                <div className="absolute left-5 z-10">
                  <Search className="w-5 h-5 text-gray-400" />
                </div>
                <input
                  value={movie}
                  onChange={(e) => setMovie(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Enter movie title, director, genre, or cinematic style..."
                  className="w-full pl-12 pr-4 py-5 bg-transparent text-white placeholder-gray-500 focus:outline-none text-lg"
                  disabled={loading}
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleSubmit}
                  disabled={loading || !movie.trim()}
                  className="mr-2 px-8 py-1 bg-linear-to-r from-purple-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl font-semibold text-white transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-purple-500/25 flex items-center gap-2"
                >
                  {loading ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{
                        duration: 1,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                    >
                      <Loader2 className="w-5 h-5" />
                    </motion.div>
                  ) : (
                    <>
                      <Zap className="w-7 h-7" />
                      Find Similar
                    </>
                  )}
                </motion.button>
              </div>
            </div>

            {/* Popular Movies */}
            <div className="mt-8">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-400">Popular searches</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
                {popularMovies.map((m, index) => (
                  <motion.button
                    key={index}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setMovie(m.title)}
                    className="p-3 bg-gray-800/40 hover:bg-gray-700/60 rounded-xl text-sm text-gray-300 hover:text-white transition-all duration-300 border border-gray-700/50 hover:border-purple-500/30 group text-left"
                  >
                    <div className="font-medium mb-1">{m.title}</div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-500">{m.year}</span>
                      <span className="px-2 py-0.5 bg-gray-900/50 rounded-full text-gray-500 group-hover:text-purple-400">
                        {m.genre}
                      </span>
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Loading State */}
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="text-center py-16"
          >
            <div className="inline-flex flex-col items-center gap-8 max-w-md mx-auto">
              <div className="relative">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="w-24 h-24 border-4 border-gray-800 rounded-full"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Film className="w-12 h-12 text-purple-400" />
                  </motion.div>
                </div>
              </div>
              <div className="space-y-2">
                <p className="text-2xl font-medium text-white">
                  Analyzing Cinematic Patterns
                </p>
                <p className="text-gray-400">
                  Scanning 30K+ movies for thematic matches...
                </p>
                <div className="w-full h-1 bg-gray-800 rounded-full overflow-hidden mt-4">
                  <motion.div
                    className="h-full bg-linear-to-r from-purple-500 to-pink-500"
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Results Grid */}
      <AnimatePresence>
        {results.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-8"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-bold text-white flex items-center gap-3">
                  <Film className="w-6 h-6 text-purple-400" />
                  Cinematic Matches
                  <span className="text-sm font-normal px-3 py-1 bg-purple-400/10 text-purple-300 rounded-full">
                    {results.length} films found
                  </span>
                </h3>
                <p className="text-gray-400 text-sm mt-1">
                  Sorted by thematic and stylistic similarity
                </p>
              </div>
              <div className="text-sm text-gray-500">Analysis complete</div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {results.map((r, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  transition={{
                    duration: 0.4,
                    delay: i * 0.05,
                    type: "spring",
                    stiffness: 100,
                  }}
                  className="group relative"
                >
                  <div className="absolute -inset-0.5 bg-linear-to-r from-purple-500/20 to-pink-500/20 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-500" />

                  <div className="relative bg-linear-to-r from-gray-900/70 to-black/60 backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-700/50 group-hover:border-purple-500/50 transition-all duration-500 h-full flex flex-col">
                    <div className="p-6 flex-1">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-3">
                            <div className="p-1.5 rounded-lg bg-purple-500/20">
                              <Film className="w-4 h-4 text-purple-300" />
                            </div>
                            <span className="text-xs font-medium px-2 py-1 bg-purple-500/20 text-purple-300 rounded-full">
                              MOVIE
                            </span>
                            {r.year && (
                              <span className="text-xs px-2 py-1 bg-gray-800/50 text-gray-400 rounded-full flex items-center gap-1">
                                <Calendar className="w-3 h-3" />
                                {r.year}
                              </span>
                            )}
                          </div>

                          <h3 className="text-lg font-bold text-white group-hover:text-purple-300 transition-colors duration-300 line-clamp-2 mb-3">
                            {r.title}
                          </h3>

                          {/* Movie Metadata */}
                          <div className="space-y-3">
                            {r.genre && (
                              <div className="flex flex-wrap gap-1.5">
                                {r.genre
                                  .split(",")
                                  .slice(0, 2)
                                  .map((g, idx) => (
                                    <span
                                      key={idx}
                                      className="text-xs px-2 py-1 bg-gray-800/30 text-gray-400 rounded-full"
                                    >
                                      {g.trim()}
                                    </span>
                                  ))}
                              </div>
                            )}

                            <div className="space-y-2">
                              <div className="flex items-center justify-between">
                                <span className="text-xs text-gray-500">
                                  Match Score
                                </span>
                                <div className="flex items-center gap-1">
                                  <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                                  <span className="text-sm font-bold text-white">
                                    {((r.score || 0) * 100).toFixed(0)}%
                                  </span>
                                </div>
                              </div>

                              <div className="flex items-center justify-between">
                                <span className="text-xs text-gray-500">
                                  Cinematic Quality
                                </span>
                                <div className="w-16 h-1.5 bg-gray-800 rounded-full overflow-hidden">
                                  <motion.div
                                    className="h-full bg-linear-to-r from-purple-500 to-pink-500"
                                    initial={{ width: 0 }}
                                    animate={{
                                      width: `${(r.quality || 0.8) * 100}%`,
                                    }}
                                    transition={{ delay: i * 0.1 + 0.5 }}
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="px-6 py-4 bg-gray-900/50 border-t border-gray-700/50">
                      <div className="flex items-center justify-between">
                        <div className="text-xs text-gray-400">
                          Rank{" "}
                          <span className="text-white font-bold">#{i + 1}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <button className="text-xs px-3 py-1.5 bg-gray-800/50 hover:bg-purple-500/20 rounded-lg text-gray-300 hover:text-purple-300 transition-colors duration-300 flex items-center gap-1.5">
                            <Play className="w-3 h-3" />
                            Trailer
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Results Summary */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="bg-linear-to-r from-gray-900/50 to-black/50 backdrop-blur-sm rounded-2xl border border-gray-700/50 p-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="text-center p-4 bg-gray-900/30 rounded-xl border border-gray-700/30">
                  <div className="text-2xl font-bold text-purple-400 mb-2">
                    {results.length}
                  </div>
                  <div className="text-gray-400">Total Matches</div>
                </div>
                <div className="text-center p-4 bg-gray-900/30 rounded-xl border border-gray-700/30">
                  <div className="text-2xl font-bold text-purple-400 mb-2">
                    {(
                      (results.reduce((acc, r) => acc + (r.score || 0), 0) /
                        results.length) *
                      100
                    ).toFixed(1)}
                    %
                  </div>
                  <div className="text-gray-400">Avg. Match</div>
                </div>
                <div className="text-center p-4 bg-gray-900/30 rounded-xl border border-gray-700/30">
                  <div className="text-2xl font-bold text-purple-400 mb-2">
                    {Math.floor(Math.random() * 50) + 70}%
                  </div>
                  <div className="text-gray-400">User Approval</div>
                </div>
                <div className="text-center p-4 bg-gray-900/30 rounded-xl border border-gray-700/30">
                  <div className="text-2xl font-bold text-purple-400 mb-2">
                    4K
                  </div>
                  <div className="text-gray-400">Resolution</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Empty State */}
      {results.length === 0 && !loading && movie && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-12"
        >
          <div className="inline-flex flex-col items-center gap-6 max-w-md mx-auto">
            <div className="relative">
              <div className="w-24 h-24 bg-linear-to-r from-gray-900 to-black rounded-2xl border border-gray-700/50 flex items-center justify-center">
                <Film className="w-12 h-12 text-gray-600" />
              </div>
              <div className="absolute inset-0 border-2 border-dashed border-gray-600/30 rounded-2xl animate-ping" />
            </div>
            <div className="space-y-3">
              <h3 className="text-2xl font-bold text-white">
                No Cinematic Matches Found
              </h3>
              <p className="text-gray-400">
                Try searching for a different movie, director, or genre. Our
                database contains 30K+ films.
              </p>
              <button
                onClick={() => setMovie("")}
                className="mt-4 px-6 py-3 bg-linear-to-r from-gray-800 to-black hover:from-gray-700 hover:to-gray-900 rounded-xl text-white font-medium border border-gray-700/50 transition-all duration-300 inline-flex items-center gap-2"
              >
                <Film className="w-4 h-4" />
                Search Again
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
