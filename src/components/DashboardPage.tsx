import React from 'react';
import { ArrowRight, CheckCircle2, Circle, Compass, Flame, Target, BookOpen } from 'lucide-react';
import { BiographyPerson, GoalItem, HabitItem, Language, NavSection, UserProfile } from '../types';
import { t } from '../lib/i18n';
import { DAILY_QUOTES, DEFAULT_SCHEDULE } from '../data/academies';
import { BIOGRAPHIES } from '../data/biographies';
import { MentorOrb } from './MentorOrb';

interface DashboardPageProps {
  lang: Language;
  profile: UserProfile;
  goals: GoalItem[];
  habits: HabitItem[];
  isSignedIn: boolean;
  challengeDone: boolean;
  onCompleteChallenge: () => void;
  onNavigate: (section: NavSection) => void;
  onOpenBiography: (person: BiographyPerson) => void;
  onSignIn: () => void;
  onQuickMentorPrompt: (prompt: string) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  lang,
  profile,
  goals,
  habits,
  isSignedIn,
  challengeDone,
  onCompleteChallenge,
  onNavigate,
  onOpenBiography,
  onSignIn,
  onQuickMentorPrompt,
}) => {
  const copy = t(lang);
  const quoteIndex = new Date().getDate() % DAILY_QUOTES.length;
  const quote = DAILY_QUOTES[quoteIndex];

  const activeGoals = goals.filter((g) => !g.completed);
  const completedGoalsCount = goals.filter((g) => g.completed).length;
  const totalTracked = Math.max(goals.length + habits.length, 1);
  const progressPct = Math.min(
    100,
    Math.round(((completedGoalsCount + habits.filter((h) => h.streak > 0).length) / totalTracked) * 100)
  );

  const featuredMinds = BIOGRAPHIES.filter((b) => Boolean(b.portraitUrl)).slice(0, 4);

  const dailyChallengeText =
    lang === 'uz'
      ? 'Bugun eng muhim maqsadingiz bo‘yicha 25 daqiqa telefonsiz chuqur ish bajaring va kechqurun 5 savolli sarhisob yozing.'
      : 'Complete one uninterrupted 25-minute deep work sprint on your highest-leverage goal, then log your 5-question reflection tonight.';

  const aiRecommendationText =
    activeGoals.length > 0
      ? lang === 'uz'
        ? `Sizda hozir "${activeGoals[0].title}" faol maqsadi turibdi. Bugun buni kichik 20 daqiqalik birinchi qadamga bo‘lib boshlang.`
        : `You have "${activeGoals[0].title}" active right now. Break it into a single 20-minute execution sprint before opening distractions.`
      : lang === 'uz'
        ? 'Bugungi kunni aniqlashtirish uchun bitta asosiy kunlik maqsad belgilang va AI Mentor bilan 5 daqiqa rejalashtiring.'
        : 'Anchor your day with one concrete daily objective and run a 5-minute strategy check-in with your AI Mentor.';

  return (
    <div className="space-y-8 pb-10">
      {/* Hero Banner with Architectural Backdrop & Interactive Orb */}
      <section className="relative rounded-2xl overflow-hidden border border-white/10 min-h-[270px] flex items-stretch">
        <img
          src="/src/assets/images/hero_legacy_chamber_1798543345802.jpg"
          alt="LEGACY AI sanctuary library"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#070A12]/95 via-[#0A0F1E]/82 to-[#070A12]/72"
        />

        <div className="relative z-10 w-full p-6 md:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-4">
            <p className="text-xs tracking-wide text-[#D4AF37]">
              {copy.tagline}
            </p>
            <h1 className="font-display text-3xl md:text-4xl font-semibold text-white tracking-tight text-balance">
              {copy.dashboard.welcome}, {profile.displayName}
            </h1>
            <p className="text-sm md:text-base text-slate-300 leading-relaxed max-w-xl">
              {copy.dashboard.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => onNavigate('mentor')}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#D4AF37] text-[#070A12] text-sm font-semibold rounded-lg hover:bg-[#E5C158] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {copy.dashboard.openMentor}
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => onNavigate('biographies')}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/10 text-white text-sm font-medium rounded-lg border border-white/15 hover:bg-white/15 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {copy.dashboard.continueLearning}
              </button>
            </div>

            {!isSignedIn && (
              <div className="pt-2 flex flex-wrap items-center gap-3 text-xs text-slate-300">
                <span>{copy.syncNotice}</span>
                <button
                  onClick={onSignIn}
                  className="text-[#D4AF37] underline underline-offset-4 hover:text-[#E5C158] font-medium cursor-pointer whitespace-nowrap"
                >
                  {copy.signInGoogle}
                </button>
              </div>
            )}
          </div>

          <div className="shrink-0 self-center lg:self-auto flex flex-col items-center gap-3">
            <MentorOrb
              state="idle"
              size="lg"
              onClick={() => onNavigate('mentor')}
              ariaLabel={copy.dashboard.openMentor}
            />
            <span className="text-xs text-slate-400 tracking-wide">
              {lang === 'uz' ? 'Jonli ovozli mentorni ochish' : 'Click orb to launch Live Mentor'}
            </span>
          </div>
        </div>
      </section>

      {/* 4-Column KPI Strip (Tabular Numerals, Single Elevation) */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-panel rounded-xl p-5 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>{copy.dashboard.streak}</span>
            <Flame className="w-4 h-4 text-[#D4AF37]" />
          </div>
          <p className="font-mono tabular-nums text-3xl font-semibold text-white">
            {profile.streakDays}
          </p>
        </div>

        <div className="glass-panel rounded-xl p-5 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>{copy.dashboard.activities}</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="font-mono tabular-nums text-3xl font-semibold text-white">
            {profile.completedActivities}
          </p>
        </div>

        <div className="glass-panel rounded-xl p-5 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>{copy.dashboard.personalGoals}</span>
            <Target className="w-4 h-4 text-blue-400" />
          </div>
          <p className="font-mono tabular-nums text-3xl font-semibold text-white">
            {activeGoals.length}
          </p>
        </div>

        <div className="glass-panel rounded-xl p-5 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>{copy.dashboard.learningProgress}</span>
            <BookOpen className="w-4 h-4 text-violet-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <p className="font-mono tabular-nums text-3xl font-semibold text-white">
              {progressPct}%
            </p>
          </div>
          <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#D4AF37] rounded-full transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </section>

      {/* Main Content Split: Quote + Challenge + Recommendation | Schedule + Goals */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 flex flex-col gap-6">
          {/* Verified Quote */}
          <div className="glass-panel rounded-xl p-6 space-y-4">
            <p className="text-xs text-[#D4AF37] tracking-wide">
              {copy.dashboard.dailyQuote}
            </p>
            <blockquote className="font-display text-xl md:text-2xl text-slate-100 leading-relaxed">
              “{quote.text[lang]}”
            </blockquote>
            <p className="text-xs text-slate-400">
              {quote.author} <span aria-hidden="true">·</span> {quote.source}
            </p>
          </div>

          {/* Daily Challenge */}
          <div className="glass-panel rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs text-slate-400">{copy.dashboard.dailyChallenge}</p>
              <p className="text-sm text-slate-200 leading-relaxed max-w-xl">
                {dailyChallengeText}
              </p>
            </div>
            <button
              onClick={onCompleteChallenge}
              disabled={challengeDone}
              className={`shrink-0 inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                challengeDone
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 cursor-default'
                  : 'bg-[#D4AF37] text-[#070A12] hover:bg-[#E5C158]'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              {challengeDone ? copy.dashboard.completed : copy.dashboard.markDone}
            </button>
          </div>

          {/* AI Mentor Recommendation */}
          <div className="glass-panel rounded-xl p-6 space-y-4 border border-[#D4AF37]/20">
            <div className="flex items-center gap-2 text-xs text-[#D4AF37]">
              <Compass className="w-4 h-4" />
              <span>{copy.dashboard.aiRecommendation}</span>
            </div>
            <p className="text-sm text-slate-200 leading-relaxed">{aiRecommendationText}</p>
            <button
              onClick={() =>
                onQuickMentorPrompt(
                  lang === 'uz'
                    ? 'Bugungi eng muhim vazifamni 3 ta aniq qadamga bo‘lib ber.'
                    : 'Break my single most important goal today into 3 concrete execution steps.'
                )
              }
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#D4AF37] hover:text-[#E5C158] transition-colors cursor-pointer"
            >
              {copy.dashboard.askMentorNow}
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Right Column: Schedule & Active Goals */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="glass-panel rounded-xl p-6 space-y-4 flex-1">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg text-white">{copy.dashboard.todaySchedule}</h2>
              <button
                onClick={() => onNavigate('growth')}
                className="text-xs text-[#D4AF37] hover:underline cursor-pointer whitespace-nowrap"
              >
                {copy.nav.growth}
              </button>
            </div>
            <div className="divide-y divide-white/8">
              {DEFAULT_SCHEDULE.map((item) => (
                <div key={item.time} className="py-3 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="font-mono tabular-nums text-xs text-[#D4AF37] shrink-0">
                      {item.time}
                    </span>
                    <span className="text-sm text-slate-200 truncate">{item.title[lang]}</span>
                  </div>
                  <span className="text-xs text-slate-400 shrink-0 tabular-nums">
                    {item.block[lang]}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg text-white">{copy.dashboard.personalGoals}</h2>
              <button
                onClick={() => onNavigate('goals')}
                className="text-xs text-[#D4AF37] hover:underline cursor-pointer whitespace-nowrap"
              >
                {copy.nav.goals}
              </button>
            </div>
            {activeGoals.length === 0 ? (
              <p className="text-xs text-slate-400 leading-relaxed">{copy.dashboard.noGoalsYet}</p>
            ) : (
              <ul className="space-y-2.5">
                {activeGoals.slice(0, 4).map((goal) => (
                  <li key={goal.id} className="flex items-start gap-2.5 text-sm text-slate-200">
                    <Circle className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                    <span className="leading-snug">{goal.title}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      {/* Featured Historical Minds */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl text-white">{copy.dashboard.featuredMinds}</h2>
          <button
            onClick={() => onNavigate('biographies')}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D4AF37] hover:text-[#E5C158] cursor-pointer whitespace-nowrap"
          >
            {copy.dashboard.exploreAll}
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {featuredMinds.map((person) => (
            <button
              key={person.id}
              onClick={() => onOpenBiography(person)}
              className="group text-left rounded-xl overflow-hidden glass-panel hover:border-[#D4AF37]/40 transition-colors cursor-pointer flex flex-col"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#0D1220]">
                {person.portraitUrl && (
                  <img
                    src={person.portraitUrl}
                    alt={person.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                  />
                )}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#070A12] via-[#070A12]/25 to-transparent"
                />
                <div className="absolute bottom-0 inset-x-0 p-4 space-y-1">
                  <p className="text-xs text-[#D4AF37]">
                    {lang === 'uz' ? person.categoryUz : person.category}
                  </p>
                  <h3 className="font-display text-base text-white font-semibold leading-tight">
                    {person.name}
                  </h3>
                  <p className="text-xs text-slate-300 tabular-nums">{person.dates}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
