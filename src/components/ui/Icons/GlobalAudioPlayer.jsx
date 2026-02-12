import React, { useState, useEffect } from "react";
import { Play, Pause, Volume2, X, Copy } from "lucide-react";

export default function GlobalAudioPlayer({
  isPlaying,
  currentVoice,
  audioElement,
  isPaused,
  onStop,
  onPlay,
  onPause,
}) {
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isPlaying || !currentVoice || !audioElement) {
      setCurrentTime(0);
      setDuration(0);
      return;
    }

    const updateTime = () => {
      setCurrentTime(audioElement.currentTime);
      setDuration(audioElement.duration || 0);
    };

    const handleEnded = () => {
      setCurrentTime(0);
      onStop();
    };

    // Initial values
    updateTime();
    setDuration(audioElement.duration || 0);

    // Add event listeners
    audioElement.addEventListener("timeupdate", updateTime);
    audioElement.addEventListener("ended", handleEnded);

    // Update time every 100ms for smoother progress bar
    const interval = setInterval(updateTime, 100);

    return () => {
      audioElement.removeEventListener("timeupdate", updateTime);
      audioElement.removeEventListener("ended", handleEnded);
      clearInterval(interval);
    };
  }, [isPlaying, currentVoice, audioElement, onStop]);

  const formatTime = (seconds) => {
    if (isNaN(seconds)) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const handlePlayPause = () => {
    if (isPaused) {
      onPlay();
    } else {
      onPause();
    }
  };

  const handleStop = () => {
    onStop();
  };

  const getGender = () => {
    const g =
      currentVoice?.gender ||
      currentVoice?.labels?.gender ||
      currentVoice?.Labels?.gender ||
      currentVoice?.voice_gender ||
      currentVoice?.labels?.Gender ||
      "";
    const val = String(g).toLowerCase();
    if (val.includes("female")) return "Female";
    if (val.includes("male")) return "Male";
    return "";
  };

  const handleCopyVoiceId = async () => {
    try {
      const id = currentVoice?.voice_id || "";
      if (!id) return;
      await navigator.clipboard.writeText(String(id));
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch {}
  };

  if (!isPlaying || !currentVoice) {
    return null;
  }

  return (
    <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50 global-audio-player-container">
      <div className="bg-card/95 backdrop-blur-sm border border-border rounded-xl shadow-2xl p-6 w-[700px] max-w-[calc(100vw-2rem)]">
        <div className="flex items-center gap-4">
          {/* Voice Info */}
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <div className="w-12 h-12 bg-gradient-to-br from-accent/20 to-accent/10 rounded-full flex items-center justify-center flex-shrink-0 shadow-lg">
              <Volume2 className="w-6 h-6 text-accent" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-base font-semibold text-foreground truncate">
                {currentVoice.name}
                {(() => {
                  const g = getGender();
                  return g ? ` (${g})` : "";
                })()}
              </div>
              <div className="text-sm text-muted-foreground">Voice Preview</div>
              {currentVoice.voice_id && (
                <div className="text-xs text-muted-foreground/70 font-mono flex items-center gap-2 relative">
                  <span>ID: {currentVoice.voice_id}</span>
                  <button
                    onClick={handleCopyVoiceId}
                    className={`inline-flex items-center p-1 cursor-pointer rounded hover:bg-secondary transition-colors ${
                      copied ? "text-accent" : "text-foreground"
                    }`}
                    title={copied ? "Copied" : "Copy ID"}
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                  {copied && (
                    <span className="absolute -top-6 right-0 bg-green-500 text-white px-2 py-1 rounded text-[16px] shadow">
                      Voice ID copied successfully
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
          {/* Controls */}
          <div className="flex items-center gap-3">
            <button
              onClick={handlePlayPause}
              className="w-12 h-12 rounded-full bg-accent text-accent-foreground hover:bg-accent/90 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center group"
              title={isPaused ? "Resume" : "Pause"}
            >
              {isPaused ? (
                <Play className="w-5 h-5 ml-0.5 group-hover:scale-110 transition-transform cursor-pointer " />
              ) : (
                <Pause className="w-5 h-5 group-hover:scale-110 transition-transform cursor-pointer " />
              )}
            </button>

            <button
              onClick={handleStop}
              className="w-12 h-12 rounded-full bg-red-500/10 text-red-500 hover:bg-red-500/20 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center group"
              title="Stop"
            >
              <X className="w-5 h-5 group-hover:scale-110 transition-transform cursor-pointer" />
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-4">
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <span className="font-mono text-xs min-w-[2.5rem]">
              {formatTime(currentTime)}
            </span>
            <div className="flex-1 bg-secondary/50 rounded-full h-2 shadow-inner">
              <div
                className="bg-gradient-to-r from-accent to-accent/80 h-2 rounded-full transition-all duration-100 shadow-sm"
                style={{
                  width:
                    duration > 0 ? `${(currentTime / duration) * 100}%` : "0%",
                }}
              />
            </div>
            <span className="font-mono text-xs min-w-[2.5rem]">
              {formatTime(duration)}
            </span>
          </div>
        </div>

        {/* Additional Info */}
        {currentVoice.description && (
          <div className="mt-3 text-xs text-muted-foreground/80 italic truncate">
            {currentVoice.description}
          </div>
        )}
      </div>
    </div>
  );
}
