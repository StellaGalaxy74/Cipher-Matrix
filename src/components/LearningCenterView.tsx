import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Award, BookOpen, CheckCircle2, HelpCircle, RotateCcw, XCircle } from 'lucide-react';
import type { LearningTopic, QuizQuestion } from '../i18n';

export function LearningCenterView() {
  const { t } = useTranslation();
  const [tab, setTab] = useState<'guides' | 'quiz'>('guides');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const topics = t('learning.topics', { returnObjects: true }) as LearningTopic[];
  const questions = t('learning.questions', { returnObjects: true }) as QuizQuestion[];
  const activeQuestion = questions[currentIdx];

  const handleSelectOption = (optIdx: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(optIdx);
    if (optIdx === activeQuestion.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setFinished(true);
    }
  };

  const handleResetQuiz = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setScore(0);
    setFinished(false);
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 dark:border-[#164A70] bg-white/88 dark:bg-[#0A1930]/65 backdrop-blur-md p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 shadow-[0_0_24px_rgba(0,191,255,0.08)]">
        <div>
          <h2 className="text-xl font-bold cyber-heading">{t('learning.title')}</h2>
          <p className="text-sm text-slate-600 dark:text-[#9CB8D0] mt-0.5">
            {t('learning.subtitle')}
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-[#030914] border border-slate-200 dark:border-[#164A70] self-start">
          <button
            type="button"
            onClick={() => setTab('guides')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
              tab === 'guides'
                ? 'bg-[#1677FF] text-white shadow-[0_0_12px_rgba(0,191,255,0.28)]'
                : 'text-slate-600 dark:text-[#9CB8D0] hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            {t('learning.guidesTab')}
          </button>
          <button
            type="button"
            onClick={() => setTab('quiz')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
              tab === 'quiz'
                ? 'bg-[#1677FF] text-white shadow-[0_0_12px_rgba(0,191,255,0.28)]'
                : 'text-slate-600 dark:text-[#9CB8D0] hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <HelpCircle className="w-3.5 h-3.5" />
            {t('learning.quizTab')}
          </button>
        </div>
      </div>

      {tab === 'guides' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {topics.map((topic) => (
            <article
              key={topic.id}
              className="rounded-xl border border-slate-200 dark:border-[#164A70] hover:border-[#00BFFF]/70 bg-white/88 dark:bg-[#0A1930]/65 backdrop-blur-md p-5 space-y-3 transition-colors"
            >
              <h3 className="text-base font-bold text-sky-700 dark:text-[#8BE8FF]">
                {topic.title}
              </h3>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-[#9CB8D0]">
                {topic.summary}
              </p>
              <ul className="space-y-2 pt-2 border-t border-slate-200 dark:border-[#164A70]/60 text-xs text-slate-700 dark:text-white/90">
                {topic.tips.map((tip, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#00BFFF] shrink-0 mt-0.5" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-slate-200 dark:border-[#164A70] bg-white/88 dark:bg-[#0A1930]/65 backdrop-blur-md p-6 max-w-3xl space-y-5 shadow-[0_0_24px_rgba(0,191,255,0.08)]">
          {finished ? (
            <div className="py-6 text-center space-y-4">
              <Award className="w-12 h-12 text-[#00E5FF] mx-auto" />
              <div className="space-y-1">
                <div className="text-xs uppercase tracking-wider text-slate-500 dark:text-[#9CB8D0]">
                  {t('learning.scoreLabel')}
                </div>
                <div className="text-4xl font-bold font-mono tabular-nums text-sky-700 dark:text-[#00E5FF]">
                  {score} / {questions.length}
                </div>
              </div>
              <p className="text-sm text-slate-700 dark:text-[#9CB8D0] max-w-md mx-auto">
                {score >= Math.ceil(questions.length * 0.6)
                  ? t('learning.quizSummaryPass')
                  : t('learning.quizSummaryReview')}
              </p>
              <button
                type="button"
                onClick={handleResetQuiz}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1677FF] hover:bg-[#0095E8] text-white text-sm font-semibold transition-all shadow-[0_0_14px_rgba(0,191,255,0.28)]"
              >
                <RotateCcw className="w-4 h-4" />
                {t('learning.retryQuiz')}
              </button>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between gap-4 pb-3 border-b border-slate-200 dark:border-[#164A70]/70">
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    {t('learning.quizTitle')}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-[#9CB8D0]">
                    {t('learning.quizSubtitle')}
                  </p>
                </div>
                <div className="text-xs font-mono tabular-nums text-sky-700 dark:text-[#00E5FF] shrink-0">
                  {t('learning.questionLabel')} {currentIdx + 1} {t('learning.ofLabel')}{' '}
                  {questions.length}
                </div>
              </div>

              <div className="text-base font-semibold text-slate-900 dark:text-white leading-snug">
                {activeQuestion.question}
              </div>

              <div className="space-y-2.5">
                {activeQuestion.options.map((opt, idx) => {
                  const isAnswered = selectedOption !== null;
                  const isCorrect = idx === activeQuestion.correctIndex;
                  const isSelected = idx === selectedOption;

                  let btnClass =
                    'border-slate-300 dark:border-[#164A70] hover:border-[#00BFFF] text-slate-800 dark:text-white';
                  if (isAnswered) {
                    if (isCorrect) {
                      btnClass =
                        'border-[#00E5FF] bg-[#00BFFF]/15 text-sky-900 dark:text-[#8BE8FF]';
                    } else if (isSelected) {
                      btnClass =
                        'border-rose-500 bg-rose-500/15 text-rose-800 dark:text-rose-200';
                    } else {
                      btnClass =
                        'border-slate-200 dark:border-[#164A70]/50 text-slate-400 dark:text-[#9CB8D0]/60';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => handleSelectOption(idx)}
                      className={`w-full text-left px-4 py-3 rounded-lg border text-sm transition-colors flex items-center justify-between gap-3 ${btnClass}`}
                    >
                      <span>{opt}</span>
                      {isAnswered && isCorrect && (
                        <CheckCircle2 className="w-4 h-4 text-[#00E5FF] shrink-0" />
                      )}
                      {isAnswered && isSelected && !isCorrect && (
                        <XCircle className="w-4 h-4 text-rose-500 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {selectedOption !== null && (
                <div className="space-y-4 pt-2">
                  <div className="rounded-lg border border-[#00BFFF]/35 bg-[#00BFFF]/10 p-3.5 text-xs text-sky-900 dark:text-[#8BE8FF]">
                    {activeQuestion.explanation}
                  </div>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="px-5 py-2.5 rounded-lg bg-[#1677FF] hover:bg-[#0095E8] text-white text-sm font-semibold transition-all shadow-[0_0_14px_rgba(0,191,255,0.28)]"
                  >
                    {currentIdx + 1 < questions.length
                      ? t('learning.nextQuestion')
                      : t('learning.finishQuiz')}
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}
