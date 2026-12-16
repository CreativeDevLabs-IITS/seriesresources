import { useLayoutEffect } from "react";
import { ArrowLeft, KeyRound } from "lucide-react";
import { QUIZ_QUESTIONS, SITUATIONAL_QUESTION, ESSAY_QUESTION } from "../data/quizData";

export default function QuizPage() {
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="quiz-page">
      <div className="quiz-page__inner">
        <nav className="quiz-page__nav">
          <a href="#/" className="btn">
            <ArrowLeft size={16} /> Back to Report
          </a>
          <a href="#/answer-key" className="btn">
            <KeyRound size={16} /> View Answer Key
          </a>
        </nav>

        <header className="quiz-page__header">
          <span className="eyebrow">Knowledge Check</span>
          <h1 className="headline">Test What You&rsquo;ve Learned.</h1>
          <p className="subtitle">
            15 questions on the Web&rsquo;s origins and evolution, one real-world scenario, and a short essay.
            No login, no timer &mdash; just see how much stuck.
          </p>
        </header>

        <ol className="quiz-list">
          {QUIZ_QUESTIONS.map((q, i) => (
            <li className="quiz-question glass-card" key={q.prompt}>
              <span className="quiz-question__index">{String(i + 1).padStart(2, "0")}</span>
              <div className="quiz-question__body">
                <p className="quiz-question__prompt">{q.prompt}</p>
                <ul className="quiz-options">
                  {q.options.map((opt, oi) => (
                    <li className="quiz-option" key={opt}>
                      <span className="quiz-option__letter">{String.fromCharCode(65 + oi)}</span>
                      <span>{opt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}

          <li className="quiz-special glass-card">
            <span className="quiz-special__tag">Situational &mdash; Question 16</span>
            <p className="quiz-special__scenario">{SITUATIONAL_QUESTION.scenario}</p>
            <p className="quiz-question__prompt">{SITUATIONAL_QUESTION.prompt}</p>
            <div className="quiz-answer-lines" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
          </li>

          <li className="quiz-special glass-card">
            <span className="quiz-special__tag">Essay &mdash; Question 17 &middot; {ESSAY_QUESTION.points} points</span>
            <p className="quiz-question__prompt">{ESSAY_QUESTION.prompt}</p>
            <div className="quiz-answer-lines" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>
          </li>
        </ol>

        <div className="quiz-page__footer">
          <a href="#/answer-key" className="btn">
            <KeyRound size={16} /> View Answer Key
          </a>
        </div>
      </div>
    </div>
  );
}
