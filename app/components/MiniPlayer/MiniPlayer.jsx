"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useDragControls } from "motion/react";
import { Play, Pause, Volume1, Volume2, X } from "lucide-react";
import ElasticSlider from "../ElasticSlider";

export default function MiniPlayer({ track, onClose }) {
  const audioRef = useRef(null);
  const constraintsRef = useRef(null);
  const dragControls = useDragControls();
  const [isPlaying, setIsPlaying] = useState(false);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.8);

  useEffect(() => {
    if (!track?.audio) return;

    const audio = new Audio(track.audio);
    audio.volume = volume;
    audioRef.current = audio;

    audio.addEventListener("loadedmetadata", () => setDuration(audio.duration));
    audio.addEventListener("timeupdate", () => {
      setPosition(audio.currentTime / (audio.duration || 1));
    });
    audio.addEventListener("play", () => setIsPlaying(true));
    audio.addEventListener("pause", () => setIsPlaying(false));
    audio.addEventListener("ended", () => setIsPlaying(false));

    audio.play().catch(() => {});
    setPosition(0);

    return () => {
      audio.pause();
      audio.src = "";
    };
  }, [track?.audio]);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    isPlaying ? audio.pause() : audio.play();
  };

  const handleSeek = (e) => {
    const audio = audioRef.current;
    if (!audio || !duration) return;
    const val = parseFloat(e.target.value);
    audio.currentTime = val * duration;
    setPosition(val);
  };

  const formatTime = (ratio) => {
    const s = Math.floor(ratio * duration);
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  };

  return (
    <>
      <div ref={constraintsRef} className="fixed inset-0 pointer-events-none z-40" />

      <AnimatePresence>
        {track && (
          <motion.div
            drag
            dragControls={dragControls}
            dragListener={false}
            dragConstraints={constraintsRef}
            dragElastic={0.08}
            dragMomentum={false}
            initial={{ y: 140, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 140, opacity: 0 }}
            transition={{ type: "spring", damping: 28, stiffness: 220 }}
            className="fixed bottom-6 right-6 z-50 bg-white/90 backdrop-blur-xl border border-stone-200/60 rounded-2xl select-none"
            style={{ width: 340 }}
          >
            <div
              className="px-4 pt-3 pb-3 cursor-grab active:cursor-grabbing"
              onPointerDown={(e) => dragControls.start(e)}
            >
              <div className="flex justify-center mb-3">
                <div className="w-8 h-1 bg-stone-200 rounded-full" />
              </div>

              <div className="flex items-center gap-3">
                <img
                  src={track.image}
                  alt={track.name}
                  className="w-12 h-12 rounded-xl object-cover bg-stone-100 shrink-0 pointer-events-none"
                />
                <div className="min-w-0 flex-1 pointer-events-none">
                  <p className="font-semibold text-stone-900 truncate text-sm leading-tight">
                    {track.name}
                  </p>
                  <p className="text-stone-400 text-xs truncate mt-0.5">
                    {track.by.join(", ")}
                  </p>
                </div>
                <button
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={onClose}
                  className="text-stone-300 hover:text-stone-600 transition-colors shrink-0 p-1"
                >
                  <X size={15} />
                </button>
              </div>
            </div>

            <div className="px-4 pb-4">
              <div className="mb-3">
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.001}
                  value={position}
                  onChange={handleSeek}
                  className="w-full h-1 accent-stone-900 cursor-pointer overflow-visible"
                />
                <div className="flex justify-between text-stone-400 text-[10px] mt-1">
                  <span>{formatTime(position)}</span>
                  <span>{formatTime(1)}</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <button
                  onClick={togglePlay}
                  className="w-10 h-10 bg-stone-900 rounded-full flex items-center justify-center text-white hover:bg-stone-700 active:scale-95 transition-all"
                >
                  {isPlaying
                    ? <Pause size={15} fill="white" />
                    : <Play size={15} fill="white" className="ml-0.5" />
                  }
                </button>

                <ElasticSlider
                  leftIcon={<Volume1 size={13} />}
                  rightIcon={<Volume2 size={13} />}
                  startingValue={0}
                  defaultValue={Math.round(volume * 100)}
                  maxValue={100}
                  isStepped={false}
                  onChange={(val) => setVolume(val / 100)}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}