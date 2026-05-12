import { useState } from "react";

export default function QuestionCard({
  question,
  onNext,
  onCorrect,
}) {
  const [selected, setSelected] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit() {
    if (!selected) return;

    setSubmitted(true);

    if (selected === question.answer) {
      onCorrect();
    }
  }

  function getButtonStyle(option) {
    if (!submitted) {
      return "bg-white/5 hover:bg-white/10 border-white/10";
    }

    if (option === question.answer) {
      return "bg-green-500/20 border-green-500 text-green-300";
    }

    if (
      option === selected &&
      option !== question.answer
    ) {
      return "bg-red-500/20 border-red-500 text-red-300";
    }

    return "bg-white/5 border-white/10 opacity-50";
  }

  return (
    <div className="max-w-4xl mx-auto bg-[#111827] border border-white/10 rounded-3xl p-10 shadow-2xl">
      <div className="flex items-center justify-between mb-8">
        <div className="flex gap-2 flex-wrap">
          {question.tags?.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 rounded-full text-sm bg-violet-500/20 text-violet-300"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <h2 className="text-3xl font-bold mb-10 leading-relaxed">
        {question.question}
      </h2>

      <div className="space-y-4">
        {question.options.map((option) => (
          <button
            key={option}
            disabled={submitted}
            onClick={() => setSelected(option)}
            className={`
              w-full
              text-left
              p-5
              rounded-2xl
              border
              transition-all
              duration-200
              ${getButtonStyle(option)}
              ${
                selected === option
                  ? "ring-2 ring-violet-400"
                  : ""
              }
            `}
          >
            {option}
          </button>
        ))}
      </div>

      {!submitted ? (
        <button
          onClick={handleSubmit}
          className="mt-8 px-6 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 transition-all"
        >
          Submit Answer
        </button>
      ) : (
        <div className="mt-8">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6">
            <h3 className="text-lg font-semibold mb-3 text-violet-300">
              Explanation
            </h3>

            <p className="text-gray-300 leading-relaxed">
              {question.explanation}
            </p>
          </div>

          <button
            onClick={onNext}
            className="px-6 py-3 rounded-xl bg-green-600 hover:bg-green-500 transition-all"
          >
            Next Question
          </button>
        </div>
      )}
    </div>
  );
}