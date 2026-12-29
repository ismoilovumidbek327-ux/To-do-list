import React, { useMemo, useState } from 'react';
import {
  Check,
  Coins,
  Heart,
  Lock,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { CompanionMascot3D } from '../CompanionMascot3D';
import {
  CompanionRoom,
  FocusState,
  MascotOutfit,
  MoodThresholds,
} from '../../types/focus';
import {
  computeMascotEmotion,
  RPG_SHOP_ITEMS,
  ShopItemDef,
} from '../../lib/focusStore';
import {
  currentWeekKey,
  todayInTashkent,
  tr,
} from '../../lib/focusI18n';

interface RewardsShopViewProps {
  state: FocusState;
  onPurchaseItem: (item: ShopItemDef) => void;
  onEquipOutfit: (outfit: MascotOutfit) => void;
  onEquipRoom: (room: CompanionRoom) => void;
  onClaimChallenge: (id: string, key: string, xpReward: number, coinReward: number) => void;
  onUpdateThresholds: (thresholds: MoodThresholds) => void;
}

export const RewardsShopView: React.FC<RewardsShopViewProps> = ({
  state,
  onPurchaseItem,
  onEquipOutfit,
  onEquipRoom,
  onClaimChallenge,
  onUpdateThresholds,
}) => {
  const lang = state.profile.language;
  const today = todayInTashkent();
  const weekKey = currentWeekKey(today);
  const [notice, setNotice] = useState('');

  const mascotInfo = useMemo(() => computeMascotEmotion(state, false), [state]);
  const todayTasks = state.tasks.filter((t) => t.deadline === today);
  const doneToday = todayTasks.filter((t) => t.status === 'done').length;
  const satDoneToday = todayTasks.filter((t) => t.category === 'SAT' && t.status === 'done').length;
  const totalFocusToday = state.studySessions
    .filter((s) => s.dateKey === today)
    .reduce((a, b) => a + b.actualMinutes, 0);

  const challenges = useMemo(
    () => [
      {
        id: 'ch_daily_3',
        claimKey: today,
        titleEn: 'Complete 3 Missions Today',
        titleUz: 'Bugun 3 ta missiyani bajaring',
        progress: doneToday,
        target: 3,
        xp: 35,
        coins: 25,
      },
      {
        id: 'ch_daily_sat',
        claimKey: today,
        titleEn: 'Finish 1 SAT Mission',
        titleUz: '1 ta SAT missiyasini yakunlang',
        progress: satDoneToday,
        target: 1,
        xp: 30,
        coins: 20,
      },
      {
        id: 'ch_daily_focus',
        claimKey: today,
        titleEn: 'Log 25 Focus Minutes',
        titleUz: '25 daqiqa fokus taymer ishlating',
        progress: totalFocusToday,
        target: 25,
        xp: 40,
        coins: 30,
      },
      {
        id: 'ch_weekly_streak',
        claimKey: weekKey,
        titleEn: 'Reach a 4-Day Streak',
        titleUz: '4 kunlik seriyaga erishing',
        progress: state.profile.streakDays,
        target: 4,
        xp: 100,
        coins: 80,
      },
    ],
    [doneToday, satDoneToday, totalFocusToday, state.profile.streakDays, today, weekKey]
  );

  const handleBuy = (item: ShopItemDef) => {
    if (state.profile.coins < item.cost) {
      setNotice(tr(lang, 'Not enough Focus Coins yet. Complete missions or claim challenges!', 'Tangalar yetarli emas. Missiyalar bajarib tanga yig‘ing!'));
      return;
    }
    onPurchaseItem(item);
    setNotice(tr(lang, `Unlocked and equipped ${item.nameEn}!`, `${item.nameUz} ochildi va kiydirildi!`));
    window.setTimeout(() => setNotice(''), 3500);
  };

  const relPct = state.mascot.relationshipXp % 100;
  const th = state.mascot.moodThresholds;

  return (
    <div className="space-y-6 page-enter">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white">
            {tr(lang, 'Mascot Studio & Life RPG Shop', 'Hamroh Studiyasi va Do‘kon')}
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            {tr(
              lang,
              'Earn coins through steady daily consistency. Customize Lumi and track your persistent mood algorithm.',
              'Barqaror mehnatingiz bilan tangalar yig‘ing, Lumi ko‘rinishini va xonasini bezating.'
            )}
          </p>
        </div>

        <div className="os-card px-4 py-2.5 flex items-center gap-2 font-mono text-base font-bold text-cyan-300">
          <Coins className="w-5 h-5" /> {state.profile.coins}
        </div>
      </div>

      {notice && <div className="os-card p-3 border-emerald-400/40 text-sm text-emerald-300">{notice}</div>}

      {/* Top Interactive Preview + Bond + Challenges */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className={`lg:col-span-5 os-card-solid companion-stage-${state.mascot.equippedRoom} p-5 flex flex-col justify-between`}>
          <div className="flex items-start justify-between">
            <div>
              <div className="text-xs text-slate-400">{tr(lang, 'Live Preview', 'Jonli ko‘rinish')}</div>
              <div className="text-lg font-bold text-white">
                {lang === 'uz' ? mascotInfo.labelUz : mascotInfo.labelEn}
              </div>
            </div>
            <span className="text-sm font-mono text-cyan-300">{state.mascot.moodScore}/100</span>
          </div>

          <CompanionMascot3D
            emotion={mascotInfo.emotion}
            outfit={state.mascot.equippedOutfit}
            room={state.mascot.equippedRoom}
            height={265}
          />

          <div className="space-y-2 pt-2">
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <Heart className="w-3.5 h-3.5 text-pink-400" />
                {tr(lang, `Bond Level ${state.mascot.relationshipLevel}/10`, `Rishta ${state.mascot.relationshipLevel}/10`)}
              </span>
              <span className="font-mono text-slate-400">{relPct}/100</span>
            </div>
            <div className="h-2 rounded-full bg-slate-950 overflow-hidden">
              <div className="h-full mission-progress-bar transition-all" style={{ width: `${relPct}%` }} />
            </div>
          </div>
        </div>

        {/* Daily & Weekly Challenges */}
        <div className="lg:col-span-7 os-card p-5 space-y-4">
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-400" />
            <h2 className="text-lg font-bold text-white">{tr(lang, 'Daily & Weekly Challenges', 'Kunlik va Haftalik Topshiriqlar')}</h2>
          </div>
          <div className="space-y-3">
            {challenges.map((ch) => {
              const claimed = state.challenges.claimedIds[ch.id] === ch.claimKey;
              const complete = ch.progress >= ch.target;
              const pct = Math.min(100, Math.round((ch.progress / ch.target) * 100));
              return (
                <div key={ch.id} className="rounded-xl border border-[var(--border)] bg-slate-950/60 p-3.5 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <div className="text-sm font-semibold text-white">{lang === 'uz' ? ch.titleUz : ch.titleEn}</div>
                      <div className="text-xs font-mono text-slate-400">
                        {Math.min(ch.progress, ch.target)}/{ch.target} · +{ch.xp} XP · +{ch.coins} coins
                      </div>
                    </div>
                    {claimed ? (
                      <span className="inline-flex items-center gap-1 text-xs text-emerald-400 font-medium">
                        <Check className="w-3.5 h-3.5" /> {tr(lang, 'Claimed', 'Olingan')}
                      </span>
                    ) : (
                      <button
                        type="button"
                        disabled={!complete}
                        onClick={() => onClaimChallenge(ch.id, ch.claimKey, ch.xp, ch.coins)}
                        className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--accent)] text-white disabled:opacity-35"
                      >
                        {tr(lang, 'Claim Reward', 'Sovg‘ani olish')}
                      </button>
                    )}
                  </div>
                  <div className="h-1.5 rounded-full bg-slate-900 overflow-hidden">
                    <div className="h-full mission-progress-bar transition-all" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Outfits & Room Stages Shop */}
      <div className="os-card p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-cyan-300" />
            {tr(lang, 'Outfits & Companion Rooms', 'Kiyimlar va Xonalar')}
          </h2>
          <div className="flex gap-2 text-xs">
            <button
              type="button"
              onClick={() => onEquipOutfit('none')}
              className={`px-3 py-1 rounded-lg border ${state.mascot.equippedOutfit === 'none' ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-white' : 'border-[var(--border)] text-slate-400'}`}
            >
              {tr(lang, 'Classic Look', 'Oddiy ko‘rinish')}
            </button>
            <button
              type="button"
              onClick={() => onEquipRoom('midnight')}
              className={`px-3 py-1 rounded-lg border ${state.mascot.equippedRoom === 'midnight' ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-white' : 'border-[var(--border)] text-slate-400'}`}
            >
              Midnight
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {RPG_SHOP_ITEMS.map((item) => {
            const unlocked =
              item.kind === 'outfit'
                ? state.mascot.unlockedOutfits.includes(item.itemKey as MascotOutfit)
                : state.mascot.unlockedRooms.includes(item.itemKey as CompanionRoom);
            const equipped =
              item.kind === 'outfit'
                ? state.mascot.equippedOutfit === item.itemKey
                : state.mascot.equippedRoom === item.itemKey;

            return (
              <div key={item.id} className="rounded-xl border border-[var(--border)] bg-slate-950/60 p-4 flex flex-col justify-between gap-3">
                <div>
                  <div className="text-[11px] font-mono text-cyan-300 capitalize">{item.kind}</div>
                  <div className="text-sm font-semibold text-white mt-0.5">{lang === 'uz' ? item.nameUz : item.nameEn}</div>
                  <p className="text-xs text-slate-400 mt-1">{lang === 'uz' ? item.descUz : item.descEn}</p>
                </div>

                {unlocked ? (
                  <button
                    type="button"
                    onClick={() =>
                      item.kind === 'outfit'
                        ? onEquipOutfit(item.itemKey as MascotOutfit)
                        : onEquipRoom(item.itemKey as CompanionRoom)
                    }
                    className={`w-full py-2 rounded-lg text-xs font-semibold transition ${
                      equipped
                        ? 'bg-emerald-500/20 border border-emerald-400/40 text-emerald-300'
                        : 'bg-white/10 hover:bg-white/15 text-white'
                    }`}
                  >
                    {equipped ? tr(lang, 'Equipped', 'Taqilgan') : tr(lang, 'Equip', 'Tanlash')}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleBuy(item)}
                    className="w-full py-2 rounded-lg text-xs font-semibold btn-cosmic inline-flex items-center justify-center gap-1.5"
                  >
                    <Lock className="w-3 h-3" /> {item.cost} coins
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Transparent Mood Algorithm & Thresholds */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="os-card p-5 space-y-3">
          <h3 className="text-base font-bold text-white">{tr(lang, 'Persistent Mood Rules (0–100)', 'Kayfiyat algoritmi (0–100)')}</h3>
          <div className="text-xs text-slate-300 space-y-1.5 leading-relaxed">
            <div>+5 {tr(lang, 'per completed daily mission', 'har bir bajarilgan missiya')}</div>
            <div>+5 {tr(lang, 'bonus for hard/critical mission', 'qiyin missiya bonusi')}</div>
            <div>+15 {tr(lang, 'bonus once daily when all priority missions finish', 'barcha muhim missiyalar tugaganda')}</div>
            <div>−5 {tr(lang, 'per missed important mission (applied once per day)', 'o‘tkazib yuborilgan muhim missiya (kuniga 1 marta)')}</div>
            <div>0 {tr(lang, 'penalty on planned rest days', 'rejalashtirilgan dam olish kunlari')}</div>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-2 text-xs">
            <label className="space-y-1">
              <span className="text-slate-400">Extremely Happy ≥</span>
              <input
                type="number"
                min={75}
                max={100}
                value={th.extremelyHappy}
                onChange={(e) => onUpdateThresholds({ ...th, extremelyHappy: Number(e.target.value) })}
                className="w-full rounded-lg border border-[var(--border)] bg-slate-950/70 px-2.5 py-1.5 text-white font-mono"
              />
            </label>
            <label className="space-y-1">
              <span className="text-slate-400">Happy ≥</span>
              <input
                type="number"
                min={55}
                max={90}
                value={th.happy}
                onChange={(e) => onUpdateThresholds({ ...th, happy: Number(e.target.value) })}
                className="w-full rounded-lg border border-[var(--border)] bg-slate-950/70 px-2.5 py-1.5 text-white font-mono"
              />
            </label>
            <label className="space-y-1">
              <span className="text-slate-400">Neutral ≥</span>
              <input
                type="number"
                min={35}
                max={75}
                value={th.neutral}
                onChange={(e) => onUpdateThresholds({ ...th, neutral: Number(e.target.value) })}
                className="w-full rounded-lg border border-[var(--border)] bg-slate-950/70 px-2.5 py-1.5 text-white font-mono"
              />
            </label>
            <label className="space-y-1">
              <span className="text-slate-400">Disappointed ≥</span>
              <input
                type="number"
                min={10}
                max={55}
                value={th.disappointed}
                onChange={(e) => onUpdateThresholds({ ...th, disappointed: Number(e.target.value) })}
                className="w-full rounded-lg border border-[var(--border)] bg-slate-950/70 px-2.5 py-1.5 text-white font-mono"
              />
            </label>
          </div>
        </div>

        <div className="os-card p-5 space-y-3">
          <h3 className="text-base font-bold text-white">{tr(lang, 'Mood History Log', 'Kayfiyat tarixi')}</h3>
          {state.mascot.moodHistory.length === 0 ? (
            <p className="text-xs text-slate-400">
              {tr(lang, 'Daily mood evaluations appear here automatically after each day passes.', 'Har bir kun yakunlanganda hisobot shu yerda ko‘rinadi.')}
            </p>
          ) : (
            <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
              {state.mascot.moodHistory.map((h, i) => (
                <div key={i} className="flex items-center justify-between text-xs rounded-lg border border-[var(--border)] bg-slate-950/60 px-3 py-2">
                  <div>
                    <div className="text-slate-200">{h.reason}</div>
                    <div className="font-mono text-slate-500">{h.dateKey}</div>
                  </div>
                  <div className={`font-mono font-bold ${h.delta > 0 ? 'text-emerald-400' : h.delta < 0 ? 'text-rose-400' : 'text-slate-400'}`}>
                    {h.delta >= 0 ? `+${h.delta}` : h.delta} → {h.score}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
