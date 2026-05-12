const topics = [
  "Multi-Agent & Orchestration",
  "Data Engineering",
  "Prompt Engineering",
  "AI Product Thinking",
  "Data for AI",
];

export default function Sidebar({
  currentTopic,
  onSelectTopic,
  score,
  current,
  total,
}) {
  return (
    <div className="w-72 bg-[#111827] border-r border-white/10 p-6 flex flex-col justify-between">
      <div>
        <h1 className="text-2xl font-bold mb-8 text-violet-400">
          AI Quiz
        </h1>

        <div className="space-y-3">
          {topics.map((topic) => {
            const active = currentTopic === topic;

            return (
              <button
                key={topic}
                onClick={() => onSelectTopic(topic)}
                className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-200
                  ${
                    active
                      ? "bg-violet-600 text-white"
                      : "bg-white/5 hover:bg-white/10"
                  }
                `}
              >
                {topic}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-8 bg-white/5 rounded-2xl p-4 border border-white/10">
        <div className="flex justify-between mb-2">
          <span>Score</span>
          <span>{score}</span>
        </div>

        <div className="flex justify-between mb-4">
          <span>Progress</span>
          <span>
            {current}/{total}
          </span>
        </div>

        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-violet-500 transition-all duration-300"
            style={{ width: `${(current / total) * 100 || 0}%` }}
          />
        </div>
      </div>
    </div>
  );
}