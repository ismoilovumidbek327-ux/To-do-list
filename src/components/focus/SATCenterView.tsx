import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  ExternalLink,
  Play,
  Sparkles,
  Timer,
} from 'lucide-react';
import {
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  FocusState,
  SATMistake,
  SATQuestion,
  SATResult,
  SATSkill,
} from '../../types/focus';
import {
  GRAMMAR_LESSONS,
  SAT_FORMULAS,
  SAT_QUESTION_BANK,
} from '../../data/satBank';
import {
  analyzeSATMistakeAI,
  getSATDiagnosticAdviceAI,
} from '../../lib/focusApi';
import { todayInTashkent, tr } from '../../lib/focusI18n';

interface SATCenterViewProps {
  state: FocusState;
  onRecordResult: (result: SATResult, newMistakes: SATMistake[], xpEarned: number) => void;
  onUpdateMistake: (mistake: SATMistake) => void;
}

export const SATCenterView: React.FC<SATCenterViewProps> = ({
  state,
  onRecordResult,
  onUpdateMistake,
}) => {
  const lang = state.profile.language;
  const [tab, setTab] = useState<'overview' | 'practice' | 'mistakes' | 'formulas' | 'grammar'>('overview');

  // Active quiz state
  const [quizKind, setQuizKind] = useState<'diagnostic' | 'drill' | 'full_practice'>('diagnostic');
  const [quizQuestions, setQuizQuestions] = useState<SATQuestion[]>([]);
  const [qIdx, setQIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [running, setRunning] = useState(false);
  const [diagAdvice, setDiagAdvice] = useState('');
  const [lastResult, setLastResult] = useState<SATResult | null>(null);
  const [analyzingId, setAnalyzingId] = useState<string | null>(null);

  useEffect(() => {
    if (!running || secondsLeft <= 0) return;
    const id = window.setInterval(() => {
      setSecondsLeft((s) => Math.max(0, s - 1));
    }, 1000);
    return () => clearInterval(id);
  }, [running, secondsLeft]);

  const startSession = (kind: 'diagnostic' | 'drill' | 'full_practice', section?: 'reading_writing' | 'math') => {
    let qs = [...SAT_QUESTION_BANK];
    if (kind === 'drill' && section) {
      qs = qs.filter((q) => q.section === section);
    } else if (kind === 'drill') {
      qs = qs.sort(() => Math.random() - 0.5).slice(0, 6);
    }
    setQuizKind(kind);
    setQuizQuestions(qs);
    setQIdx(0);
    setAnswers({});
    setSecondsLeft(qs.length * 75);
    setLastResult(null);
    setDiagAdvice('');
    setRunning(true);
    setTab('practice');
  };

  const finishQuiz = async () => {
    setRunning(false);
    const rwQs = quizQuestions.filter((q) => q.section === 'reading_writing');
    const mQs = quizQuestions.filter((q) => q.section === 'math');
    const rwCorrect = rwQs.filter((q) => answers[q.id] === q.correctIndex).length;
    const mCorrect = mQs.filter((q) => answers[q.id] === q.correctIndex).length;
    const rwPct = rwQs.length ? rwCorrect / rwQs.length : 0.5;
    const mPct = mQs.length ? mCorrect / mQs.length : 0.5;

    // Transparent practice band estimate (200..800 per section) — NOT an official College Board score
    const rwEst = Math.round((200 + rwPct * 600) / 10) * 10;
    const mEst = Math.round((200 + mPct * 600) / 10) * 10;
    const totalCorrect = rwCorrect + mCorrect;
    const accuracy = Math.round((totalCorrect / Math.max(1, quizQuestions.length)) * 100);

    const skillMisses: Partial<Record<SATSkill, number>> = {};
    const newMistakes: SATMistake[] = [];
    const now = new Date().toISOString();

    quizQuestions.forEach((q) => {
      const picked = answers[q.id];
      if (picked !== q.correctIndex) {
        skillMisses[q.skill] = (skillMisses[q.skill] || 0) + 1;
        newMistakes.push({
          id: `mst_${Date.now()}_${q.id}`,
          questionId: q.id,
          skill: q.skill,
          section: q.section,
          prompt: q.passage ? `${q.passage}\n\n${q.prompt}` : q.prompt,
          userChoice: picked !== undefined ? q.choices[picked] : '(No answer)',
          correctChoice: q.choices[q.correctIndex],
          reviewed: false,
          createdAt: now,
        });
      }
    });

    const weakSkills = (Object.entries(skillMisses) as Array<[SATSkill, number]>)
      .sort((a, b) => b[1] - a[1])
      .map(([sk]) => sk)
      .slice(0, 4);

    const result: SATResult = {
      id: `satres_${Date.now()}`,
      dateKey: todayInTashkent(),
      kind: quizKind,
      rwScoreEstimate: rwEst,
      mathScoreEstimate: mEst,
      totalEstimate: rwEst + mEst,
      accuracy,
      questionsCount: quizQuestions.length,
      weakSkills,
      createdAt: now,
    };

    const xpEarned = Math.max(25, quizKind === 'diagnostic' ? 80 : totalCorrect * 10);
    onRecordResult(result, newMistakes, xpEarned);
    setLastResult(result);

    if (quizKind === 'diagnostic') {
      try {
        const adv = await getSATDiagnosticAdviceAI({
          rwEstimate: rwEst,
          mathEstimate: mEst,
          weakSkills,
          language: lang,
        });
        setDiagAdvice(adv.recommendation);
      } catch {
        setDiagAdvice(
          tr(
            lang,
            'Focus first on your top missed skills in the Mistake Notebook, then validate on an official College Board Bluebook test.',
            'Avval Xatolar daftaridagi zaif mavzularni mustahkamlang, keyin rasmiy Bluebook testida tekshiring.'
          )
        );
      }
    }
  };

  const handleAnalyzeMistake = async (m: SATMistake) => {
    setAnalyzingId(m.id);
    try {
      const analysis = await analyzeSATMistakeAI({
        prompt: m.prompt,
        skill: m.skill,
        userChoice: m.userChoice,
        correctChoice: m.correctChoice,
        language: lang,
      });
      onUpdateMistake({ ...m, analysis, reviewed: true });
    } catch {
      onUpdateMistake({
        ...m,
        analysis: {
          whyWrong: tr(lang, 'The chosen answer misses a constraint in the question.', 'Tanlangan javob savol shartiga mos emas.'),
          whyRight: `Correct choice: ${m.correctChoice}`,
          concept: m.skill,
          howToRecognize: tr(lang, 'Check keywords and constraints first.', 'Avval kalit so‘zlarni belgilang.'),
          howToAvoid: tr(lang, 'Eliminate three choices explicitly before choosing.', 'Uchta noto‘g‘ri javobni chiqarib tashlang.'),
        },
        reviewed: true,
      });
    } finally {
      setAnalyzingId(null);
    }
  };

  const chartData = useMemo(
    () =>
      [...state.satResults]
        .reverse()
        .map((r) => ({
          date: r.dateKey.slice(5),
          total: r.totalEstimate,
          rw: r.rwScoreEstimate,
          math: r.mathScoreEstimate,
        })),
    [state.satResults]
  );

  const fmtTime = (s: number) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  const currentQ = quizQuestions[qIdx];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-white">{tr(lang, 'Digital SAT Command Center (1200+)', 'Digital SAT Markazi (1200+)')}</h1>
          <p className="text-xs text-amber-300/90 mt-1">
            {tr(
              lang,
              'Important: Scores shown here are practice estimates from short drills — never an official College Board score.',
              'Eslatma: Bu yerdagi ballar qisqa mashqlardan olingan taxminiy ko‘rsatkich, rasmiy College Board natijasi emas.'
            )}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <a
            href="https://www.khanacademy.org/digital-sat"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[var(--border)] bg-white/5 hover:bg-white/10 text-xs text-slate-200"
          >
            <ExternalLink className="w-3.5 h-3.5" /> Khan Academy SAT
          </a>
          <a
            href="https://www.desmos.com/calculator"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[var(--border)] bg-white/5 hover:bg-white/10 text-xs text-slate-200"
          >
            <ExternalLink className="w-3.5 h-3.5" /> Desmos
          </a>
        </div>
      </div>

      {/* Sub-navigation */}
      <div className="flex flex-wrap gap-1.5 border-b border-[var(--border)] pb-2 text-xs">
        {[
          { id: 'overview', label: tr(lang, 'Overview', 'Umumiy') },
          { id: 'practice', label: tr(lang, 'Diagnostic & Practice', 'Diagnostika va Mashq') },
          { id: 'mistakes', label: `${tr(lang, 'Mistake Notebook', 'Xatolar daftari')} (${state.satMistakes.length})` },
          { id: 'formulas', label: tr(lang, 'Formula Library', 'Formulalar') },
          { id: 'grammar', label: tr(lang, 'Grammar Lessons', 'Grammatika') },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id as typeof tab)}
            className={`px-3.5 py-2 rounded-lg font-medium transition ${
              tab === item.id ? 'bg-[var(--accent)] text-white' : 'text-slate-300 hover:bg-white/5'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === 'overview' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="os-card p-5">
              <div className="text-xs text-slate-400">{tr(lang, 'Latest Practice Estimate', 'So‘nggi taxminiy ball')}</div>
              <div className="text-4xl font-bold text-white mt-1">
                {state.satResults[0] ? state.satResults[0].totalEstimate : '—'}
              </div>
              <div className="text-xs text-slate-400 mt-1">
                {state.satResults[0]
                  ? `RW ${state.satResults[0].rwScoreEstimate} · Math ${state.satResults[0].mathScoreEstimate}`
                  : tr(lang, 'Take diagnostic first', 'Avval diagnostika topshiring')}
              </div>
            </div>
            <div className="os-card p-5">
              <div className="text-xs text-slate-400">{tr(lang, 'Target Score', 'Maqsad ball')}</div>
              <div className="text-4xl font-bold text-[var(--accent)] mt-1">{state.profile.satTarget}+</div>
              <div className="text-xs text-slate-400 mt-1">{tr(lang, 'Consistent official Bluebook practice', 'Rasmiy Bluebook mashqlari')}</div>
            </div>
            <div className="os-card p-5">
              <div className="text-xs text-slate-400">{tr(lang, 'Unreviewed Mistakes', 'Tahlil qilinmagan xatolar')}</div>
              <div className="text-4xl font-bold text-amber-400 mt-1">
                {state.satMistakes.filter((m) => !m.reviewed).length}
              </div>
              <button type="button" onClick={() => setTab('mistakes')} className="text-xs text-[var(--accent)] hover:underline mt-1">
                {tr(lang, 'Open Mistake Notebook', 'Xatolar daftarini ochish')}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <button
              type="button"
              onClick={() => startSession('diagnostic')}
              className="os-card p-4 text-left hover:border-[var(--accent)] transition space-y-1.5"
            >
              <Play className="w-5 h-5 text-[var(--accent)]" />
              <div className="font-semibold text-white">{tr(lang, 'Full 16-Q Diagnostic', '16 savollik Diagnostika')}</div>
              <div className="text-xs text-slate-400">{tr(lang, '8 RW + 8 Math across all 8 official skills', '8 RW + 8 Math barcha 8 ko‘nikma bo‘yicha')}</div>
            </button>
            <button
              type="button"
              onClick={() => startSession('drill', 'reading_writing')}
              className="os-card p-4 text-left hover:border-[var(--accent)] transition space-y-1.5"
            >
              <BookOpen className="w-5 h-5 text-emerald-400" />
              <div className="font-semibold text-white">{tr(lang, 'Reading & Writing Drill', 'O‘qish va Yozish mashqi')}</div>
              <div className="text-xs text-slate-400">{tr(lang, 'Timed 8-question practice set', 'Vaqtli 8 savollik mashq')}</div>
            </button>
            <button
              type="button"
              onClick={() => startSession('drill', 'math')}
              className="os-card p-4 text-left hover:border-[var(--accent)] transition space-y-1.5"
            >
              <ClipboardList className="w-5 h-5 text-amber-400" />
              <div className="font-semibold text-white">{tr(lang, 'Math & Desmos Drill', 'Matematika mashqi')}</div>
              <div className="text-xs text-slate-400">{tr(lang, 'Algebra, quadratics, data, geometry', 'Algebra, kvadratik, statistika, geometriya')}</div>
            </button>
          </div>

          {chartData.length > 0 && (
            <div className="os-card p-5">
              <h3 className="text-sm font-semibold text-white mb-3">{tr(lang, 'Practice Estimate Progression', 'Taxminiy ball o‘sishi')}</h3>
              <div className="h-52">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <XAxis dataKey="date" stroke="#64748b" fontSize={11} />
                    <YAxis domain={[400, 1600]} stroke="#64748b" fontSize={11} />
                    <Tooltip contentStyle={{ backgroundColor: '#0b1020', border: '1px solid rgba(148,163,184,0.2)', borderRadius: 8 }} />
                    <Line type="monotone" dataKey="total" stroke="var(--accent)" strokeWidth={2.5} dot={{ r: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}
        </div>
      )}

      {tab === 'practice' && (
        <div className="os-card p-5 space-y-4">
          {!running && !lastResult && (
            <div className="text-center py-8 space-y-4">
              <h3 className="text-lg font-semibold text-white">{tr(lang, 'Choose a Timed Practice Mode', 'Mashq turini tanlang')}</h3>
              <div className="flex flex-wrap justify-center gap-3">
                <button type="button" onClick={() => startSession('diagnostic')} className="px-4 py-2 rounded-lg bg-[var(--accent)] text-white text-sm font-medium">
                  {tr(lang, 'Start Diagnostic (16 Qs)', 'Diagnostika boshlash (16 savol)')}
                </button>
                <button type="button" onClick={() => startSession('drill', 'reading_writing')} className="px-4 py-2 rounded-lg border border-[var(--border)] bg-white/5 text-white text-sm">
                  RW Drill
                </button>
                <button type="button" onClick={() => startSession('drill', 'math')} className="px-4 py-2 rounded-lg border border-[var(--border)] bg-white/5 text-white text-sm">
                  Math Drill
                </button>
              </div>
            </div>
          )}

          {running && currentQ && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-400 border-b border-[var(--border)] pb-3">
                <span>
                  Q {qIdx + 1} / {quizQuestions.length} · {currentQ.section.replace('_', ' ')} · {currentQ.skill}
                </span>
                <span className={`inline-flex items-center gap-1 ${secondsLeft < 60 ? 'text-rose-400' : 'text-slate-200'}`}>
                  <Timer className="w-3.5 h-3.5" /> {fmtTime(secondsLeft)}
                </span>
              </div>

              {currentQ.passage && (
                <div className="rounded-lg border border-[var(--border)] bg-slate-950/70 p-4 text-sm text-slate-200 leading-relaxed">
                  {currentQ.passage}
                </div>
              )}

              <div className="text-base font-semibold text-white">{currentQ.prompt}</div>

              <div className="space-y-2">
                {currentQ.choices.map((ch, idx) => {
                  const selected = answers[currentQ.id] === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, [currentQ.id]: idx }))}
                      className={`w-full text-left rounded-lg border px-4 py-3 text-sm transition ${
                        selected
                          ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-white'
                          : 'border-[var(--border)] bg-slate-950/50 text-slate-200 hover:bg-white/5'
                      }`}
                    >
                      <span className="font-mono text-xs mr-2.5 text-slate-400">{String.fromCharCode(65 + idx)}.</span>
                      {ch}
                    </button>
                  );
                })}
              </div>

              <div className="flex justify-between pt-2">
                <button
                  type="button"
                  disabled={qIdx === 0}
                  onClick={() => setQIdx((i) => Math.max(0, i - 1))}
                  className="px-3.5 py-2 rounded-lg border border-[var(--border)] text-sm text-slate-300 disabled:opacity-40"
                >
                  {tr(lang, 'Previous', 'Oldingi')}
                </button>
                {qIdx < quizQuestions.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => setQIdx((i) => i + 1)}
                    className="px-4 py-2 rounded-lg bg-[var(--accent)] text-white text-sm font-medium"
                  >
                    {tr(lang, 'Next Question', 'Keyingi savol')}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={finishQuiz}
                    className="px-5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold"
                  >
                    {tr(lang, 'Submit & Analyze', 'Topshirish va Tahlil')}
                  </button>
                )}
              </div>
            </div>
          )}

          {lastResult && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-emerald-400">
                <CheckCircle2 className="w-5 h-5" />
                <span className="font-semibold">{tr(lang, 'Practice Completed!', 'Mashq yakunlandi!')}</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="rounded-lg border border-[var(--border)] bg-slate-950/60 p-3">
                  <div className="text-[11px] text-slate-400">{tr(lang, 'Total Estimate', 'Taxminiy jami')}</div>
                  <div className="text-2xl font-bold text-white">{lastResult.totalEstimate}</div>
                </div>
                <div className="rounded-lg border border-[var(--border)] bg-slate-950/60 p-3">
                  <div className="text-[11px] text-slate-400">RW</div>
                  <div className="text-2xl font-bold text-indigo-300">{lastResult.rwScoreEstimate}</div>
                </div>
                <div className="rounded-lg border border-[var(--border)] bg-slate-950/60 p-3">
                  <div className="text-[11px] text-slate-400">Math</div>
                  <div className="text-2xl font-bold text-emerald-300">{lastResult.mathScoreEstimate}</div>
                </div>
                <div className="rounded-lg border border-[var(--border)] bg-slate-950/60 p-3">
                  <div className="text-[11px] text-slate-400">{tr(lang, 'Accuracy', 'Aniqlik')}</div>
                  <div className="text-2xl font-bold text-amber-300">{lastResult.accuracy}%</div>
                </div>
              </div>
              {diagAdvice && (
                <div className="rounded-lg border border-[var(--border)] bg-slate-950/60 p-4 text-sm text-slate-200 leading-relaxed">
                  {diagAdvice}
                </div>
              )}
              <div className="flex gap-2">
                <button type="button" onClick={() => setTab('mistakes')} className="px-4 py-2 rounded-lg bg-[var(--accent)] text-white text-xs font-medium">
                  {tr(lang, 'Review Mistakes with AI', 'Xatolarni AI bilan tahlil qilish')}
                </button>
                <button type="button" onClick={() => setLastResult(null)} className="px-4 py-2 rounded-lg border border-[var(--border)] text-xs text-slate-300">
                  {tr(lang, 'New Drill', 'Yangi mashq')}
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {tab === 'mistakes' && (
        <div className="space-y-3">
          {state.satMistakes.length === 0 ? (
            <div className="os-card p-8 text-center text-sm text-slate-400">
              {tr(lang, 'No logged mistakes yet. Any missed drill question lands here automatically.', 'Hali xatolar yo‘q. Mashqda xato qilgan savollaringiz shu yerga tushadi.')}
            </div>
          ) : (
            state.satMistakes.map((m) => (
              <div key={m.id} className="os-card p-5 space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="text-xs font-mono text-amber-400 flex items-center gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5" /> {m.section.replace('_', ' ')} · {m.skill}
                    </div>
                    <p className="text-sm text-slate-100 mt-1.5 whitespace-pre-line">{m.prompt}</p>
                  </div>
                  <button
                    type="button"
                    disabled={analyzingId === m.id}
                    onClick={() => handleAnalyzeMistake(m)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--accent)] text-white text-xs font-medium shrink-0 disabled:opacity-50"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    {analyzingId === m.id ? tr(lang, 'Analyzing…', 'Tahlil…') : tr(lang, '5-Point AI Explain', '5 bosqichli AI tahlil')}
                  </button>
                </div>

                <div className="text-xs font-mono space-x-3">
                  <span className="text-rose-400">{tr(lang, 'Your answer:', 'Sizning javob:')} {m.userChoice}</span>
                  <span className="text-emerald-400">{tr(lang, 'Correct:', 'To‘g‘ri:')} {m.correctChoice}</span>
                </div>

                {m.analysis && (
                  <div className="rounded-lg border border-[var(--border)] bg-slate-950/70 p-4 text-xs text-slate-200 space-y-1.5 leading-relaxed">
                    <div><strong className="text-rose-300">1. Why wrong:</strong> {m.analysis.whyWrong}</div>
                    <div><strong className="text-emerald-300">2. Why right:</strong> {m.analysis.whyRight}</div>
                    <div><strong className="text-indigo-300">3. Concept:</strong> {m.analysis.concept}</div>
                    <div><strong className="text-amber-300">4. How to recognize:</strong> {m.analysis.howToRecognize}</div>
                    <div><strong className="text-sky-300">5. How to avoid:</strong> {m.analysis.howToAvoid}</div>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      )}

      {tab === 'formulas' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {SAT_FORMULAS.map((f, i) => (
            <div key={i} className="os-card p-4 space-y-1">
              <div className="text-[11px] font-mono text-[var(--accent)]">{f.topic}</div>
              <div className="text-sm font-semibold text-white">{f.name}</div>
              <div className="text-base font-mono text-emerald-300 pt-1">{f.formula}</div>
            </div>
          ))}
        </div>
      )}

      {tab === 'grammar' && (
        <div className="space-y-3">
          {GRAMMAR_LESSONS.map((g, i) => (
            <div key={i} className="os-card p-5 space-y-2">
              <h3 className="text-base font-semibold text-white">{g.title}</h3>
              <p className="text-sm text-slate-200 leading-relaxed">{lang === 'uz' ? g.ruleUz : g.ruleEn}</p>
              <div className="rounded-lg border border-[var(--border)] bg-slate-950/60 px-3 py-2 text-xs font-mono text-emerald-300">
                {g.example}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
