import { useState } from "react";
import Sidebar from "./components/Sidebar";
import QuestionCard from "./components/QuestionCard";
import { createQuizSession } from "./services/retrieval";

export default function App() {
  const [topic, setTopic] = useState("");
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  function loadTopic(selectedTopic) {
    const session = createQuizSession(selectedTopic, 10);

    setTopic(selectedTopic);
    setQuestions(session);
    setCurrentIndex(0);
    setScore(0);
    setCompleted(false);
  }

  function handleCorrect() {
    setScore((prev) => prev + 1);
  }

  function handleNext() {
    if (currentIndex + 1 >= questions.length) {
      setCompleted(true);
      return;
    }

    setCurrentIndex((prev) => prev + 1);
  }

  const currentQuestion = questions[currentIndex];

  return (
    <div className="min-h-screen bg-[#0B1020] text-white flex">
      <Sidebar
        currentTopic={topic}
        onSelectTopic={loadTopic}
        score={score}
        current={currentIndex + 1}
        total={questions.length || 10}
      />

      <main className="flex-1 p-10 overflow-auto">
        {!topic && (
          <div className="h-full flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-6xl font-bold mb-6">
                AI Quiz Platform
              </h1>

              <p className="text-gray-400 text-xl max-w-2xl">
                Select a topic from the sidebar to start a
                10-question session.
              </p>
            </div>
          </div>
        )}

        {topic && !completed && currentQuestion && (
          <div>
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold mb-2">
                  {topic}
                </h2>

                <p className="text-gray-400">
                  Question {currentIndex + 1} of{" "}
                  {questions.length}
                </p>
              </div>
            </div>

            <QuestionCard
			  key={currentQuestion.id}
			  question={currentQuestion}
			  onCorrect={handleCorrect}
			  onNext={handleNext}
			/>
          </div>
        )}

        {completed && (
          <div className="h-full flex items-center justify-center">
            <div className="bg-[#111827] border border-white/10 rounded-3xl p-12 text-center max-w-xl w-full">
              <h1 className="text-5xl font-bold mb-6 text-violet-400">
                Session Complete
              </h1>

              <p className="text-2xl mb-8">
                Final Score: {score} / {questions.length}
              </p>

              <button
                onClick={() => loadTopic(topic)}
                className="px-8 py-4 rounded-2xl bg-violet-600 hover:bg-violet-500 transition-all"
              >
                Retry Session
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}