import { ALL_QUESTIONS } from "../data/allQuestions";

export function getQuestionsBySubject(subject) {
  return ALL_QUESTIONS.filter(
    (q) => q.subject.toLowerCase() === subject.toLowerCase()
  );
}

export function shuffleArray(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

export function createQuizSession(subject, limit = 10) {
  const filtered = getQuestionsBySubject(subject);
  const shuffled = shuffleArray(filtered);

  return shuffled.slice(0, limit);
}