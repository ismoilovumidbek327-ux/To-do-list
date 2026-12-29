import React, { useState } from 'react';
import { CheckCircle2, Send, Trash2, BookmarkPlus } from 'lucide-react';
import { BusinessPlanData, Language, SavedBusinessPlan } from '../types';
import { BUSINESS_FUNDAMENTALS, STARTUP_BUILDER_STEPS } from '../data/academies';
import { t } from '../lib/i18n';
import { generateBusinessPlan, getStartupStepGuidance, sendMentorMessage } from '../lib/api';

type Tab = 'fundamentals' | 'builder' | 'plan' | 'mentor' | 'saved';

interface BusinessPageProps {
  lang: Language;
  savedPlans: SavedBusinessPlan[];
  userContext: string;
  onSavePlan: (params: { idea: string; market: string; budget: string; plan: BusinessPlanData }) => Promise<void>;
  onDeletePlan: (planId: string) => Promise<void>;
  onActivityCompleted: () => void;
}

const ADVISOR_QUESTIONS: Array<{ en: string; uz: string }> = [
  { en: 'How do I start a business with little money?', uz: 'Kam pul bilan biznesni qanday boshlash mumkin?' },
  { en: 'What business can I start in Uzbekistan?', uz: 'O‘zbekistonda qanday biznes boshlash mumkin?' },
  { en: 'How do I find my first 20 paying customers?', uz: 'Birinchi 20 ta to‘lovchi mijozni qanday topsam bo‘ladi?' },
  { en: 'How do I make my first $1,000 ethically?', uz: 'Halol yo‘l bilan birinchi $1,000 ni qanday ishlasam bo‘ladi?' },
  { en: 'How do I build a trustworthy brand from scratch?', uz: 'Noldan ishonchli brendni qanday qursam bo‘ladi?' },
];

export const BusinessPage: React.FC<BusinessPageProps> = ({
  lang,
  savedPlans,
  userContext,
  onSavePlan,
  onDeletePlan,
  onActivityCompleted,
}) => {
  const copy = t(lang).business;
  const [tab, setTab] = useState<Tab>('fundamentals');
  const [openFundamental, setOpenFundamental] = useState<string>(BUSINESS_FUNDAMENTALS[0].id);

  // Builder state
  const [builderStep, setBuilderStep] = useState<number>(1);
  const [builderIdea, setBuilderIdea] = useState('');
  const [builderMarket, setBuilderMarket] = useState('Uzbekistan');
  const [builderNotes, setBuilderNotes] = useState('');
  const [builderOutput, setBuilderOutput] = useState('');
  const [builderLoading, setBuilderLoading] = useState(false);

  // Plan generator state
  const [planIdea, setPlanIdea] = useState('');
  const [planAudience, setPlanAudience] = useState('');
  const [planBudget, setPlanBudget] = useState('$500');
  const [planMarket, setPlanMarket] = useState('Uzbekistan');
  const [generatedPlan, setGeneratedPlan] = useState<BusinessPlanData | null>(null);
  const [planLoading, setPlanLoading] = useState(false);
  const [planSavedMsg, setPlanSavedMsg] = useState('');

  // Advisor state
  const [advisorInput, setAdvisorInput] = useState('');
  const [advisorReplies, setAdvisorReplies] = useState<Array<{ q: string; a: string }>>([]);
  const [advisorLoading, setAdvisorLoading] = useState(false);

  const [errorMsg, setErrorMsg] = useState('');

  const handleBuilderGuide = async () => {
    setErrorMsg('');
    const current = STARTUP_BUILDER_STEPS.find((s) => s.step === builderStep);
    if (!current || (!builderIdea.trim() && !builderNotes.trim())) return;
    setBuilderLoading(true);
    try {
      const { guidance } = await getStartupStepGuidance({
        stepNumber: current.step,
        stepTitle: current.title[lang],
        idea: builderIdea,
        market: builderMarket,
        userInput: builderNotes,
        language: lang,
      });
      setBuilderOutput(guidance);
      onActivityCompleted();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Guidance failed.');
    } finally {
      setBuilderLoading(false);
    }
  };

  const handleGeneratePlan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!planIdea.trim() || planLoading) return;
    setErrorMsg('');
    setPlanSavedMsg('');
    setPlanLoading(true);
    try {
      const { plan } = await generateBusinessPlan({
        idea: planIdea,
        targetAudience: planAudience,
        budget: planBudget,
        market: planMarket,
        language: lang,
      });
      setGeneratedPlan(plan);
      onActivityCompleted();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Could not generate business plan.');
    } finally {
      setPlanLoading(false);
    }
  };

  const handleSaveGenerated = async () => {
    if (!generatedPlan) return;
    try {
      await onSavePlan({
        idea: planIdea,
        market: planMarket,
        budget: planBudget,
        plan: generatedPlan,
      });
      setPlanSavedMsg(copy.savedSuccess);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Could not save plan.');
    }
  };

  const handleAskAdvisor = async (question: string) => {
    const q = question.trim();
    if (!q || advisorLoading) return;
    setErrorMsg('');
    setAdvisorInput('');
    setAdvisorLoading(true);
    try {
      const { reply } = await sendMentorMessage({
        message: q,
        mode: 'business',
        language: lang,
        userContext,
        history: advisorReplies.slice(-4).flatMap((item) => [
          { role: 'user' as const, content: item.q },
          { role: 'assistant' as const, content: item.a },
        ]),
      });
      setAdvisorReplies((prev) => [{ q, a: reply }, ...prev]);
      onActivityCompleted();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Advisor request failed.');
    } finally {
      setAdvisorLoading(false);
    }
  };

  return (
    <div className="space-y-6 pb-10">
      <div>
        <h1 className="font-display text-2xl md:text-3xl text-white">{copy.title}</h1>
        <p className="text-sm text-slate-400 mt-1">{copy.subtitle}</p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {(['fundamentals', 'builder', 'plan', 'mentor', 'saved'] as Tab[]).map((key) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={`px-4 py-2 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
              tab === key
                ? 'bg-[#D4AF37] text-[#070A12] font-semibold'
                : 'bg-white/5 text-slate-300 border border-white/10 hover:bg-white/10'
            }`}
          >
            {copy.tabs[key]}
            {key === 'saved' && savedPlans.length > 0 ? ` (${savedPlans.length})` : ''}
          </button>
        ))}
      </div>

      <p className="text-xs text-slate-400">{copy.disclaimer}</p>

      {errorMsg && (
        <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-xs text-amber-200">
          {errorMsg}
        </div>
      )}

      {/* A. Business Fundamentals */}
      {tab === 'fundamentals' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 space-y-2">
            {BUSINESS_FUNDAMENTALS.map((mod) => (
              <button
                key={mod.id}
                onClick={() => setOpenFundamental(mod.id)}
                className={`w-full text-left px-4 py-3 rounded-xl transition-colors cursor-pointer flex items-center gap-3 ${
                  openFundamental === mod.id
                    ? 'bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-white'
                    : 'glass-panel text-slate-300 hover:text-white'
                }`}
              >
                <span className="font-mono text-xs text-[#D4AF37] tabular-nums">{mod.number}.</span>
                <span className="text-sm font-medium">{mod.title[lang]}</span>
              </button>
            ))}
          </div>

          <div className="lg:col-span-7 glass-panel rounded-2xl p-6 md:p-8 space-y-5">
            {BUSINESS_FUNDAMENTALS.filter((m) => m.id === openFundamental).map((mod) => (
              <div key={mod.id} className="space-y-5">
                <p className="font-mono text-xs text-[#D4AF37] tabular-nums">
                  {mod.number}. {lang === 'uz' ? 'Asosiy tamoyil' : 'Core Module'}
                </p>
                <h2 className="font-display text-2xl text-white">{mod.title[lang]}</h2>
                <p className="text-sm text-slate-200 leading-relaxed">{mod.summary[lang]}</p>
                <div className="pt-4 border-t border-white/10 space-y-1.5">
                  <p className="text-xs text-[#D4AF37]">
                    {lang === 'uz' ? 'Oltin qoida' : 'Operating Rule'}
                  </p>
                  <p className="text-sm text-white font-medium">{mod.keyRule[lang]}</p>
                </div>
                <div className="pt-4 border-t border-white/10 space-y-1.5">
                  <p className="text-xs text-emerald-400">
                    {lang === 'uz' ? 'Amaliy vazifa' : 'Action Exercise'}
                  </p>
                  <p className="text-sm text-slate-200">{mod.actionTask[lang]}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* B. 12-Step Startup Builder */}
      {tab === 'builder' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4 space-y-2">
            {STARTUP_BUILDER_STEPS.map((s) => (
              <button
                key={s.step}
                onClick={() => {
                  setBuilderStep(s.step);
                  setBuilderOutput('');
                }}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs transition-colors cursor-pointer flex items-center gap-3 ${
                  builderStep === s.step
                    ? 'bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-white font-semibold'
                    : 'bg-white/4 border border-white/5 text-slate-300 hover:bg-white/8'
                }`}
              >
                <span className="font-mono text-[#D4AF37] tabular-nums w-6">{String(s.step).padStart(2, '0')}.</span>
                <span>{s.title[lang]}</span>
              </button>
            ))}
          </div>

          <div className="lg:col-span-8 glass-panel rounded-2xl p-6 space-y-4">
            <div>
              <p className="text-xs text-[#D4AF37] tabular-nums">
                Step {builderStep} / 12
              </p>
              <h2 className="font-display text-xl text-white mt-1">
                {STARTUP_BUILDER_STEPS[builderStep - 1].title[lang]}
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                {STARTUP_BUILDER_STEPS[builderStep - 1].promptHint[lang]}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="space-y-1.5 text-xs text-slate-300">
                <span>{copy.ideaLabel}</span>
                <input
                  value={builderIdea}
                  onChange={(e) => setBuilderIdea(e.target.value)}
                  placeholder={lang === 'uz' ? 'Masalan: kichik do‘konlar uchun ombor dasturi' : 'e.g., Inventory app for local grocery stores'}
                  className="w-full bg-[#070A12] border border-white/15 rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                />
              </label>
              <label className="space-y-1.5 text-xs text-slate-300">
                <span>{copy.marketLabel}</span>
                <input
                  value={builderMarket}
                  onChange={(e) => setBuilderMarket(e.target.value)}
                  className="w-full bg-[#070A12] border border-white/15 rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                />
              </label>
            </div>

            <textarea
              value={builderNotes}
              onChange={(e) => setBuilderNotes(e.target.value)}
              rows={3}
              placeholder={
                lang === 'uz'
                  ? 'Hozirgi taxminlaringiz, resurslaringiz yoki savolingizni yozing…'
                  : 'Share your current assumptions, budget, or specific question for this step…'
              }
              className="w-full bg-[#070A12] border border-white/15 rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
            />

            <button
              onClick={handleBuilderGuide}
              disabled={builderLoading || (!builderIdea.trim() && !builderNotes.trim())}
              className="px-5 py-2.5 bg-[#D4AF37] text-[#070A12] text-sm font-semibold rounded-lg hover:bg-[#E5C158] disabled:opacity-50 cursor-pointer"
            >
              {builderLoading ? (lang === 'uz' ? 'Tayyorlanmoqda…' : 'Analyzing step…') : copy.askStep}
            </button>

            {builderOutput && (
              <div className="pt-4 mt-4 border-t border-white/10 text-sm text-slate-200 leading-relaxed whitespace-pre-wrap">
                {builderOutput}
              </div>
            )}
          </div>
        </div>
      )}

      {/* C. Business Plan Generator */}
      {tab === 'plan' && (
        <div className="space-y-6">
          <form onSubmit={handleGeneratePlan} className="glass-panel rounded-2xl p-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className="space-y-1.5 text-xs text-slate-300 md:col-span-2">
                <span>{copy.ideaLabel}</span>
                <textarea
                  value={planIdea}
                  onChange={(e) => setPlanIdea(e.target.value)}
                  rows={2}
                  required
                  placeholder={lang === 'uz' ? 'Biznes g‘oyangizni aniq yozing…' : 'Describe the product or service you want to launch…'}
                  className="w-full bg-[#070A12] border border-white/15 rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                />
              </label>
              <label className="space-y-1.5 text-xs text-slate-300">
                <span>{copy.audienceLabel}</span>
                <input
                  value={planAudience}
                  onChange={(e) => setPlanAudience(e.target.value)}
                  className="w-full bg-[#070A12] border border-white/15 rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                />
              </label>
              <div className="grid grid-cols-2 gap-3">
                <label className="space-y-1.5 text-xs text-slate-300">
                  <span>{copy.budgetLabel}</span>
                  <input
                    value={planBudget}
                    onChange={(e) => setPlanBudget(e.target.value)}
                    className="w-full bg-[#070A12] border border-white/15 rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                  />
                </label>
                <label className="space-y-1.5 text-xs text-slate-300">
                  <span>{copy.marketLabel}</span>
                  <input
                    value={planMarket}
                    onChange={(e) => setPlanMarket(e.target.value)}
                    className="w-full bg-[#070A12] border border-white/15 rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                  />
                </label>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="submit"
                disabled={planLoading || !planIdea.trim()}
                className="px-5 py-2.5 bg-[#D4AF37] text-[#070A12] text-sm font-semibold rounded-lg hover:bg-[#E5C158] disabled:opacity-50 cursor-pointer"
              >
                {planLoading ? copy.generating : copy.generatePlan}
              </button>
              {generatedPlan && (
                <button
                  type="button"
                  onClick={handleSaveGenerated}
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-white/10 text-white text-sm rounded-lg border border-white/15 hover:bg-white/15 cursor-pointer"
                >
                  <BookmarkPlus className="w-4 h-4 text-[#D4AF37]" />
                  {copy.savePlan}
                </button>
              )}
              {planSavedMsg && (
                <span className="inline-flex items-center gap-1 text-xs text-emerald-400">
                  <CheckCircle2 className="w-4 h-4" />
                  {planSavedMsg}
                </span>
              )}
            </div>
          </form>

          {generatedPlan && <PlanDetailView plan={generatedPlan} lang={lang} />}
        </div>
      )}

      {/* D. Business Advisor */}
      {tab === 'mentor' && (
        <div className="space-y-5">
          <div className="flex flex-wrap gap-2">
            {ADVISOR_QUESTIONS.map((q) => (
              <button
                key={q.en}
                onClick={() => handleAskAdvisor(q[lang])}
                className="px-3.5 py-2 text-xs text-slate-200 bg-white/5 border border-white/10 rounded-lg hover:border-[#D4AF37]/40 cursor-pointer"
              >
                {q[lang]}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleAskAdvisor(advisorInput);
            }}
            className="flex gap-2"
          >
            <input
              value={advisorInput}
              onChange={(e) => setAdvisorInput(e.target.value)}
              placeholder={
                lang === 'uz'
                  ? 'Biznes bo‘yicha amaliy savol bering…'
                  : 'Ask a practical startup or business question…'
              }
              className="flex-1 bg-[#0D1220] border border-white/15 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
            />
            <button
              type="submit"
              disabled={advisorLoading || !advisorInput.trim()}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#D4AF37] text-[#070A12] text-sm font-semibold rounded-lg hover:bg-[#E5C158] disabled:opacity-50 cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

          {advisorLoading && (
            <p className="text-xs text-slate-400">
              {lang === 'uz' ? 'Maslahat tayyorlanmoqda…' : 'Preparing practical strategy…'}
            </p>
          )}

          <div className="space-y-4">
            {advisorReplies.map((item, idx) => (
              <div key={idx} className="glass-panel rounded-2xl p-6 space-y-3">
                <p className="text-xs text-[#D4AF37] font-medium">{item.q}</p>
                <div className="text-sm text-slate-200 leading-relaxed whitespace-pre-wrap">
                  {item.a}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* E. Saved Business Plans */}
      {tab === 'saved' && (
        <div className="space-y-5">
          {savedPlans.length === 0 ? (
            <div className="glass-panel rounded-2xl p-8 text-center text-sm text-slate-400">
              {copy.noSavedPlans}
            </div>
          ) : (
            savedPlans.map((sp) => (
              <div key={sp.id} className="space-y-3">
                <div className="flex items-center justify-between px-1">
                  <div className="text-xs text-slate-400">
                    {sp.market} <span aria-hidden="true">·</span> {sp.budget}
                  </div>
                  <button
                    onClick={() => onDeletePlan(sp.id)}
                    className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-red-400 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Delete
                  </button>
                </div>
                <PlanDetailView plan={sp.planData} lang={lang} />
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

const PlanDetailView: React.FC<{ plan: BusinessPlanData; lang: Language }> = ({ plan, lang }) => (
  <div className="glass-panel rounded-2xl p-6 md:p-8 space-y-6">
    <div>
      <h3 className="font-display text-2xl text-[#D4AF37]">{plan.title}</h3>
      <p className="text-sm text-slate-200 mt-2 leading-relaxed">{plan.executiveSummary}</p>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-white/10">
      <Block label={lang === 'uz' ? 'Bozor tahlili' : 'Market Analysis'} text={plan.marketAnalysis} />
      <Block label={lang === 'uz' ? 'Mijoz profili' : 'Customer Profile'} text={plan.customerProfile} />
      <Block label={lang === 'uz' ? 'Raqobatchilar tahlili' : 'Competitor Analysis'} text={plan.competitorAnalysis} />
      <Block label={lang === 'uz' ? 'Mahsulot tavsifi' : 'Product Description'} text={plan.productDescription} />
      <Block label={lang === 'uz' ? 'Marketing strategiyasi' : 'Marketing Strategy'} text={plan.marketingStrategy} />
      <Block label={lang === 'uz' ? 'Moliyaviy model' : 'Financial Model'} text={plan.financialModel} />
      <Block label={lang === 'uz' ? 'O‘sish strategiyasi' : 'Growth Strategy'} text={plan.growthStrategy} />
      <div className="space-y-2">
        <p className="text-xs text-[#D4AF37]">{lang === 'uz' ? 'Xavflar' : 'Key Risks'}</p>
        <ul className="space-y-1.5 text-sm text-slate-200">
          {(plan.risks || []).map((r, i) => (
            <li key={i}>• {r}</li>
          ))}
        </ul>
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-white/10">
      <ActionCol title="30 Days" items={plan.actionPlan30 || []} />
      <ActionCol title="60 Days" items={plan.actionPlan60 || []} />
      <ActionCol title="90 Days" items={plan.actionPlan90 || []} />
    </div>
  </div>
);

const Block: React.FC<{ label: string; text: string }> = ({ label, text }) => (
  <div className="space-y-1.5">
    <p className="text-xs text-[#D4AF37]">{label}</p>
    <p className="text-sm text-slate-200 leading-relaxed">{text}</p>
  </div>
);

const ActionCol: React.FC<{ title: string; items: string[] }> = ({ title, items }) => (
  <div className="bg-white/4 rounded-xl p-4 space-y-2">
    <p className="font-mono text-xs text-[#D4AF37]">{title}</p>
    <ul className="space-y-1.5 text-xs text-slate-200 leading-relaxed">
      {items.map((x, i) => (
        <li key={i}>• {x}</li>
      ))}
    </ul>
  </div>
);
