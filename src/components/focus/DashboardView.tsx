import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Coins,
  ExternalLink,
  Flame,
  Heart,
  Moon,
  Pause,
  Play,
  Sparkles,
  Sun,
  Trophy,
} from 'lucide-react';
import { CompanionMascot3D } from '../CompanionMascot3D';
import {
  FocusState,
  MoodTag,
  NavSection,
  TaskItem,
} from '../../types/focus';
import {
  computeMascotEmotion,
  xpIntoLevel,
} from '../../lib/focusStore';
import {
  daysUntil,
  formatClockInTashkent,
  formatDateLong,
  getGreetingInTashkent,
  todayInTashkent,
  tr,
} from '../../lib/focusI18n';
import { sanitizeExternalUrl } from '../../lib/resources';
import { askFocusMentor } from '../../lib/focusApi';

interface DashboardViewProps {
  state: FocusState;
  recentCelebration: boolean;
  onNavigate: (section: NavSection) => void;
  onToggleTaskDone: (taskId: string) => void;
  onToggleTaskPause: (taskId: string) => void;
  onToggleRestDay: (dateKey: string) => void;
  onLogMood: (mood: MoodTag, note: string) => void;
  onStartFocusTask: (taskId: string) => void;
}

const QUICK_MOODS: Array<{ tag: MoodTag; en: string; uz: string }> = [
  { tag: 'focused', en: 'Focused', uz: 'Diqqatli' },
  { tag: 'motivated', en: 'Motivated', uz: 'G‘ayratli' },
  { tag: 'happy', en: 'Happy', uz: 'Xursand' },
  { tag: 'tired', en: 'Tired', uz: 'Charchagan' },
  { tag: 'stressed', en: 'Stressed', uz: 'Bosimda' },
];

export const DashboardView: React.FC<DashboardViewProps> = ({
  state,
  recentCelebration,
  onNavigate,
  onToggleTaskDone,
  onToggleTaskPause,
  onToggleRestDay,
  onLogMood,
  onStartFocusTask,
}) => {
  const lang = state.profile.language;
  const today = todayInTashkent();
  const [clock, setClock] = useState(formatClockInTashkent());
  const [aiNote, setAiNote] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [moodFeedback, setMoodFeedback] = useState('');
  const [celebratingId, setCelebratingId] = useState<string | null>(null);

  useEffect(() => {
    const id = window.setInterval(() => setClock(formatClockInTashkent()), 15_000);
    return () => clearInterval(id);
  }, []);

  const todayMissions = useMemo(
    () =>
      state.tasks
        .filter((t) => t.deadline === today)
        .sort((a, b) => (a.startTime || '23:59').localeCompare(b.startTime || '23:59')),
    [state.tasks, today]
  );

  const overdueMissions = useMemo(
    () => state.tasks.filter((t) => t.status !== 'done' && t.deadline < today),
    [state.tasks, today]
  );

  const doneToday = todayMissions.filter((t) => t.status === 'done').length;
  const pctToday = todayMissions.length > 0 ? Math.round((doneToday / todayMissions.length) * 100) : 0;
  const isRestDay = state.profile.plannedRestDays.includes(today);

  const satMissions = todayMissions.filter((t) => t.category === 'SAT');
  const engMissions = todayMissions.filter((t) => t.category === 'English');

  const nextMission: TaskItem | undefined = useMemo(() => {
    const rank = { critical: 0, high: 1, medium: 2, low: 3 };
    return [...todayMissions]
      .filter((t) => t.status !== 'done')
      .sort((a, b) => rank[a.priority] - rank[b.priority])[0];
  }, [todayMissions]);

  const upcomingDeadlines = useMemo(
    () =>
      state.tasks
        .filter((t) => t.status !== 'done' && t.deadline > today)
        .sort((a, b) => a.deadline.localeCompare(b.deadline))
        .slice(0, 4),
    [state.tasks, today]
  );

  const mascotInfo = useMemo(
    () => computeMascotEmotion(state, recentCelebration),
    [state, recentCelebration]
  );

  const levelInfo = xpIntoLevel(state.profile.xp);
  const daysToMilestone = daysUntil(state.profile.englishMilestoneDate);
  const roomClass = `companion-stage-${state.mascot.equippedRoom}`;

  const handleCompleteMission = (id: string) => {
    setCelebratingId(id);
    onToggleTaskDone(id);
    window.setTimeout(() => setCelebratingId(null), 500);
  };

  const handleMoodClick = (tag: MoodTag) => {
    onLogMood(tag, '');
    setMoodFeedback(
      tag === 'tired' || tag === 'stressed'
        ? tr(lang, 'Logged. Pace gently — even one short block is a win.', 'Qayd etildi. Yengil davom eting — kichik qadam ham g‘alaba.')
        : tr(lang, 'Logged! Let’s use this momentum on your next mission.', 'Qayd etildi! Bu energiyani keyingi missiyaga yo‘naltiramiz.')
    );
    window.setTimeout(() => setMoodFeedback(''), 4000);
  };

  const refreshAiBrief = async () => {
    setAiLoading(true);
    try {
      const context = `Time: ${clock} Tashkent. Today progress: ${doneToday}/${todayMissions.length}. Overdue: ${overdueMissions.length}. Next mission: ${nextMission?.title || 'All done'}. Companion mood score: ${state.mascot.moodScore}/100. SAT target: ${state.profile.satTarget}. Days to March 6 2027: ${daysToMilestone}.`;
      const res = await askFocusMentor({
        message:
          lang === 'uz'
            ? 'Bugun hozir nima qilishim kerak? Oddiy, tushunarli va ruhlantiruvchi 2-3 jumla yozing.'
            : 'Give me one clear, motivating recommendation for what to focus on right now (max 2-3 plain sentences).',
        language: lang,
        context,
        history: [],
      });
      setAiNote(res.reply);
    } catch {
      setAiNote(
        nextMission
          ? tr(
              lang,
              `Start "${nextMission.title}" (${nextMission.estimatedMinutes} min). Finishing your top priority first builds momentum for the entire day.`,
              `Birinchi "${nextMission.title}" (${nextMission.estimatedMinutes} daqiqa) missiyasini boshlang.`
            )
          : tr(
              lang,
              'All of today’s missions are complete! Enjoy a proud rest or review vocabulary in the 2D arcade game.',
              'Bugungi barcha missiyalar bajarildi! Dam oling yoki 2D o‘yinda so‘z takrorlang.'
            )
      );
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="space-y-6 page-enter">
      {/* HERO SPLIT: Clear Mission Command + Prominent Living 3D Companion */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
        {/* Left Command Hero */}
        <section className="xl:col-span-7 os-card p-6 sm:p-7 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400 font-mono">
              <span>{formatDateLong(lang)} · {clock}</span>
              <button
                type="button"
                onClick={() => onToggleRestDay(today)}
                className="inline-flex items-center gap-1.5 text-slate-300 hover:text-cyan-300 transition whitespace-nowrap"
              >
                {isRestDay ? <Sun className="w-3.5 h-3.5 text-amber-300" /> : <Moon className="w-3.5 h-3.5 text-indigo-300" />}
                {isRestDay
                  ? tr(lang, 'Rest Day Active (Undo)', 'Dam olish kuni (bekor qilish)')
                  : tr(lang, 'Take Planned Rest Day', 'Dam olish kunini belgilash')}
              </button>
            </div>

            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight leading-tight">
                {getGreetingInTashkent(lang)}, {state.profile.name}.
              </h1>
              <p className="text-sm sm:text-base text-slate-300 mt-2 max-w-xl leading-relaxed">
                {nextMission
                  ? tr(
                      lang,
                      `Next up: ${nextMission.title} (${nextMission.estimatedMinutes} min). Complete today's missions to keep Lumi happy and grow your streak.`,
                      `Keyingi vazifa: ${nextMission.title} (${nextMission.estimatedMinutes} daq). Bugungi missiyalarni bajarib, seriyani va Lumi kayfiyatini oshiring.`
                    )
                  : tr(
                      lang,
                      "Every mission for today is complete! Take a calm rest or visit the Shop to reward Lumi.",
                      'Bugungi barcha missiyalar bajarildi! Dam oling yoki Do‘konda Lumi uchun sovg‘a oling.'
                    )}
              </p>
            </div>

            {/* Today's Clear Progress Bar */}
            <div className="space-y-2 pt-1">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs font-medium text-slate-300">
                  {tr(lang, "Today's Mission Progress", 'Bugungi missiyalar jarayoni')}
                </span>
                <span className="text-sm font-mono text-white">
                  {doneToday}/{todayMissions.length} · <strong className="text-cyan-300">{pctToday}%</strong>
                </span>
              </div>
              <div className="h-3 rounded-full bg-slate-950/90 border border-[var(--border)] overflow-hidden p-0.5">
                <div
                  className="h-full rounded-full mission-progress-bar transition-all duration-500"
                  style={{ width: `${pctToday}%` }}
                />
              </div>
            </div>
          </div>

          {/* Primary Actions */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => (nextMission ? onStartFocusTask(nextMission.id) : onNavigate('tasks'))}
              className="btn-cosmic inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap"
            >
              <Play className="w-4 h-4 fill-current" />
              {nextMission
                ? tr(lang, 'Start Next Mission', 'Keyingi missiyani boshlash')
                : tr(lang, 'Open All Missions', 'Barcha missiyalar')}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('sat')}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[var(--border)] bg-white/5 hover:bg-white/10 text-sm text-slate-100 transition whitespace-nowrap"
            >
              {tr(lang, 'SAT Center', 'SAT Markazi')}
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('rewards')}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[var(--border)] bg-white/5 hover:bg-white/10 text-sm text-slate-100 transition whitespace-nowrap"
            >
              {tr(lang, 'Mascot Shop', 'Do‘kon')}
            </button>
          </div>
        </section>

        {/* Right Hero: Prominent Living 3D Companion */}
        <section className={`xl:col-span-5 os-card-solid ${roomClass} p-5 flex flex-col justify-between`}>
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="text-xs text-slate-400">
                {tr(lang, 'Lumi · Bond Level', 'Lumi · Rishta darajasi')} {state.mascot.relationshipLevel}
              </div>
              <div className="text-lg font-bold text-white mt-0.5">
                {lang === 'uz' ? mascotInfo.labelUz : mascotInfo.labelEn}
              </div>
            </div>
            <div className="text-right">
              <div className="text-xs text-slate-400">{tr(lang, 'Mood Score', 'Kayfiyat')}</div>
              <div className="text-lg font-mono font-bold text-cyan-300">{state.mascot.moodScore}/100</div>
            </div>
          </div>

          {/* 3D Character Spotlight */}
          <div className="my-1">
            <CompanionMascot3D
              emotion={mascotInfo.emotion}
              outfit={state.mascot.equippedOutfit}
              room={state.mascot.equippedRoom}
              height={250}
            />
          </div>

          {/* Speech Bubble */}
          <div className="rounded-xl border border-white/10 bg-[#070b18]/92 px-4 py-3 text-sm text-slate-100 leading-relaxed">
            “{lang === 'uz' ? mascotInfo.messageUz : mascotInfo.messageEn}”
          </div>

          {/* Mood Quick Check-in */}
          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            {QUICK_MOODS.map((m) => (
              <button
                key={m.tag}
                type="button"
                onClick={() => handleMoodClick(m.tag)}
                className="px-2.5 py-1 rounded-lg text-xs border border-[var(--border)] bg-white/5 hover:border-[var(--accent)] hover:bg-[var(--accent-soft)] text-slate-200 transition whitespace-nowrap"
              >
                {lang === 'uz' ? m.uz : m.en}
              </button>
            ))}
          </div>
          {moodFeedback && <p className="text-xs text-emerald-300 mt-1.5">{moodFeedback}</p>}
        </section>
      </div>

      {/* 4-COLUMN KPI ROW (Clean tabular numerals, zero clutter) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="os-card p-4 sm:p-5 space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>{tr(lang, 'Daily Streak', 'Kunlik seriya')}</span>
            <Flame className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-3xl font-bold font-mono text-white">{state.profile.streakDays}d</div>
          <div className="text-xs text-slate-400">{tr(lang, 'Consistent days', 'Ketma-ket faol')}</div>
        </div>

        <div className="os-card p-4 sm:p-5 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>{tr(lang, `Level ${state.profile.level}`, `${state.profile.level}-daraja`)}</span>
            <Trophy className="w-4 h-4 text-[var(--accent)]" />
          </div>
          <div className="text-3xl font-bold font-mono text-white">{state.profile.xp} XP</div>
          <div className="h-1.5 rounded-full bg-slate-950 overflow-hidden">
            <div className="h-full mission-progress-bar transition-all" style={{ width: `${levelInfo.pct}%` }} />
          </div>
        </div>

        <div className="os-card p-4 sm:p-5 space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>{tr(lang, 'Focus Coins', 'Tangalar')}</span>
            <Coins className="w-4 h-4 text-cyan-300" />
          </div>
          <div className="text-3xl font-bold font-mono text-cyan-300">{state.profile.coins}</div>
          <button type="button" onClick={() => onNavigate('rewards')} className="text-xs text-[var(--accent)] hover:underline">
            {tr(lang, 'Customize Lumi', 'Lumi kiyimlari')}
          </button>
        </div>

        <div className="os-card p-4 sm:p-5 space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>{tr(lang, 'Companion Bond', 'Hamroh rishtasi')}</span>
            <Heart className="w-4 h-4 text-pink-400" />
          </div>
          <div className="text-3xl font-bold font-mono text-white">Lv {state.mascot.relationshipLevel}</div>
          <div className="text-xs text-slate-400">{daysToMilestone} {tr(lang, 'days to Mar 6, 2027', 'kun (6-mart, 2027)')}</div>
        </div>
      </div>

      {/* MAIN CONTENT: Interactive Daily Missions Deck + Right Sidebar */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        {/* Daily Mission Cards */}
        <section className="xl:col-span-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-xl font-bold text-white">{tr(lang, "Today's Missions", 'Bugungi missiyalar')}</h2>
              <p className="text-xs text-slate-400 mt-0.5">
                {tr(
                  lang,
                  'Auto-generated daily from your recurring schedule — zero duplicates, history preserved.',
                  'Takroriy jadvaldan har kuni avtomatik yaratiladi — takrorlanishsiz, tarix saqlanadi.'
                )}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('tasks')}
              className="text-xs text-[var(--accent)] hover:underline inline-flex items-center gap-1"
            >
              {tr(lang, 'Manage & Add Missions', 'Boshqarish va qo‘shish')}
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {overdueMissions.length > 0 && (
            <div className="os-card p-3.5 border-amber-400/35 flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs text-amber-200">
                {tr(
                  lang,
                  `${overdueMissions.length} unfinished mission(s) from previous days are waiting in Weekly Plan.`,
                  `Oldingi kunlardan ${overdueMissions.length} ta tugallanmagan missiya Haftalik rejada saqlangan.`
                )}
              </div>
              <button
                type="button"
                onClick={() => onNavigate('weekly')}
                className="text-xs font-medium text-amber-300 hover:underline whitespace-nowrap"
              >
                {tr(lang, 'Review & Reschedule', 'Ko‘rib chiqish')}
              </button>
            </div>
          )}

          {todayMissions.length === 0 ? (
            <div className="os-card p-8 text-center space-y-3">
              <p className="text-sm text-slate-300">
                {tr(lang, 'No missions scheduled for today yet.', 'Bugun uchun missiyalar hali qo‘shilmagan.')}
              </p>
              <button
                type="button"
                onClick={() => onNavigate('tasks')}
                className="btn-cosmic px-4 py-2 rounded-lg text-xs font-semibold"
              >
                {tr(lang, 'Create First Mission', 'Birinchi missiyani yaratish')}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {todayMissions.map((m) => {
                const done = m.status === 'done';
                const firstUrl = m.resources.map((r) => sanitizeExternalUrl(r.url)).find(Boolean);
                const diffLabel = m.difficulty || (m.priority === 'critical' ? 'hard' : m.priority === 'high' ? 'medium' : 'easy');
                return (
                  <div
                    key={m.id}
                    className={`os-card os-card-hover p-4 flex flex-col justify-between gap-3 ${
                      celebratingId === m.id ? 'mission-celebrate' : ''
                    } ${done ? 'opacity-65' : ''}`}
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-slate-400">
                        <span>{m.category} · {m.startTime || 'Flex'} · {m.estimatedMinutes}m</span>
                        <span className={done ? 'text-emerald-400' : 'text-cyan-300'}>+{m.xpReward} XP</span>
                      </div>
                      <h3 className={`text-base font-semibold leading-snug ${done ? 'line-through text-slate-400' : 'text-white'}`}>
                        {m.title}
                      </h3>
                      <div className="text-xs text-slate-400 capitalize">
                        {diffLabel}
                        {m.isRecurringInstance ? ` · ${tr(lang, 'Daily recurring', 'Har kungi')}` : ''}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--border)]">
                      <div className="flex items-center gap-1.5">
                        {!done && (
                          <>
                            <button
                              type="button"
                              onClick={() => onStartFocusTask(m.id)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[var(--accent-soft)] hover:bg-[var(--accent)] text-slate-100 text-xs font-medium transition whitespace-nowrap"
                            >
                              <Play className="w-3 h-3" /> {tr(lang, 'Start', 'Boshlash')}
                            </button>
                            <button
                              type="button"
                              onClick={() => onToggleTaskPause(m.id)}
                              className="p-1.5 rounded-lg border border-[var(--border)] text-slate-300 hover:text-white"
                              title={m.timerPaused ? tr(lang, 'Resume', 'Davom ettirish') : tr(lang, 'Pause', 'Pauza')}
                            >
                              <Pause className="w-3.5 h-3.5" />
                            </button>
                          </>
                        )}
                        {firstUrl && (
                          <a
                            href={firstUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[var(--border)] hover:border-cyan-400/50 text-slate-200 text-xs transition whitespace-nowrap"
                          >
                            <ExternalLink className="w-3 h-3" /> {tr(lang, 'Resource', 'Manba')}
                          </a>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => handleCompleteMission(m.id)}
                        className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition whitespace-nowrap ${
                          done
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/40'
                            : 'bg-emerald-600/90 hover:bg-emerald-500 text-white'
                        }`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {done ? tr(lang, 'Completed', 'Bajarildi') : tr(lang, 'Complete', 'Yakunlash')}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Right Column: AI Brief, SAT & English Today, Deadlines */}
        <aside className="xl:col-span-4 space-y-4">
          {/* AI Daily Recommendation */}
          <div className="os-card p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-semibold text-white">
                <Sparkles className="w-4 h-4 text-cyan-300" />
                {tr(lang, 'AI Coach Advice', 'AI Murabbiy tavsiyasi')}
              </div>
              <button
                type="button"
                onClick={refreshAiBrief}
                disabled={aiLoading}
                className="text-xs text-[var(--accent)] hover:underline disabled:opacity-50"
              >
                {aiLoading ? '…' : tr(lang, 'Ask AI', 'AI dan so‘rash')}
              </button>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {aiNote ||
                tr(
                  lang,
                  'Tap "Ask AI" for a live recommendation tailored to your exact tasks, mood score, and deadlines.',
                  'Vazifalaringiz, kayfiyat ballingiz va muddatlaringizga mos AI maslahat olish uchun tugmani bosing.'
                )}
            </p>
          </div>

          {/* Today's SAT & English Goals */}
          <div className="os-card p-5 space-y-3">
            <h3 className="text-sm font-semibold text-white">
              {tr(lang, "Today's SAT & English Focus", 'Bugungi SAT va Ingliz tili')}
            </h3>
            <div className="space-y-2.5 text-xs">
              <button
                type="button"
                onClick={() => onNavigate('sat')}
                className="w-full text-left flex items-center justify-between py-2 border-b border-[var(--border)] hover:text-white transition"
              >
                <div>
                  <div className="text-slate-100 font-medium">Digital SAT 1200+</div>
                  <div className="text-slate-400">
                    {satMissions.filter((t) => t.status === 'done').length}/{satMissions.length} {tr(lang, 'missions today', 'missiya bugun')}
                    {state.satResults[0] ? ` · ~${state.satResults[0].totalEstimate} est.` : ''}
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('english')}
                className="w-full text-left flex items-center justify-between py-2 hover:text-white transition"
              >
                <div>
                  <div className="text-slate-100 font-medium">English · Mar 6, 2027</div>
                  <div className="text-slate-400">
                    {engMissions.filter((t) => t.status === 'done').length}/{engMissions.length} {tr(lang, 'missions today', 'missiya bugun')} · {Object.keys(state.vocabProgress).length} {tr(lang, 'words', 'so‘z')}
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400" />
              </button>
            </div>
          </div>

          {/* Upcoming Deadlines */}
          <div className="os-card p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-white">{tr(lang, 'Upcoming Deadlines', 'Yaqin muddatlar')}</h3>
              <button type="button" onClick={() => onNavigate('calendar')} className="text-xs text-[var(--accent)] hover:underline">
                {tr(lang, 'Calendar', 'Taqvim')}
              </button>
            </div>
            {upcomingDeadlines.length === 0 ? (
              <p className="text-xs text-slate-400">{tr(lang, 'Clear runway ahead.', 'Yaqin kunlarda qo‘shimcha muddat yo‘q.')}</p>
            ) : (
              <div className="space-y-2">
                {upcomingDeadlines.map((t) => (
                  <div key={t.id} className="flex items-center justify-between text-xs gap-2 py-1 border-b border-[var(--border)] last:border-b-0">
                    <span className="text-slate-200 truncate">{t.title}</span>
                    <span className="font-mono text-slate-400 shrink-0">{t.deadline.slice(5)}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
};
