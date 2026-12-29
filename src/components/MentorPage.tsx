import React, { useEffect, useRef, useState } from 'react';
import { Mic, MicOff, PhoneOff, Send, Trash2, Volume2, Radio } from 'lucide-react';
import { ChatMessage, Language, MentorMode, VoiceName } from '../types';
import { t } from '../lib/i18n';
import { sendMentorMessage, synthesizeSpeech, transcribeAudio } from '../lib/api';
import { MentorOrb, OrbState } from './MentorOrb';

const MODES: Array<{ id: MentorMode; en: string; uz: string }> = [
  { id: 'strict', en: 'Strict Mentor', uz: 'Qat’iy Mentor' },
  { id: 'friendly', en: 'Friendly Mentor', uz: 'Samimiy Mentor' },
  { id: 'strategic', en: 'Strategic Thinker', uz: 'Strategik Fikrlovchi' },
  { id: 'motivational', en: 'Motivational Coach', uz: 'Motivatsiya Murabbiyi' },
  { id: 'business', en: 'Business Mentor', uz: 'Biznes Mentor' },
  { id: 'english', en: 'English Partner', uz: 'Ingliz Tili Hamkori' },
];

const VOICES: VoiceName[] = ['Zephyr', 'Kore', 'Puck', 'Charon', 'Fenrir'];

function floatTo16BitPcmBase64(float32: Float32Array): string {
  const buffer = new ArrayBuffer(float32.length * 2);
  const view = new DataView(buffer);
  for (let i = 0; i < float32.length; i++) {
    const s = Math.max(-1, Math.min(1, float32[i]));
    view.setInt16(i * 2, s < 0 ? s * 0x8000 : s * 0x7fff, true);
  }
  const bytes = new Uint8Array(buffer);
  let binary = '';
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function pcm24kBase64ToFloat32(base64: string): Float32Array {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  const view = new DataView(bytes.buffer);
  const samples = Math.floor(bytes.length / 2);
  const float32 = new Float32Array(samples);
  for (let i = 0; i < samples; i++) {
    float32[i] = view.getInt16(i * 2, true) / 32768;
  }
  return float32;
}

interface MentorPageProps {
  lang: Language;
  mode: MentorMode;
  voice: VoiceName;
  userContext: string;
  messages: ChatMessage[];
  pendingPrompt: string | null;
  onConsumePendingPrompt: () => void;
  onChangeMode: (mode: MentorMode) => void;
  onChangeVoice: (voice: VoiceName) => void;
  onSaveMessage: (role: 'user' | 'assistant', content: string, mode: MentorMode) => Promise<void>;
  onClearMessages: () => Promise<void>;
  onActivityCompleted: () => void;
}

export const MentorPage: React.FC<MentorPageProps> = ({
  lang,
  mode,
  voice,
  userContext,
  messages,
  pendingPrompt,
  onConsumePendingPrompt,
  onChangeMode,
  onChangeVoice,
  onSaveMessage,
  onClearMessages,
  onActivityCompleted,
}) => {
  const copy = t(lang).mentor;
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [orbState, setOrbState] = useState<OrbState>('idle');
  const [liveActive, setLiveActive] = useState(false);
  const [muted, setMuted] = useState(false);
  const [fallbackActive, setFallbackActive] = useState(false);
  const [fallbackRecording, setFallbackRecording] = useState(false);
  const [speakingMessageId, setSpeakingMessageId] = useState<string | null>(null);
  const [liveInputPartial, setLiveInputPartial] = useState('');
  const [liveOutputPartial, setLiveOutputPartial] = useState('');

  const wsRef = useRef<WebSocket | null>(null);
  const inputCtxRef = useRef<AudioContext | null>(null);
  const outputCtxRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const nextStartTimeRef = useRef<number>(0);
  const activeSourcesRef = useRef<AudioBufferSourceNode[]>([]);
  const mutedRef = useRef<boolean>(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const outputBufRef = useRef<string>('');
  const inputBufRef = useRef<string>('');
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    mutedRef.current = muted;
  }, [muted]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, liveOutputPartial, liveInputPartial]);

  useEffect(() => {
    if (pendingPrompt) {
      handleSendText(pendingPrompt);
      onConsumePendingPrompt();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pendingPrompt]);

  useEffect(() => {
    return () => {
      stopLiveSession();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Update live session context on mode/lang switch
  useEffect(() => {
    if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN && liveActive) {
      wsRef.current.send(JSON.stringify({ type: 'context', mode, language: lang, userContext }));
    }
  }, [mode, lang, userContext, liveActive]);

  const stopPlaybackQueue = () => {
    for (const src of activeSourcesRef.current) {
      try {
        src.stop();
      } catch {
        // already stopped
      }
    }
    activeSourcesRef.current = [];
    if (outputCtxRef.current) {
      nextStartTimeRef.current = outputCtxRef.current.currentTime;
    }
  };

  const enqueueAudioChunk = (base64Pcm: string) => {
    if (!outputCtxRef.current) {
      outputCtxRef.current = new AudioContext({ sampleRate: 24000 });
    }
    const ctx = outputCtxRef.current;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    const float32 = pcm24kBase64ToFloat32(base64Pcm);
    const buffer = ctx.createBuffer(1, float32.length, 24000);
    buffer.copyToChannel(float32 as Float32Array<ArrayBuffer>, 0);

    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.connect(ctx.destination);

    const startAt = Math.max(ctx.currentTime + 0.02, nextStartTimeRef.current);
    source.start(startAt);
    nextStartTimeRef.current = startAt + buffer.duration;
    activeSourcesRef.current.push(source);

    source.onended = () => {
      activeSourcesRef.current = activeSourcesRef.current.filter((s) => s !== source);
      if (activeSourcesRef.current.length === 0 && liveActive) {
        setOrbState(mutedRef.current ? 'muted' : 'listening');
      }
    };
    setOrbState('speaking');
  };

  const stopLiveSession = () => {
    stopPlaybackQueue();
    if (processorRef.current) {
      try {
        processorRef.current.disconnect();
      } catch {
        // ignore
      }
      processorRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((tr) => tr.stop());
      streamRef.current = null;
    }
    if (inputCtxRef.current) {
      inputCtxRef.current.close().catch(() => {});
      inputCtxRef.current = null;
    }
    if (outputCtxRef.current) {
      outputCtxRef.current.close().catch(() => {});
      outputCtxRef.current = null;
    }
    if (wsRef.current) {
      try {
        if (wsRef.current.readyState === WebSocket.OPEN) {
          wsRef.current.send(JSON.stringify({ type: 'stop' }));
        }
        wsRef.current.close();
      } catch {
        // ignore
      }
      wsRef.current = null;
    }
    setLiveActive(false);
    setLiveInputPartial('');
    setLiveOutputPartial('');
    setOrbState('idle');
  };

  const startLiveSession = async () => {
    setErrorMsg('');
    setFallbackActive(false);
    setOrbState('connecting');

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const proto = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      const ws = new WebSocket(`${proto}//${window.location.host}/ws/live`);
      wsRef.current = ws;

      ws.onopen = () => {
        ws.send(
          JSON.stringify({
            type: 'start',
            mode,
            language: lang,
            voice,
            userContext,
          })
        );
      };

      ws.onmessage = (event) => {
        let msg: any;
        try {
          msg = JSON.parse(event.data);
        } catch {
          return;
        }
        if (msg.type === 'ready') {
          setLiveActive(true);
          setOrbState('listening');
          onActivityCompleted();

          // Start 16kHz PCM capture
          const inputCtx = new AudioContext({ sampleRate: 16000 });
          inputCtxRef.current = inputCtx;
          const source = inputCtx.createMediaStreamSource(stream);
          const processor = inputCtx.createScriptProcessor(4096, 1, 1);
          processorRef.current = processor;

          processor.onaudioprocess = (e) => {
            if (mutedRef.current || !wsRef.current || wsRef.current.readyState !== WebSocket.OPEN) return;
            const channelData = e.inputBuffer.getChannelData(0);
            const pcmBase64 = floatTo16BitPcmBase64(channelData);
            wsRef.current.send(JSON.stringify({ type: 'audio', data: pcmBase64 }));
          };

          source.connect(processor);
          processor.connect(inputCtx.destination);
        } else if (msg.type === 'audio' && msg.data) {
          enqueueAudioChunk(msg.data);
        } else if (msg.type === 'inputTranscript' && msg.text) {
          inputBufRef.current += msg.text;
          setLiveInputPartial(inputBufRef.current);
        } else if (msg.type === 'outputTranscript' && msg.text) {
          outputBufRef.current += msg.text;
          setLiveOutputPartial(outputBufRef.current);
        } else if (msg.type === 'interrupted') {
          stopPlaybackQueue();
          setOrbState(mutedRef.current ? 'muted' : 'listening');
        } else if (msg.type === 'turnComplete') {
          const userTxt = inputBufRef.current.trim();
          const aiTxt = outputBufRef.current.trim();
          inputBufRef.current = '';
          outputBufRef.current = '';
          setLiveInputPartial('');
          setLiveOutputPartial('');
          if (userTxt) onSaveMessage('user', userTxt, mode).catch(() => {});
          if (aiTxt) onSaveMessage('assistant', aiTxt, mode).catch(() => {});
        } else if (msg.type === 'error') {
          setErrorMsg(msg.error || 'Live voice unavailable — switching to voice transcription fallback.');
          stopLiveSession();
          setFallbackActive(true);
        } else if (msg.type === 'closed') {
          stopLiveSession();
        }
      };

      ws.onerror = () => {
        setErrorMsg('Live WebSocket unavailable — switched to transcription & TTS mode.');
        stopLiveSession();
        setFallbackActive(true);
      };
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Microphone access denied. Check browser permissions.'
      );
      stopLiveSession();
    }
  };

  const toggleFallbackRecording = async () => {
    setErrorMsg('');
    if (fallbackRecording && mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
      setFallbackRecording(false);
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const rec = new MediaRecorder(stream);
      chunksRef.current = [];
      mediaRecorderRef.current = rec;

      rec.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunksRef.current.push(ev.data);
      };

      rec.onstop = async () => {
        stream.getTracks().forEach((tr) => tr.stop());
        const blob = new Blob(chunksRef.current, { type: rec.mimeType || 'audio/webm' });
        const reader = new FileReader();
        reader.onloadend = async () => {
          const dataUrl = typeof reader.result === 'string' ? reader.result : '';
          const base64 = dataUrl.split(',')[1] || '';
          if (!base64) return;
          setOrbState('connecting');
          try {
            const { text } = await transcribeAudio({
              audioBase64: base64,
              mimeType: blob.type || 'audio/webm',
            });
            if (text) {
              await handleSendText(text, true);
            }
          } catch (err) {
            setErrorMsg(err instanceof Error ? err.message : 'Transcription failed.');
          } finally {
            setOrbState('idle');
          }
        };
        reader.readAsDataURL(blob);
      };

      rec.start();
      setFallbackRecording(true);
      setOrbState('listening');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Microphone access failed.');
    }
  };

  const playTts = async (text: string, msgId?: string) => {
    try {
      if (msgId) setSpeakingMessageId(msgId);
      setOrbState('speaking');
      const { audioBase64, mimeType } = await synthesizeSpeech({ text, voice, language: lang });
      const audio = new Audio(`data:${mimeType};base64,${audioBase64}`);
      audio.onended = () => {
        setSpeakingMessageId(null);
        setOrbState('idle');
      };
      audio.onerror = () => {
        setSpeakingMessageId(null);
        setOrbState('idle');
      };
      await audio.play();
    } catch (err) {
      setSpeakingMessageId(null);
      setOrbState('idle');
      setErrorMsg(err instanceof Error ? err.message : 'Voice playback error.');
    }
  };

  const handleSendText = async (textOverride?: string, speakReply = false) => {
    const trimmed = (textOverride ?? input).trim();
    if (!trimmed || sending) return;
    setErrorMsg('');
    setInput('');
    setSending(true);
    setOrbState('connecting');

    try {
      await onSaveMessage('user', trimmed, mode);
      const history = messages.slice(-10).map((m) => ({ role: m.role, content: m.content }));
      const { reply } = await sendMentorMessage({
        message: trimmed,
        mode,
        language: lang,
        userContext,
        history,
      });
      await onSaveMessage('assistant', reply, mode);
      onActivityCompleted();
      if (speakReply) {
        await playTts(reply);
      } else {
        setOrbState('idle');
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Could not reach AI Mentor.');
      setOrbState('idle');
    } finally {
      setSending(false);
    }
  };

  const statusLabel =
    orbState === 'connecting'
      ? copy.connecting
      : orbState === 'listening'
        ? copy.listening
        : orbState === 'speaking'
          ? copy.speaking
          : copy.idle;

  return (
    <div className="space-y-6 pb-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl md:text-3xl text-white">{copy.title}</h1>
          <p className="text-sm text-slate-400 mt-1">{copy.subtitle}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-2 text-xs text-slate-400">
            <span>{copy.voiceLabel}</span>
            <select
              value={voice}
              onChange={(e) => onChangeVoice(e.target.value as VoiceName)}
              className="bg-[#0D1220] border border-white/15 rounded-lg px-2.5 py-1.5 text-xs text-slate-100 focus:outline-none focus:border-[#D4AF37]"
            >
              {VOICES.map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
          </label>
          <button
            onClick={onClearMessages}
            disabled={messages.length === 0}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs text-slate-300 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 disabled:opacity-40 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            {copy.clearChat}
          </button>
        </div>
      </div>

      {/* Mode Selector Bar */}
      <div className="flex flex-wrap items-center gap-2">
        {MODES.map((m) => (
          <button
            key={m.id}
            onClick={() => onChangeMode(m.id)}
            className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              mode === m.id
                ? 'bg-[#D4AF37] text-[#070A12] font-semibold'
                : 'bg-white/5 text-slate-300 border border-white/10 hover:bg-white/10'
            }`}
          >
            {lang === 'uz' ? m.uz : m.en}
          </button>
        ))}
      </div>

      {errorMsg && (
        <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-xs text-amber-200">
          {errorMsg}
        </div>
      )}

      {/* Main Split: Live Orb Stage + Transcript */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Voice Orb Chamber */}
        <section className="lg:col-span-5 glass-panel rounded-2xl p-6 md:p-8 flex flex-col items-center justify-between gap-6 border border-[#D4AF37]/20">
          <div className="text-center space-y-1">
            <p className="text-xs text-[#D4AF37]">
              {lang === 'uz' ? MODES.find((m) => m.id === mode)?.uz : MODES.find((m) => m.id === mode)?.en}
            </p>
            <p className="text-sm text-slate-300">{statusLabel}</p>
            {fallbackActive && (
              <p className="text-xs text-blue-300 pt-1">{copy.fallbackMode}</p>
            )}
          </div>

          <MentorOrb
            state={orbState}
            size="xl"
            onClick={() => {
              if (liveActive) stopLiveSession();
              else startLiveSession();
            }}
            ariaLabel={liveActive ? copy.stopLive : copy.startLive}
          />

          <div className="flex flex-wrap items-center justify-center gap-3 w-full">
            {!liveActive ? (
              <>
                <button
                  onClick={startLiveSession}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#D4AF37] text-[#070A12] text-sm font-semibold rounded-lg hover:bg-[#E5C158] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Radio className="w-4 h-4" />
                  {copy.startLive}
                </button>
                <button
                  onClick={toggleFallbackRecording}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                    fallbackRecording
                      ? 'bg-red-500/20 text-red-200 border-red-400/50'
                      : 'bg-white/5 text-slate-200 border-white/15 hover:bg-white/10'
                  }`}
                >
                  <Mic className="w-4 h-4" />
                  {fallbackRecording
                    ? lang === 'uz'
                      ? 'Yozishni to‘xtatish'
                      : 'Stop Recording'
                    : lang === 'uz'
                      ? 'Ovozli savol'
                      : 'Push to Talk'}
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => {
                    const next = !muted;
                    setMuted(next);
                    setOrbState(next ? 'muted' : 'listening');
                  }}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                    muted
                      ? 'bg-amber-500/20 text-amber-200 border-amber-400/50'
                      : 'bg-white/10 text-white border-white/20 hover:bg-white/15'
                  }`}
                >
                  {muted ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                  {muted ? copy.unmute : copy.mute}
                </button>
                <button
                  onClick={stopLiveSession}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-red-600 text-white text-sm font-semibold rounded-lg hover:bg-red-500 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <PhoneOff className="w-4 h-4" />
                  {copy.stopLive}
                </button>
              </>
            )}
          </div>

          <div className="w-full pt-3 border-t border-white/10 space-y-2">
            {copy.quickPrompts.map((p) => (
              <button
                key={p}
                onClick={() => handleSendText(p)}
                className="w-full text-left px-3 py-2 text-xs text-slate-300 bg-white/5 rounded-lg border border-white/5 hover:border-[#D4AF37]/40 hover:text-white transition-colors cursor-pointer"
              >
                {p}
              </button>
            ))}
          </div>
        </section>

        {/* Transcript & Text Chat */}
        <section className="lg:col-span-7 glass-panel rounded-2xl p-5 md:p-6 flex flex-col min-h-[540px] max-h-[680px]">
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10">
            <h2 className="font-display text-lg text-white">{copy.transcript}</h2>
            <span className="text-xs text-slate-400 tabular-nums">{messages.length} turns</span>
          </div>

          <div className="flex-1 overflow-y-auto space-y-4 pr-1">
            {messages.length === 0 && !liveInputPartial && !liveOutputPartial && (
              <div className="h-full flex flex-col items-center justify-center text-center text-slate-400 text-sm px-6 py-12">
                <p className="max-w-md leading-relaxed">
                  {lang === 'uz'
                    ? 'Jonli ovoz tugmasini bosing yoki pastdagi maydondan yozing. Mentoringiz sizning maqsadlaringizni yodda tutadi va bahonalarga qat’iy, charchoqqa esa g‘amxo‘rlik bilan javob beradi.'
                    : 'Tap Start Live Voice or send a message below. Your mentor keeps track of your saved goals and responds with playful tough love for excuses — and genuine care for real exhaustion.'}
                </p>
              </div>
            )}

            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[88%] rounded-xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                    m.role === 'user'
                      ? 'bg-[#D4AF37]/18 text-slate-100 border border-[#D4AF37]/30'
                      : 'bg-white/6 text-slate-100 border border-white/10'
                  }`}
                >
                  {m.content}
                </div>
                {m.role === 'assistant' && (
                  <button
                    onClick={() => playTts(m.content, m.id)}
                    className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-[#D4AF37] transition-colors cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    {speakingMessageId === m.id
                      ? lang === 'uz'
                        ? 'O‘qilmoqda…'
                        : 'Speaking…'
                      : lang === 'uz'
                        ? 'Tinglash'
                        : 'Listen'}
                  </button>
                )}
              </div>
            ))}

            {liveInputPartial && (
              <div className="flex flex-col items-end">
                <div className="max-w-[88%] rounded-xl px-4 py-3 text-sm bg-blue-500/15 text-blue-100 border border-blue-400/30">
                  {liveInputPartial}
                </div>
              </div>
            )}

            {liveOutputPartial && (
              <div className="flex flex-col items-start">
                <div className="max-w-[88%] rounded-xl px-4 py-3 text-sm bg-white/8 text-slate-100 border border-[#D4AF37]/25">
                  {liveOutputPartial}
                </div>
              </div>
            )}

            {sending && (
              <div className="text-xs text-slate-400">
                {lang === 'uz' ? 'Mentor fikrlamoqda…' : 'Mentor is thinking…'}
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendText();
            }}
            className="pt-4 mt-4 border-t border-white/10 flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={copy.inputPlaceholder}
              className="flex-1 bg-[#070A12]/80 border border-white/15 rounded-lg px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#D4AF37]"
            />
            <button
              type="submit"
              disabled={sending || !input.trim()}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#D4AF37] text-[#070A12] text-sm font-semibold rounded-lg hover:bg-[#E5C158] disabled:opacity-50 transition-colors cursor-pointer shrink-0"
            >
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">{copy.send}</span>
            </button>
          </form>
        </section>
      </div>
    </div>
  );
};
