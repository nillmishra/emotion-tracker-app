import { useState } from "react";
import Header from "../components/common/Header";

function MoodJournal() {
  const [mood, setMood] = useState(5);
  const [notes, setNotes] = useState("");

  const getMoodEmoji = () => {
    if (mood <= 2) return "😔";
    if (mood <= 4) return "😕";
    if (mood <= 6) return "😐";
    if (mood <= 8) return "🙂";
    return "😊";
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Mood saved: ${mood}/10\nNotes: ${notes || "None"}`);
    setNotes("");
  };

  // percent for progress fill (1..10 mapped to 0..100)
  const percent = ((mood - 1) / 9) * 100;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="max-w-4xl mx-auto p-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Mood Journal</h1>
        <p className="text-gray-600 mb-8">
          Track your emotional wellness journey
        </p>

        <div className="bg-white rounded-lg shadow-lg p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Mood Slider */}
            <div>
              <label className="block text-lg font-semibold mb-4">
                How are you feeling today?
              </label>
              <div className="text-center mb-4">
                <span className="text-6xl">{getMoodEmoji()}</span>
                <p className="text-4xl font-bold text-blue-600 mt-2">
                  {mood}/10
                </p>
              </div>

              <input
                type="range"
                min="1"
                max="10"
                step="1"
                value={mood}
                onChange={(e) => setMood(Number(e.target.value))}
                onInput={(e) => setMood(Number(e.target.value))} // fixes some browsers that fire only onInput while dragging
                className="range relative z-10"
                style={{
                  background: `linear-gradient(to right, #3b82f6 ${percent}%, #e5e7eb ${percent}%)`,
                }}
              />
              <div className="flex justify-between text-sm text-gray-500 mt-2">
                <span>😔 Very Bad</span>
                <span>😊 Excellent</span>
              </div>
            </div>

            {/* Notes */}
            <div>
              <label className="block text-sm font-semibold mb-2">
                Notes (Optional)
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 bg-white placeholder-gray-500"
                rows="4"
                placeholder="What's on your mind? How was your day?"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold transition-colors"
            >
              Save Entry
            </button>
          </form>
        </div>

        {/* Tips Section */}
        <div className="mt-6 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-6">
          <h3 className="font-semibold text-lg mb-3">💡 Mood Tracking Tips</h3>
          <ul className="space-y-2 text-sm text-gray-700">
            <li>✓ Track your mood daily for best insights</li>
            <li>✓ Notice patterns over time</li>
            <li>✓ Be honest with yourself</li>
            <li>✓ Celebrate small improvements</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default MoodJournal;
