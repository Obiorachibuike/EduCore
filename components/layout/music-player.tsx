"use client";

import * as React from "react";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";

const AMBIENT_TRACK = "/audio/ambient.mp3";

export function MusicPlayer() {
  const [playing, setPlaying] = React.useState(false);
  const [muted, setMuted] = React.useState(false);
  const [volume, setVolume] = React.useState([0.3]);
  const audioRef = React.useRef<HTMLAudioElement | null>(null);

  React.useEffect(() => {
    const saved = localStorage.getItem("educore-music");
    if (saved) {
      const prefs = JSON.parse(saved);
      setVolume(prefs.volume ?? [0.3]);
      setMuted(prefs.muted ?? false);
    }
  }, []);

  const savePrefs = (v: number[], m: boolean) => {
    localStorage.setItem("educore-music", JSON.stringify({ volume: v, muted: m }));
  };

  const togglePlay = async () => {
    if (!audioRef.current) {
      audioRef.current = new Audio(AMBIENT_TRACK);
      audioRef.current.loop = true;
      audioRef.current.volume = volume[0];
    }
    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      try {
        await audioRef.current.play();
        setPlaying(true);
      } catch {
        // Autoplay blocked
      }
    }
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !muted;
      setMuted(!muted);
      savePrefs(volume, !muted);
    }
  };

  const onVolumeChange = (v: number[]) => {
    setVolume(v);
    if (audioRef.current) audioRef.current.volume = v[0];
    savePrefs(v, muted);
  };

  return (
    <div className="flex items-center gap-2">
      <Button variant="ghost" size="icon" onClick={togglePlay} aria-label={playing ? "Pause music" : "Play music"}>
        {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
      </Button>
      <Button variant="ghost" size="icon" onClick={toggleMute} aria-label={muted ? "Unmute" : "Mute"}>
        {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
      </Button>
      <Slider value={volume} onValueChange={onVolumeChange} max={1} step={0.01} className="w-20" aria-label="Volume" />
    </div>
  );
}
