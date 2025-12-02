import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import MovieRecommender from "./components/MovieRecommender";
import MusicRecommender from "./components/MusicRecommender";
import HybridRecommender from "./components/HybridRecommender";
import {
  Film,
  Music,
  Sparkles,
  Search,
  Zap,
  Grid3x3,
  RadioTower,
  Brain,
  Cpu,
  Satellite,
} from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState("hybrid");

  const tabs = [
    {
      id: "hybrid",
      label: "Quantum AI",
      component: <HybridRecommender />,
      icon: <Sparkles className="w-5 h-5" />,
      color: "from-cyan-400 via-blue-400 to-purple-500",
      bgGradient:
        "bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-purple-500/10",
    },
    {
      id: "movie",
      label: "Cinema AI",
      component: <MovieRecommender />,
      icon: <Film className="w-5 h-5" />,
      color: "from-purple-400 via-pink-400 to-rose-500",
      bgGradient:
        "bg-gradient-to-r from-purple-500/10 via-pink-500/10 to-rose-500/10",
    },
    {
      id: "music",
      label: "Audio AI",
      component: <MusicRecommender />,
      icon: <Music className="w-5 h-5" />,
      color: "from-emerald-400 via-teal-400 to-cyan-500",
      bgGradient:
        "bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-cyan-500/10",
    },
  ];

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-950 via-black to-gray-900 text-white overflow-x-hidden">
      {/* Animated Background Particles */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-cyan-400/30 rounded-full"
            initial={{
              x: Math.random() * 100 + "vw",
              y: Math.random() * 100 + "vh",
            }}
            animate={{
              x: Math.random() * 100 + "vw",
              y: Math.random() * 100 + "vh",
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}

        {/* Gradient Orbs */}
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-1/3 -left-20 w-60 h-60 bg-purple-500/5 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute -bottom-40 left-1/2 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse delay-500" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,var(--tw-gradient-stops))] from-transparent via-black/40 to-black" />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", delay: 0.2 }}
            className="inline-flex items-center gap-3 mb-6 px-6 py-3 bg-gray-900/30 backdrop-blur-xl rounded-2xl border border-gray-700/50 shadow-2xl"
          >
            <div className="flex items-center gap-2">
              <Brain className="w-5 h-5 text-cyan-400 animate-pulse" />
              <Cpu className="w-5 h-5 text-purple-400 animate-pulse" />
              <Satellite className="w-5 h-5 text-emerald-400 animate-pulse" />
            </div>
            <span className="text-sm font-medium text-gray-300">
              Neural Recommender System v2.1
            </span>
          </motion.div>

          <motion.div
            initial={{ scale: 0.95 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-4 tracking-tight">
              <span className="bg-linear-to-br from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                VIBE
              </span>
              <span className="text-white ml-4">MATRIX</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
              Advanced AI-powered entertainment discovery across 50K+ movies and
              songs
            </p>
          </motion.div>

          {/* Live Stats Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="inline-grid grid-cols-3 gap-6 mt-8 px-8 py-4 bg-gray-900/40 backdrop-blur-xl rounded-2xl border border-gray-700/30 shadow-xl"
          >
            <div className="text-center">
              <div className="flex items-center justify-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <div className="text-2xl font-bold text-cyan-300">Active</div>
              </div>
              <div className="text-sm text-gray-400 mt-1">System Status</div>
            </div>
            <div className="text-center border-x border-gray-700/30 px-6">
              <div className="text-2xl font-bold text-purple-300">50K+</div>
              <div className="text-sm text-gray-400 mt-1">Titles Analyzed</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-emerald-300">99.8%</div>
              <div className="text-sm text-gray-400 mt-1">Accuracy Rate</div>
            </div>
          </motion.div>
        </motion.header>

        {/* Tab Navigation - Glass Morphism */}
        <motion.nav
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-12"
        >
          <div className="relative max-w-2xl mx-auto">
            {/* Background Glow */}
            <div className="absolute inset-0 bg-linear-to-br from-cyan-500/10 via-purple-500/10 to-emerald-500/10 blur-xl rounded-3xl" />

            {/* Tab Container */}
            <div className="relative bg-gray-900/40 backdrop-blur-xl rounded-2xl p-1.5 border border-gray-700/50 shadow-2xl shadow-black/50">
              <div className="grid grid-cols-3 gap-1.5">
                {tabs.map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <motion.button
                      key={tab.id}
                      whileHover={{ scale: 1.02, y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setActiveTab(tab.id)}
                      className={`
                        relative px-6 py-4 rounded-xl text-sm font-semibold transition-all duration-300
                        flex items-center justify-center gap-3 group overflow-hidden
                        ${
                          isActive
                            ? `text-white shadow-lg`
                            : "text-gray-400 hover:text-white hover:bg-gray-800/30"
                        }
                      `}
                    >
                      {/* Animated Background */}
                      {isActive && (
                        <>
                          <motion.div
                            layoutId="tabBackground"
                            className={`absolute inset-0 rounded-xl bg-linear-to-t ${tab.color}`}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.3 }}
                          />
                          <div className="absolute inset-0 bg-linear-to-t from-white/5 to-transparent rounded-xl" />
                        </>
                      )}

                      {/* Content */}
                      <span className="relative z-10 flex items-center gap-3">
                        <div
                          className={`p-2 rounded-lg ${
                            isActive ? "bg-white/10" : "bg-gray-800/50"
                          }`}
                        >
                          {tab.icon}
                        </div>
                        {tab.label}
                      </span>

                      {/* Active Indicator */}
                      {isActive && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-white rounded-full"
                        />
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.nav>

        {/* Main Content Area */}
        <main className="relative">
          {/* Floating UI Elements */}
          <div className="absolute -top-20 -left-20 w-40 h-40 bg-cyan-500/3 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-purple-500/3 rounded-full blur-3xl" />

          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{
              duration: 0.5,
              type: "spring",
              stiffness: 100,
            }}
            className="relative"
          >
            {/* Content Container */}
            <div className="bg-linear-to-r from-gray-900/40 via-black/40 to-gray-900/20 backdrop-blur-xl rounded-3xl border border-gray-700/30 shadow-2xl shadow-black/40 overflow-hidden">
              {/* Dynamic Header Bar */}
              <div
                className={`px-8 py-6 border-b border-gray-700/30 ${
                  tabs.find((t) => t.id === activeTab)?.bgGradient
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div
                      className={`p-3 rounded-xl bg-linear-to-t ${
                        tabs.find((t) => t.id === activeTab)?.color
                      } bg-opacity-20 border border-white/10`}
                    >
                      {tabs.find((t) => t.id === activeTab)?.icon}
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-white">
                        {tabs.find((t) => t.id === activeTab)?.label}
                      </h2>
                      <p className="text-sm text-gray-300">
                        Real-time neural network analysis
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 px-4 py-2 bg-gray-800/50 rounded-xl border border-gray-700/50">
                    <RadioTower className="w-4 h-4 text-cyan-400" />
                    <span className="text-sm text-gray-300">Processing</span>
                    <div className="flex gap-1">
                      {[...Array(3)].map((_, i) => (
                        <motion.div
                          key={i}
                          className="w-1 h-1 bg-cyan-400 rounded-full"
                          animate={{ scale: [1, 1.5, 1] }}
                          transition={{
                            duration: 1.5,
                            repeat: Infinity,
                            delay: i * 0.2,
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Content Area */}
              <div className="p-8">
                <AnimatePresence mode="wait">
                  {tabs.find((tab) => tab.id === activeTab)?.component}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </main>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-12 pt-8 border-t border-gray-800/30"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-linear-to-r from-cyan-500/10 to-blue-500/10 rounded-lg border border-cyan-500/20">
                <Grid3x3 className="w-6 h-6 text-cyan-400" />
              </div>
              <div>
                <div className="font-bold text-white">
                  Quantum Recommender v2.1
                </div>
                <div className="text-sm text-gray-500">
                  Powered by Deep Neural Networks
                </div>
              </div>
            </div>

            <div className="text-center">
              <div className="text-gray-400 text-sm">
                <span className="text-white font-medium">
                  © 2024 VibeMatrix
                </span>
                <span className="mx-3 text-gray-600">•</span>
                <span>Semantic AI Engine</span>
              </div>
              <div className="text-xs text-gray-600 mt-2">
                Processing latency: &lt;200ms • Uptime: 99.99%
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-xs text-gray-500">Connected Users</div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                  <div className="font-bold text-white">1,243</div>
                </div>
              </div>
              <div className="flex -space-x-2">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full bg-linear-to-br from-cyan-400 to-blue-500 border-2 border-gray-900 shadow-lg"
                  />
                ))}
              </div>
            </div>
          </div>
        </motion.footer>
      </div>
    </div>
  );
}
