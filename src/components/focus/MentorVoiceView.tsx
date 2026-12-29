import React, { useEffect, useRef, useState } from 'react';
import {
  Mic,
  MicOff,
  PhoneCall,
  PhoneOff,
  Send,
  Volume2,
} from 'lucide-react';
import { ChatTurn, FocusState } from '../../types/focus';
import { askFocusMentor, synthesizeSpeech } from '../../lib/focusApi';
import { todayInTashkent, tr } from '../../lib/focusI18n';

interface MentorVoiceViewProps {
  state: FocusState;
  onAppendChat: (turn: ChatTurn) => void;
  onUpdateVoice: (voice: FocusState['profile']['preferredVoice']) => void;
}

export const MentorVoiceView: React.FC<MentorVoiceViewProps> = ({
  state,
  onAppendChat,
  onUpdateVoice,
}) => {
  const lang = state.profile.language;
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [liveStatus, setLiveStatus] = useState<'idle' | 'connecting' | 'connected' | 'error'>('idle');
  const [liveTranscript, setLiveTranscript] = useState('');
  const [micMuted, setMicMuted] = useState(false);

  const wsRef = useRef<WebSocket | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const nextPlayTimeRef = useRef<number>(0);

  const buildContext = () => {
    const today = todayInTashkent();
    const todayTasks = state.tasks.filter((t) => t.deadline === today);
    const done = todayTasks.filter((t) => t.status === 'done').length;
    const pending = todayTasks
      .filter((t) => t.status !== 'done')
      .map((t) => `${t.title} (${t.priority}, ${t.estimatedMinutes}m)`)
      .join('; ');
    const goals = state.goals.map((g) => `${g.horizon}: ${g.title} (${g.progress}%)`).join('; ');
    return `Today: ${today} (Asia/Tashkent). Progress: ${done}/${todayTasks.length}. Pending: ${pending || 'None'}. SAT target: ${state.profile.satTarget}. Diagnostic done: ${state.profile.satDiagnosticDone}. English milestone: ${state.profile.englishMilestoneDate}. Streak: ${state.profile.streakDays}d. Goals: ${goals}.`;
  };

  const stopLive = () => {
    try {
      wsRef.current?.close();
    } catch {}
    wsRef.current = null;
    try {
      processorRef.current?.disconnect();
      processorRef.current = null;
    } catch {}
    try {
      streamRef.current?.getTracks().forEach((trck) => trck.stop());
      streamRef.current = null;
    } catch {}
    try {
      audioCtxRef.current?.close();
      audioCtxRef.current = null;
    } catch {}
    setLiveStatus('idle');
  };

  useEffect(() => () => stopLive(), []);

  const playPcm24k = (b64: string) => {
    try {
      const bin = atob(b64);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      const int16 = new Int16Array(bytes.buffer);
      const ctx = audioCtxRef.current || new AudioContext({ sampleRate: 24000 });
      audioCtxRef.current = ctx;
      const buf = ctx.createBuffer(1, int16.length, 24000);
      const ch = buf.getChannelData(0);
      for (let i = 0; i < int16.length; i++) ch[i] = int16[i] / 32768;
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.connect(ctx.destination);
      const now = ctx.currentTime;
      const startAt = Math.max(now + 0.02, nextPlayTimeRef.current);
      src.start(startAt);
      nextPlayTimeRef.current = startAt + buf.duration;
    } catch {
      // ignore playback decode errors
    }
  };

  const startLive = async () => {
    setLiveStatus('connecting');
    setLiveTranscript('');
    try {
      const proto = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      const ws = new WebSocket(`${proto}//${window.location.host}/ws/live`);
      wsRef.current = ws;

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const micCtx = new AudioContext({ sampleRate: 16000 });
      audioCtxRef.current = micCtx;
      nextPlayTimeRef.current = micCtx.currentTime;

      ws.onopen = () => {
        ws.send(
          JSON.stringify({
            type: 'start',
            mode: 'focus_mentor',
            language: lang,
            voiceName: state.profile.preferredVoice,
            context: buildContext(),
          })
        );
      };

      ws.onmessage = (ev) => {
        try {
          const msg = JSON.parse(ev.data);
          if (msg.type === 'ready') {
            setLiveStatus('connected');
            const source = micCtx.createMediaStreamSource(stream);
            const proc = micCtx.createScriptProcessor(2048, 1, 1);
            processorRef.current = proc;
            proc.onaudioprocess = (e) => {
              if (micMuted || ws.readyState !== WebSocket.OPEN) return;
              const f32 = e.inputBuffer.getChannelData(0);
              const i16 = new Int16Array(f32.length);
              for (let i = 0; i < f32.length; i++) {
                i16[i] = Math.max(-32768, Math.min(32767, f32[i] * 32767));
              }
              const bytes = new Uint8Array(i16.buffer);
              let bin = '';
              for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
              ws.send(JSON.stringify({ type: 'audio', pcmBase64: btoa(bin) }));
            };
            source.connect(proc);
            proc.connect(micCtx.destination);
          } else if (msg.type === 'audio' && msg.pcmBase64) {
            playPcm24k(msg.pcmBase64);
          } else if (msg.type === 'transcript' && msg.text) {
            setLiveTranscript((prev) => `${prev} ${msg.text}`.trim());
          } else if (msg.type === 'error') {
            setLiveStatus('error');
          }
        } catch {}
      };

      ws.onerror = () => setLiveStatus('error');
      ws.onclose = () => setLiveStatus('idle');
    } catch {
      setLiveStatus('error');
    }
  };

  const handleSendText = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    const text = input.trim();
    setInput('');
    onAppendChat({
      id: `ch_${Date.now()}_u`,
      channel: 'mentor',
      role: 'user',
      content: text,
      createdAt: new Date().toISOString(),
    });
    setBusy(true);
    try {
      const history = state.chats
        .filter((c) => c.channel === 'mentor')
        .slice(-8)
        .map((c) => ({ role: c.role, content: c.content }));
      const res = await askFocusMentor({
        message: text,
        language: lang,
        context: buildContext(),
        history,
      });
      onAppendChat({
        id: `ch_${Date.now()}_a`,
        channel: 'mentor',
        role: 'assistant',
        content: res.reply,
        createdAt: new Date().toISOString(),
      });
    } catch {
      onAppendChat({
        id: `ch_${Date.now()}_err`,
        channel: 'mentor',
        role: 'assistant',
        content: tr(lang, 'Could not reach the mentor right now. Please try again.', 'Mentor bilan bog‘lanib bo‘lmadi.'),
        createdAt: new Date().toISOString(),
      });
    } finally {
      setBusy(false);
    }
  };

  const speakText = async (text: string) => {
    try {
      const res = await synthesizeSpeech({ text, voice: state.profile.preferredVoice, language: lang });
      if (res.audioBase64) {
        const audio = new Audio(`data:${res.mimeType};base64,${res.audioBase64}`);
        await audio.play();
        return;
      }
    } catch {}
    try {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = lang === 'uz' ? 'uz-UZ' : 'en-US';
      window.speechSynthesis.speak(u);
    } catch {}
  };

  const mentorTurns = state.chats.filter((c) => c.channel === 'mentor');

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-white">{tr(lang, 'AI Life Mentor & Voice Coach', 'AI Mentor va Ovozli Suhbat')}</h1>
          <p className="text-sm text-slate-400">
            {tr(
              lang,
              'Connected to your real tasks, SAT results, streak, and goals in EN & UZ.',
              'Haqiqiy vazifalar, SAT natijalari va maqsadlaringizga ulangan mentor.'
            )}
          </p>
        </div>

        <select
          value={state.profile.preferredVoice}
          onChange={(e) => onUpdateVoice(e.target.value as FocusState['profile']['preferredVoice'])}
          className="rounded-lg border border-[var(--border)] bg-slate-950/70 px-3 py-1.5 text-xs text-slate-200"
        >
          {(['Zephyr', 'Kore', 'Puck', 'Charon', 'Fenrir'] as const).map((v) => (
            <option key={v} value={v}>Voice: {v}</option>
          ))}
        </select>
      </div>

      {/* Real-time Voice Panel */}
      <div className="os-card p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="text-sm font-semibold text-white">
            {tr(lang, 'Live Voice Session', 'Jonli ovozli suhbat')} ·{' '}
            <span className={liveStatus === 'connected' ? 'text-emerald-400' : liveStatus === 'error' ? 'text-rose-400' : 'text-slate-400'}>
              {liveStatus === 'connected'
                ? tr(lang, 'Connected', 'Ulangan')
                : liveStatus === 'connecting'
                ? tr(lang, 'Connecting…', 'Ulanmoqda…')
                : liveStatus === 'error'
                ? tr(lang, 'Use text chat fallback below', 'Quyidagi matn chatdan foydalaning')
                : tr(lang, 'Ready', 'Tayyor')}
            </span>
          </div>
          {liveTranscript && <p className="text-xs text-slate-300 max-w-2xl">{liveTranscript}</p>}
        </div>

        <div className="flex items-center gap-2">
          {liveStatus === 'connected' && (
            <button
              type="button"
              onClick={() => setMicMuted((m) => !m)}
              className="p-2.5 rounded-lg border border-[var(--border)] bg-white/5 text-slate-200"
              aria-label="Toggle microphone"
            >
              {micMuted ? <MicOff className="w-4 h-4 text-rose-400" /> : <Mic className="w-4 h-4 text-emerald-400" />}
            </button>
          )}
          {liveStatus === 'connected' || liveStatus === 'connecting' ? (
            <button
              type="button"
              onClick={stopLive}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-sm font-medium"
            >
              <PhoneOff className="w-4 h-4" /> {tr(lang, 'End Call', 'Yakunlash')}
            </button>
          ) : (
            <button
              type="button"
              onClick={startLive}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--accent)] hover:opacity-90 text-white text-sm font-medium"
            >
              <PhoneCall className="w-4 h-4" /> {tr(lang, 'Start Voice Mentor', 'Ovozli suhbat')}
            </button>
          )}
        </div>
      </div>

      {/* Text Chat with TTS playback */}
      <div className="os-card p-5 space-y-4">
        <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
          {mentorTurns.length === 0 && (
            <div className="text-sm text-slate-400 space-y-2">
              <p>{tr(lang, 'Ask your mentor anything grounded in your real schedule:', 'Rejangiz asosida istalgan savol bering:')}</p>
              <div className="flex flex-wrap gap-2">
                {[
                  tr(lang, 'What should I study in the next 45 minutes?', 'Keyingi 45 daqiqada nimani o‘qishim kerak?'),
                  tr(lang, 'Help me overcome procrastination right now.', 'Hozir dangasalikni yengishga yordam bering.'),
                  tr(lang, 'Build a smart revision plan for my SAT mistakes.', 'SAT xatolarim uchun takrorlash rejasi tuzing.'),
                ].map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => setInput(prompt)}
                    className="text-xs px-3 py-1.5 rounded-lg border border-[var(--border)] bg-white/5 hover:border-[var(--accent)] text-slate-200"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          )}
          {mentorTurns.map((turn) => (
            <div
              key={turn.id}
              className={`rounded-xl border p-3.5 text-sm leading-relaxed ${
                turn.role === 'user'
                  ? 'border-[var(--accent)]/40 bg-[var(--accent-soft)] ml-8 text-white'
                  : 'border-[var(--border)] bg-slate-950/70 mr-6 text-slate-100'
              }`}
            >
              <div className="whitespace-pre-line">{turn.content}</div>
              {turn.role === 'assistant' && (
                <button
                  type="button"
                  onClick={() => speakText(turn.content)}
                  className="mt-2 inline-flex items-center gap-1 text-[11px] text-slate-400 hover:text-[var(--accent)]"
                >
                  <Volume2 className="w-3 h-3" /> {tr(lang, 'Listen', 'Tinglash')}
                </button>
              )}
            </div>
          ))}
        </div>

        <form onSubmit={handleSendText} className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={tr(lang, 'Ask your mentor…', 'Mentordan so‘rang…')}
            className="flex-1 rounded-lg border border-[var(--border)] bg-slate-950/70 px-3 py-2 text-sm text-white"
          />
          <button
            type="submit"
            disabled={busy}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--accent)] text-white text-sm font-medium disabled:opacity-50"
          >
            <Send className="w-4 h-4" />
            {busy ? '…' : tr(lang, 'Send', 'Yuborish')}
          </button>
        </form>
      </div>
    </div>
  );
};
