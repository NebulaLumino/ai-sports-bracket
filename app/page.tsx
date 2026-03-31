"use client";

import { useState } from "react";

export default function SportsBracketPage() {
  const [form, setForm] = useState({
    tournamentType: "",
    matchups: "",
    teamStats: "",
    seedings: "",
    historicalData: "",
  });
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setOutput(data.output);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="mb-10">
          <h1 className="text-4xl font-bold mb-2" style={{ color: "hsl(225, 70%, 55%)" }}>
            Sports Bracket Predictor & Win Probability Analyzer
          </h1>
          <p className="text-gray-400 text-lg">
            Generate win probability estimates and bracket predictions based on team performance metrics.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 mb-10">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Tournament / Bracket Type</label>
            <select
              name="tournamentType"
              className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-400 transition-colors"
              value={form.tournamentType}
              onChange={handleChange}
            >
              <option value="">Select...</option>
              <option value="ncaaMarchMadness">NCAA March Madness (68 teams)</option>
              <option value="nbaPlayoffs">NBA Playoffs (16 teams)</option>
              <option value="nflPlayoffs">NFL Playoffs</option>
              <option value="worldCup">World Cup / International Tournament</option>
              <option value="custom">Custom Bracket / League</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Matchup Information</label>
            <textarea
              required
              className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-400 transition-colors"
              rows={3}
              placeholder="List teams and matchups: e.g. Team A (seed #1) vs Team B (seed #16), Team C vs Team D, or enter bracket structure..."
              value={form.matchups}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Team Performance Statistics</label>
            <textarea
              className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-400 transition-colors"
              rows={3}
              placeholder="e.g. Team A: 28-4 record, +12.3 point differential, 3rd in offense, 1st in defense; Team B: 20-12, -2.1 differential..."
              value={form.teamStats}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Seedings / Rankings (if applicable)</label>
            <textarea
              className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-400 transition-colors"
              rows={2}
              placeholder="e.g. Team A: #1 seed, Team B: #16 seed, Team C: #8 seed, Team D: #9 seed..."
              value={form.seedings}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Head-to-Head / Historical Data</label>
            <textarea
              className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-400 transition-colors"
              rows={2}
              placeholder="e.g. Team A beat Team B in regular season 78-65, 3-1 H2H record this decade..."
              value={form.historicalData}
              onChange={handleChange}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 rounded-xl font-semibold text-white transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ backgroundColor: "hsl(225, 70%, 55%)" }}
          >
            {loading ? "Analyzing Bracket..." : "Generate Bracket Predictions & Win Probabilities"}
          </button>
        </form>

        {error && (
          <div className="mb-6 p-4 bg-red-900/30 border border-red-700 rounded-xl text-red-300 text-sm">
            {error}
          </div>
        )}

        {output && (
          <div className="bg-gray-800/40 border border-gray-700 rounded-2xl p-6 md:p-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-200">Bracket Predictions & Win Probability Analysis</h2>
              <span className="text-xs text-gray-500">AI Generated</span>
            </div>
            <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap">
              {output}
            </div>
          </div>
        )}

        <p className="mt-8 text-center text-gray-600 text-xs">
          Bracket predictions are for entertainment only. Past performance does not guarantee future results. Gamble responsibly.
        </p>
      </div>
    </div>
  );
}
