import { useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Film,
  Music,
  Sparkles,
  Loader2,
  Play,
  Star,
  Zap,
  Brain,
  TrendingUp,
} from "lucide-react";

export default function HybridRecommender() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [recentSearches, setRecentSearches] = useState([]);

  const handleSubmit = async () => {
    if (!query.trim()) return;

    setLoading(true);
    // Add to recent searches
    setRecentSearches((prev) => {
      const updated = [query, ...prev.filter((s) => s !== query)].slice(0, 5);
      return updated;
    });

    try {
      const res = await axios.post("/api/recommend/hybrid", {
        query: query,
        top_k: 12,
      });
      setResults(res.data.results || []);
    } catch (err) {
      console.error("Hybrid search error:", err);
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

  const quickSuggestions = [
    { text: "Sci-Fi Thriller", category: "Genre" },
    { text: "80s Synthwave", category: "Era" },
    { text: "Mind-bending Plot", category: "Theme" },
    { text: "Epic Soundtrack", category: "Style" },
    { text: "Cyberpunk Vibes", category: "Mood" },
    { text: "Nostalgic Classics", category: "Era" },
  ];

  return (
    <div className="space-y-8">
      {/* Enhanced Search Section */}
      <div className="relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-linear-to-r from-gray-900/50 to-black/40 backdrop-blur-sm rounded-2xl border border-cyan-500/20 p-8 shadow-2xl shadow-cyan-500/5"
        >
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-3 mb-4 px-4 py-2 bg-cyan-500/10 rounded-full border border-cyan-500/30">
              <Brain className="w-4 h-4 text-cyan-400" />
              <span className="text-sm font-medium text-cyan-300">
                Hybrid Recommendation Engine
              </span>
            </div>
            <h3 className="text-3xl font-bold text-white mb-3">
              Cross-Dimensional Discovery
            </h3>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Enter any concept, mood, or title to find matching movies AND
              music from our neural database
            </p>
          </div>

          {/* Main Search */}
          <div className="relative max-w-3xl mx-auto">
            <div className="relative group">
              <div className="absolute -inset-1 bg-linear-to-r from-cyan-500 to-blue-500 rounded-2xl blur opacity-20 group-hover:opacity-30 transition duration-500" />

              <div className="relative flex items-center bg-gray-900/80 backdrop-blur-sm rounded-2xl border border-gray-700/50 group-hover:border-cyan-500/50 transition-all duration-300">
                <div className="absolute left-5 z-10">
                  <Search className="w-5 h-5 text-gray-400" />
                </div>
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Describe your vibe, genre, era, or enter specific titles..."
                  className="w-full pl-12 pr-4 py-5 bg-transparent text-white placeholder-gray-500 focus:outline-none text-lg"
                  disabled={loading}
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleSubmit}
                  disabled={loading || !query.trim()}
                  className="mr-2 px-8 py-1 bg-linear-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl font-semibold text-white transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-cyan-500/25 flex items-center gap-2"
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
                      <Zap className="w-8 h-8" />
                      Generate Matches
                    </>
                  )}
                </motion.button>
              </div>
            </div>

            {/* Quick Suggestions */}
            <div className="mt-8">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-400">Popular searches</span>
              </div>
              <div className="flex flex-wrap gap-3 justify-center">
                {quickSuggestions.map((suggestion, index) => (
                  <motion.button
                    key={index}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setQuery(suggestion.text)}
                    className="px-4 py-2.5 bg-gray-800/40 hover:bg-gray-700/60 rounded-xl text-sm text-gray-300 hover:text-white transition-all duration-300 border border-gray-700/50 hover:border-cyan-500/30 group"
                  >
                    <div className="flex items-center gap-2">
                      <span>{suggestion.text}</span>
                      <span className="text-xs px-2 py-0.5 bg-gray-900/50 rounded-full text-gray-500 group-hover:text-cyan-400">
                        {suggestion.category}
                      </span>
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Recent Searches */}
            {recentSearches.length > 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-6 pt-6 border-t border-gray-800/50"
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-sm text-gray-400">
                    Recent searches:
                  </span>
                  <div className="flex gap-2">
                    {recentSearches.map((search, index) => (
                      <button
                        key={index}
                        onClick={() => setQuery(search)}
                        className="text-sm text-cyan-400 hover:text-cyan-300 transition-colors"
                      >
                        {search}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>

      {/* Loading Animation */}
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
                    <Brain className="w-12 h-12 text-cyan-400" />
                  </motion.div>
                </div>
              </div>
              <div className="space-y-2">
                <p className="text-2xl font-medium text-white">
                  Neural Analysis in Progress
                </p>
                <p className="text-gray-400">
                  Scanning 50K+ titles across multiple dimensions...
                </p>
                <div className="w-full h-1 bg-gray-800 rounded-full overflow-hidden mt-4">
                  <motion.div
                    className="h-full bg-linear-to-r from-cyan-500 to-blue-500"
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
            {/* Results Header */}
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-bold text-white flex items-center gap-3">
                  <Sparkles className="w-6 h-6 text-cyan-400" />
                  Here are your recommendations
                  <span className="text-sm font-normal px-3 py-1 bg-cyan-400/10 text-cyan-300 rounded-full">
                    {results.length} matches found
                  </span>
                </h3>
                <p className="text-gray-400 text-sm mt-1">
                  Sorted by neural network confidence score
                </p>
              </div>
              <div className="text-sm text-gray-500">
                Real-time analysis complete
              </div>
            </div>

            {/* Results Grid */}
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
                  {/* Card Glow Effect */}
                  <div className="absolute -inset-0.5 bg-linear-to-r from-cyan-500/20 via-blue-500/20 to-purple-500/20 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-500" />

                  {/* Card Content */}
                  <div className="relative bg-linear-to-r from-gray-900/70 to-black/60 backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-700/50 group-hover:border-cyan-500/50 transition-all duration-500 h-full flex flex-col">
                    {/* Card Header */}
                    <div className="p-6 flex-1">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-2">
                            <div
                              className={`p-1.5 rounded-lg ${
                                r.type === "movie"
                                  ? "bg-purple-500/20"
                                  : "bg-emerald-500/20"
                              }`}
                            >
                              {r.type === "movie" ? (
                                <Film className="w-4 h-4 text-purple-300" />
                              ) : (
                                <Music className="w-4 h-4 text-emerald-300" />
                              )}
                            </div>
                            <span
                              className={`text-xs font-medium px-2 py-1 rounded-full ${
                                r.type === "movie"
                                  ? "bg-purple-500/20 text-purple-300"
                                  : "bg-emerald-500/20 text-emerald-300"
                              }`}
                            >
                              {r.type?.toUpperCase()}
                            </span>
                          </div>

                          <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors duration-300 line-clamp-2 mb-3">
                            {r.title}
                          </h3>

                          {r.description && (
                            <p className="text-sm text-gray-400 line-clamp-2 mb-4">
                              {r.description}
                            </p>
                          )}

                          {/* Metadata */}
                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-xs text-gray-500">
                                Neural Score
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
                                Confidence
                              </span>
                              <div className="w-16 h-1.5 bg-gray-800 rounded-full overflow-hidden">
                                <motion.div
                                  className="h-full bg-linear-to-r from-cyan-500 to-blue-500"
                                  initial={{ width: 0 }}
                                  animate={{
                                    width: `${(r.confidence || 0.8) * 100}%`,
                                  }}
                                  transition={{ delay: i * 0.1 + 0.5 }}
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Card Footer */}
                    <div className="px-6 py-4 bg-gray-900/50 border-t border-gray-700/50">
                      <div className="flex items-center justify-between">
                        <div className="text-xs text-gray-400">
                          Rank{" "}
                          <span className="text-white font-bold">#{i + 1}</span>
                        </div>
                        <button className="text-xs px-3 py-1.5 bg-gray-800/50 hover:bg-cyan-500/20 rounded-lg text-gray-300 hover:text-cyan-300 transition-colors duration-300 flex items-center gap-1.5">
                          <Play className="w-3 h-3" />
                          Preview
                        </button>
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
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-4 bg-gray-900/30 rounded-xl border border-gray-700/30">
                  <div className="text-3xl font-bold text-cyan-400 mb-2">
                    {results.filter((r) => r.type === "movie").length}
                  </div>
                  <div className="text-gray-400">Movie Matches</div>
                </div>
                <div className="text-center p-4 bg-gray-900/30 rounded-xl border border-gray-700/30">
                  <div className="text-3xl font-bold text-emerald-400 mb-2">
                    {results.filter((r) => r.type === "music").length}
                  </div>
                  <div className="text-gray-400">Music Matches</div>
                </div>
                <div className="text-center p-4 bg-gray-900/30 rounded-xl border border-gray-700/30">
                  <div className="text-3xl font-bold text-purple-400 mb-2">
                    {(
                      (results.reduce((acc, r) => acc + (r.score || 0), 0) /
                        results.length) *
                      100
                    ).toFixed(1)}
                    %
                  </div>
                  <div className="text-gray-400">Avg. Match Quality</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Empty State */}
      {results.length === 0 && !loading && query && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-12"
        >
          <div className="inline-flex flex-col items-center gap-6 max-w-md mx-auto">
            <div className="relative">
              <div className="w-24 h-24 bg-linear-to-r from-gray-900 to-black rounded-2xl border border-gray-700/50 flex items-center justify-center">
                <Search className="w-12 h-12 text-gray-600" />
              </div>
              <div className="absolute inset-0 border-2 border-dashed border-gray-600/30 rounded-2xl animate-ping" />
            </div>
            <div className="space-y-3">
              <h3 className="text-2xl font-bold text-white">
                No Patterns Found
              </h3>
              <p className="text-gray-400">
                Our algorithm couldn't find cross-media matches for your query.
                Try different keywords or explore specific genres.
              </p>
              <button
                onClick={() => setQuery("")}
                className="mt-4 px-6 py-3 bg-linear-to-r from-gray-800 to-black hover:from-gray-700 hover:to-gray-900 rounded-xl text-white font-medium border border-gray-700/50 transition-all duration-300 inline-flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                Start New Search
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
