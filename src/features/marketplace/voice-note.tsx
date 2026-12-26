import { useEffect, useRef, useState } from "react";
import { Mic, Square, Loader2, Check, Trash2, Wrench } from "lucide-react";

export type VoiceTranscriptionResult = {
  transcript: string;
  recommendedService: string;
  recommendedUrgency: string;
  summary: string;
};

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === "string" ? reader.result : "";
      const comma = result.indexOf(",");
      resolve(comma >= 0 ? result.slice(comma + 1) : result);
    };
    reader.onerror = () => reject(new Error("Could not read recorded audio."));
    reader.readAsDataURL(blob);
  });
}

function formatTimer(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

export function VoiceNoteRecorder({
  onTranscribed,
  onApplyRecommendation,
  availableMechanicsCount,
}: {
  onTranscribed: (transcript: string) => void;
  onApplyRecommendation: (service: string, urgency: string) => void;
  availableMechanicsCount: number;
}) {
  const [recording, setRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [mimeType, setMimeType] = useState("audio/webm");
  const [transcribing, setTranscribing] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<VoiceTranscriptionResult | null>(null);

  const recorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<number | null>(null);
  const audioUrlRef = useRef<string | null>(null);

  useEffect(() => {
    audioUrlRef.current = audioUrl;
  }, [audioUrl]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
      if (recorderRef.current && recorderRef.current.state !== "inactive") {
        recorderRef.current.stop();
      }
      streamRef.current?.getTracks().forEach((t) => t.stop());
      if (audioUrlRef.current) URL.revokeObjectURL(audioUrlRef.current);
    };
  }, []);

  async function transcribeBlob(blob: Blob, mime: string) {
    setTranscribing(true);
    setError("");
    try {
      const audioBase64 = await blobToBase64(blob);
      const res = await fetch("/api/transcribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ audioBase64, mimeType: mime }),
      });
      const data = (await res.json()) as VoiceTranscriptionResult & { error?: string };
      if (!res.ok) {
        setError(data.error ?? "Unable to transcribe your voice note.");
        return;
      }
      setResult(data);
      onTranscribed(data.transcript);
    } catch {
      setError("Network error while transcribing voice note. Please try again.");
    } finally {
      setTranscribing(false);
    }
  }

  async function startRecording() {
    setError("");
    setResult(null);
    if (
      typeof navigator === "undefined" ||
      !navigator.mediaDevices?.getUserMedia ||
      typeof MediaRecorder === "undefined"
    ) {
      setError("Voice recording is not supported in this browser. Please type your problem below.");
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const preferred = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4", "audio/ogg"];
      const supported = preferred.find((m) => MediaRecorder.isTypeSupported(m));
      const recorder = supported
        ? new MediaRecorder(stream, { mimeType: supported })
        : new MediaRecorder(stream);

      chunksRef.current = [];
      recorderRef.current = recorder;
      const chosenMime = recorder.mimeType || supported || "audio/webm";
      setMimeType(chosenMime);

      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunksRef.current.push(ev.data);
      };

      recorder.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
        if (timerRef.current !== null) {
          window.clearInterval(timerRef.current);
          timerRef.current = null;
        }
        const blob = new Blob(chunksRef.current, { type: chosenMime });
        if (blob.size < 256) {
          setError("Recording was too short. Please try again.");
          return;
        }
        if (audioUrlRef.current) URL.revokeObjectURL(audioUrlRef.current);
        const url = URL.createObjectURL(blob);
        setAudioUrl(url);
        setAudioBlob(blob);
        void transcribeBlob(blob, chosenMime);
      };

      recorder.start();
      setSeconds(0);
      setRecording(true);
      timerRef.current = window.setInterval(() => {
        setSeconds((s) => {
          if (s + 1 >= 120) {
            recorder.stop();
            setRecording(false);
            return 120;
          }
          return s + 1;
        });
      }, 1000);
    } catch (err) {
      setRecording(false);
      setError(
        err instanceof DOMException && err.name === "NotAllowedError"
          ? "Microphone access was denied. Allow microphone permission to send a voice note."
          : "Unable to start voice recording.",
      );
    }
  }

  function stopRecording() {
    if (recorderRef.current && recorderRef.current.state !== "inactive") {
      recorderRef.current.stop();
    }
    setRecording(false);
  }

  function clearRecording() {
    if (audioUrlRef.current) URL.revokeObjectURL(audioUrlRef.current);
    setAudioUrl(null);
    setAudioBlob(null);
    setResult(null);
    setError("");
    setSeconds(0);
  }

  return (
    <div className="voice-note-box">
      <div className="voice-note-head">
        <div>
          <strong className="voice-note-title">Describe by voice note</strong>
          <p className="voice-note-sub">
            Record the noise, warning light, or breakdown — we transcribe it and match the right
            mechanic service.
          </p>
        </div>
        <div className="voice-note-controls">
          {!recording ? (
            <button
              type="button"
              className="btn secondary map-btn"
              disabled={transcribing}
              onClick={startRecording}
            >
              <Mic size={15} aria-hidden="true" />
              {audioBlob ? "Record again" : "Record voice note"}
            </button>
          ) : (
            <button type="button" className="btn map-btn voice-stop-btn" onClick={stopRecording}>
              <Square size={13} aria-hidden="true" />
              Stop &amp; transcribe ({formatTimer(seconds)})
            </button>
          )}
        </div>
      </div>

      {transcribing && (
        <div className="voice-note-status" role="status">
          <Loader2 size={15} className="spin" aria-hidden="true" />
          <span>Transcribing voice note and matching mechanic service...</span>
        </div>
      )}

      {error && (
        <p className="vin-error" role="alert">
          {error}
        </p>
      )}

      {audioUrl && !recording && (
        <div className="voice-note-player">
          <audio controls src={audioUrl} preload="metadata" />
          <div className="voice-note-player-actions">
            {audioBlob && !transcribing && (
              <button
                type="button"
                className="btn ghost map-btn"
                onClick={() => void transcribeBlob(audioBlob, mimeType)}
              >
                Transcribe again
              </button>
            )}
            <button type="button" className="btn ghost map-btn" onClick={clearRecording}>
              <Trash2 size={14} aria-hidden="true" />
              Remove
            </button>
          </div>
        </div>
      )}

      {result && !transcribing && (
        <div className="voice-match-card">
          <div className="voice-match-copy">
            <span className="voice-match-kicker">
              <Wrench size={13} aria-hidden="true" />
              Recommended match
            </span>
            <p className="voice-match-service">
              {result.recommendedService}
              <span aria-hidden="true"> · </span>
              <span>{result.recommendedUrgency}</span>
            </p>
            {result.summary && <p className="voice-match-summary">{result.summary}</p>}
            <p className="voice-match-avail">
              {availableMechanicsCount > 0
                ? `${availableMechanicsCount} ${availableMechanicsCount === 1 ? "mechanic" : "mechanics"} currently available`
                : "Request will be queued for the next available mechanic"}
            </p>
          </div>
          <button
            type="button"
            className="btn map-btn"
            onClick={() =>
              onApplyRecommendation(result.recommendedService, result.recommendedUrgency)
            }
          >
            <Check size={14} aria-hidden="true" />
            Use match
          </button>
        </div>
      )}
    </div>
  );
}
