import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Play, RotateCcw, Trophy, Volume2, VolumeX } from 'lucide-react';
import { Language, VocabWord } from '../types/focus';
import { tr } from '../lib/focusI18n';

interface VocabGame2DProps {
  words: VocabWord[];
  lang: Language;
  onRoundComplete: (summary: { score: number; xpEarned: number; practicedWordIds: string[] }) => void;
}

interface ActiveDrop {
  word: VocabWord;
  choices: string[];
  correctIdx: number;
  y: number;
  speed: number;
  pulse: number;
}

function playTone(freq: number, dur: number, type: OscillatorType, muted: boolean) {
  if (muted) return;
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + dur);
    setTimeout(() => ctx.close().catch(() => {}), dur * 1000 + 80);
  } catch {
    // ignore Web Audio block errors
  }
}

export const VocabGame2D: React.FC<VocabGame2DProps> = ({ words, lang, onRoundComplete }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [phase, setPhase] = useState<'idle' | 'playing' | 'over'>('idle');
  const [mode, setMode] = useState<'uz' | 'synonym'>('uz');
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [lives, setLives] = useState(3);
  const [wave, setWave] = useState(1);
  const [muted, setMuted] = useState(false);
  const [feedback, setFeedback] = useState<string>('');
  const [currentChoices, setCurrentChoices] = useState<string[]>([]);

  const stateRef = useRef<{
    phase: 'idle' | 'playing' | 'over';
    score: number;
    combo: number;
    lives: number;
    wave: number;
    drop: ActiveDrop | null;
    practiced: Set<string>;
    flashColor: string;
    flashAlpha: number;
    particles: Array<{ x: number; y: number; vx: number; vy: number; life: number; color: string }>;
  }>({
    phase: 'idle',
    score: 0,
    combo: 0,
    lives: 3,
    wave: 1,
    drop: null,
    practiced: new Set(),
    flashColor: '#34d399',
    flashAlpha: 0,
    particles: [],
  });

  const pickNextDrop = useCallback(
    (waveNum: number): ActiveDrop => {
      const target = words[Math.floor(Math.random() * words.length)];
      const correctText = mode === 'uz' ? target.uzMeaning : target.synonyms[0] || target.enDefinition;
      const pool = words
        .filter((w) => w.id !== target.id)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3)
        .map((w) => (mode === 'uz' ? w.uzMeaning : w.synonyms[0] || w.enDefinition));
      const all = [correctText, ...pool];
      for (let i = all.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [all[i], all[j]] = [all[j], all[i]];
      }
      const correctIdx = all.indexOf(correctText);
      setCurrentChoices(all);
      return {
        word: target,
        choices: all,
        correctIdx,
        y: 66,
        speed: 26 + Math.min(waveNum * 7, 48),
        pulse: 0,
      };
    },
    [mode, words]
  );

  const startGame = () => {
    const first = pickNextDrop(1);
    stateRef.current = {
      phase: 'playing',
      score: 0,
      combo: 0,
      lives: 3,
      wave: 1,
      drop: first,
      practiced: new Set(),
      flashColor: '#34d399',
      flashAlpha: 0,
      particles: [],
    };
    setScore(0);
    setCombo(0);
    setLives(3);
    setWave(1);
    setFeedback('');
    setPhase('playing');
  };

  const spawnBurst = (cx: number, cy: number, color: string) => {
    for (let i = 0; i < 18; i++) {
      const ang = (Math.PI * 2 * i) / 18 + Math.random() * 0.25;
      const spd = 65 + Math.random() * 140;
      stateRef.current.particles.push({
        x: cx,
        y: cy,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        life: 0.55 + Math.random() * 0.25,
        color,
      });
    }
  };

  const handleChoice = useCallback(
    (idx: number) => {
      const st = stateRef.current;
      if (st.phase !== 'playing' || !st.drop) return;
      const canvas = canvasRef.current;
      const w = canvas?.width || 720;
      const laneW = w / 4;
      const cx = laneW * idx + laneW / 2;

      if (idx === st.drop.correctIdx) {
        st.combo += 1;
        const gained = 10 + Math.min(st.combo * 2, 16);
        st.score += gained;
        st.wave = 1 + Math.floor(st.score / 80);
        st.practiced.add(st.drop.word.id);
        st.flashColor = '#34d399';
        st.flashAlpha = 0.28;
        spawnBurst(cx, 220, '#34d399');
        playTone(520 + st.combo * 35, 0.14, 'triangle', muted);
        setScore(st.score);
        setCombo(st.combo);
        setWave(st.wave);
        setFeedback(`+${gained} · ${st.drop.word.word}`);
        st.drop = pickNextDrop(st.wave);
      } else {
        st.combo = 0;
        st.lives -= 1;
        st.flashColor = '#f43f5e';
        st.flashAlpha = 0.34;
        spawnBurst(cx, 240, '#f43f5e');
        playTone(190, 0.22, 'sawtooth', muted);
        setCombo(0);
        setLives(st.lives);
        setFeedback(`${st.drop.word.word} → ${st.drop.choices[st.drop.correctIdx]}`);
        if (st.lives <= 0) {
          st.phase = 'over';
          setPhase('over');
          const xpEarned = Math.max(10, Math.round(st.score / 5));
          onRoundComplete({
            score: st.score,
            xpEarned,
            practicedWordIds: Array.from(st.practiced),
          });
        } else {
          st.drop = pickNextDrop(st.wave);
        }
      }
    },
    [muted, onRoundComplete, pickNextDrop]
  );

  // Keyboard controls 1-4
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (stateRef.current.phase !== 'playing') return;
      if (['1', '2', '3', '4'].includes(e.key)) {
        e.preventDefault();
        handleChoice(parseInt(e.key, 10) - 1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [handleChoice]);

  // Main Canvas 2D Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let last = performance.now();

    const draw = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      const W = canvas.width;
      const H = canvas.height;
      const st = stateRef.current;

      // Background grid
      const bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, '#070b18');
      bg.addColorStop(1, '#0e162e');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      ctx.strokeStyle = 'rgba(148, 163, 184, 0.08)';
      ctx.lineWidth = 1;
      for (let i = 1; i < 4; i++) {
        ctx.beginPath();
        ctx.moveTo((W / 4) * i, 0);
        ctx.lineTo((W / 4) * i, H);
        ctx.stroke();
      }
      for (let y = 40; y < H; y += 48) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
      }

      // Danger shield line
      ctx.strokeStyle = 'rgba(99, 102, 241, 0.55)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, H - 56);
      ctx.lineTo(W, H - 56);
      ctx.stroke();

      // Flash tint
      if (st.flashAlpha > 0.01) {
        ctx.fillStyle = st.flashColor;
        ctx.globalAlpha = st.flashAlpha;
        ctx.fillRect(0, 0, W, H);
        ctx.globalAlpha = 1;
        st.flashAlpha = Math.max(0, st.flashAlpha - dt * 1.4);
      }

      // Update & draw falling target orb/card
      if (st.phase === 'playing' && st.drop) {
        st.drop.y += st.drop.speed * dt;
        st.drop.pulse += dt * 4;

        const targetY = st.drop.y;
        const cardW = Math.min(340, W - 80);
        const cardH = 66;
        const cardX = (W - cardW) / 2;

        // Glow ring behind word
        ctx.fillStyle = 'rgba(99, 102, 241, 0.16)';
        ctx.beginPath();
        ctx.roundRect(cardX - 6, targetY - 6, cardW + 12, cardH + 12, 16);
        ctx.fill();

        ctx.fillStyle = '#111831';
        ctx.strokeStyle = '#818cf8';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(cardX, targetY, cardW, cardH, 12);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#f8fafc';
        ctx.font = '700 24px "Space Grotesk", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(st.drop.word.word, W / 2, targetY + cardH / 2 - 8);

        ctx.fillStyle = '#94a3b8';
        ctx.font = '500 12px "JetBrains Mono", monospace';
        ctx.fillText(st.drop.word.ipa, W / 2, targetY + cardH / 2 + 16);

        // Progress urgency bar
        const progress = Math.max(0, Math.min(1, (targetY - 60) / (H - 125)));
        ctx.fillStyle = progress > 0.72 ? '#f43f5e' : '#6366f1';
        ctx.fillRect(cardX + 12, targetY + cardH - 6, (cardW - 24) * (1 - progress), 3);

        // Check miss
        if (targetY + cardH >= H - 54) {
          st.combo = 0;
          st.lives -= 1;
          st.flashColor = '#f43f5e';
          st.flashAlpha = 0.35;
          playTone(170, 0.25, 'sawtooth', muted);
          setCombo(0);
          setLives(st.lives);
          setFeedback(`${st.drop.word.word} → ${st.drop.choices[st.drop.correctIdx]}`);
          if (st.lives <= 0) {
            st.phase = 'over';
            setPhase('over');
            onRoundComplete({
              score: st.score,
              xpEarned: Math.max(10, Math.round(st.score / 5)),
              practicedWordIds: Array.from(st.practiced),
            });
          } else {
            st.drop = pickNextDrop(st.wave);
          }
        }
      } else if (st.phase === 'idle') {
        ctx.fillStyle = '#e2e8f0';
        ctx.font = '700 22px "Space Grotesk", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('LEXICON PULSE', W / 2, H / 2 - 14);
        ctx.fillStyle = '#94a3b8';
        ctx.font = '400 13px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(
          tr(
            lang,
            'Match falling SAT words with keys 1–4 or tap the lanes below.',
            'Tushayotgan SAT so‘zlarini 1–4 tugmalari yoki pastdagi variantlar bilan toping.'
          ),
          W / 2,
          H / 2 + 14
        );
      } else {
        ctx.fillStyle = '#f8fafc';
        ctx.font = '700 24px "Space Grotesk", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(tr(lang, 'Round Complete!', 'O‘yin tugadi!'), W / 2, H / 2 - 14);
        ctx.fillStyle = '#34d399';
        ctx.font = '600 16px "JetBrains Mono", monospace';
        ctx.fillText(`${st.score} pts · +${Math.max(10, Math.round(st.score / 5))} XP`, W / 2, H / 2 + 16);
      }

      // Particles
      for (let i = st.particles.length - 1; i >= 0; i--) {
        const p = st.particles[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.life -= dt;
        if (p.life <= 0) {
          st.particles.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, [lang, muted, onRoundComplete, pickNextDrop]);

  return (
    <div className="os-card p-4 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-white">Lexicon Pulse — 2D Vocabulary Arena</h3>
          <p className="text-xs text-slate-400">
            {tr(
              lang,
              'Match meanings before the word crosses the line. Earns XP and boosts spaced repetition.',
              'So‘z chiziqdan o‘tmasidan ma’nosini toping. XP va takrorlash darajasini oshiradi.'
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex rounded-lg border border-[var(--border)] overflow-hidden text-xs">
            <button
              type="button"
              disabled={phase === 'playing'}
              onClick={() => setMode('uz')}
              className={`px-2.5 py-1.5 ${mode === 'uz' ? 'bg-[var(--accent)] text-white' : 'text-slate-300 hover:bg-white/5'}`}
            >
              EN → UZ
            </button>
            <button
              type="button"
              disabled={phase === 'playing'}
              onClick={() => setMode('synonym')}
              className={`px-2.5 py-1.5 ${mode === 'synonym' ? 'bg-[var(--accent)] text-white' : 'text-slate-300 hover:bg-white/5'}`}
            >
              Synonyms
            </button>
          </div>
          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            className="p-2 rounded-lg border border-[var(--border)] text-slate-300 hover:text-white hover:bg-white/5"
            aria-label="Toggle sound"
          >
            {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={startGame}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[var(--accent)] hover:opacity-90 text-white text-sm font-medium"
          >
            {phase === 'idle' ? <Play className="w-4 h-4" /> : <RotateCcw className="w-4 h-4" />}
            {phase === 'idle' ? tr(lang, 'Start Game', 'Boshlash') : tr(lang, 'Play Again', 'Qayta o‘ynash')}
          </button>
        </div>
      </div>

      {/* Live HUD strip */}
      <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-300">
        <span className="inline-flex items-center gap-1.5">
          <Trophy className="w-3.5 h-3.5 text-amber-400" /> {score} pts
        </span>
        <span>Wave {wave}</span>
        <span>Combo x{combo}</span>
        <span className={lives <= 1 ? 'text-rose-400' : 'text-emerald-400'}>
          {tr(lang, 'Lives', 'Jon')}: {'●'.repeat(Math.max(0, lives))}{'○'.repeat(Math.max(0, 3 - lives))}
        </span>
        {feedback && <span className="text-indigo-300 truncate">{feedback}</span>}
      </div>

      <canvas
        ref={canvasRef}
        width={760}
        height={300}
        className="w-full h-[260px] sm:h-[300px] rounded-xl border border-[var(--border)] block"
      />

      {/* Interactive answer lanes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
        {(currentChoices.length ? currentChoices : ['—', '—', '—', '—']).map((choice, idx) => (
          <button
            key={idx}
            type="button"
            disabled={phase !== 'playing'}
            onClick={() => handleChoice(idx)}
            className="text-left rounded-lg border border-[var(--border)] bg-slate-950/70 hover:border-[var(--accent)] hover:bg-[var(--accent-soft)] px-3 py-2.5 transition disabled:opacity-45"
          >
            <div className="text-[11px] font-mono text-[var(--accent)] mb-0.5">[{idx + 1}]</div>
            <div className="text-sm text-slate-100 leading-snug line-clamp-2">{choice}</div>
          </button>
        ))}
      </div>
    </div>
  );
};
