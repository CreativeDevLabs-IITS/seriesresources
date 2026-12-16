import { useLayoutEffect } from "react";
import { ArrowLeft } from "lucide-react";
import {
  QUIZ_QUESTIONS,
  SITUATIONAL_QUESTION,
  SITUATIONAL_ANSWER_KEY,
  ESSAY_QUESTION,
  ESSAY_ANSWER_KEY,
} from "../data/quizData";

export default function AnswerKeyPage() {
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="quiz-page">
      <div className="quiz-page__inner">
        <nav className="quiz-page__nav">
          <a href="#/quiz" className="btn">
            <ArrowLeft size={16} /> Back to Quiz
          </a>
        </nav>

        <header className="quiz-page__header">
          <span className="eyebrow">Answer Key</span>
          <h1 className="headline">Here&rsquo;s What We Were Looking For.</h1>
          <p className="subtitle">Correct answers and grading notes for all 17 questions.</p>
        </header>

        <ol className="quiz-list">
          {QUIZ_QUESTIONS.map((q, i) => (
            <li className="quiz-question glass-card" key={q.prompt}>
              <span className="quiz-question__index">{String(i + 1).padStart(2, "0")}</span>
              <div className="quiz-question__body">
                <p className="quiz-question__prompt">{q.prompt}</p>
                <p className="answer-key__correct">
                  Correct answer: <strong>{String.fromCharCode(65 + q.answerIndex)}. {q.options[q.answerIndex]}</strong>
                </p>
                <p className="body-text">{q.explanation}</p>
              </div>
            </li>
          ))}

          <li className="quiz-special glass-card">
            <span className="quiz-special__tag">Situational &mdash; Question 16</span>
            <p className="quiz-question__prompt">{SITUATIONAL_QUESTION.prompt}</p>
            <p className="answer-key__correct">Model answer:</p>
            <p className="body-text">{SITUATIONAL_ANSWER_KEY.modelAnswer}</p>
            <p className="body-text answer-key__notes">{SITUATIONAL_ANSWER_KEY.gradingNotes}</p>
          </li>

          <li className="quiz-special glass-card">
            <span className="quiz-special__tag">Essay &mdash; Question 17 &middot; {ESSAY_ANSWER_KEY.points} points</span>
            <p className="quiz-question__prompt">{ESSAY_QUESTION.prompt}</p>
            <ul className="answer-key__rubric">
              {ESSAY_ANSWER_KEY.rubric.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </li>
        </ol>

        <div className="quiz-page__footer">
          <a href="#/quiz" className="btn">
            <ArrowLeft size={16} /> Back to Quiz
          </a>
        </div>
      </div>
    </div>
  );
}
