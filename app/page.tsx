
"use client"

import { useState, useRef, useEffect } from "react";
import { 
  Play, Pause, SkipBack, SkipForward, Volume2, Clock, 
  Shuffle, Repeat, Repeat1, Zap, Music
} from "lucide-react";

interface Track {
  id: number;
  title: string;
  artist: string;
  url: string;
  duration?: number;
}

type RepeatMode = "none" | "all" | "one";

export default function AudioPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  
  // Playlist
  const [tracks] = useState<Track[]>([
    { id: 1, title: "Música 1", artist: "Artista A", url: "/audio1.mp3" },
    { id: 2, title: "Música 2", artist: "Artista B", url: "/audio2.mp3" },
    { id: 3, title: "Música 3", artist: "Artista C", url: "/audio1.mp3" },
    { id: 4, title: "Música 4", artist: "Artista D", url: "/audio2.mp3" },
  ]);

  // Estados
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const [isLoading, setIsLoading] = useState(false);
  const [isShuffle, setIsShuffle] = useState(false);
  const [repeatMode, setRepeatMode] = useState<RepeatMode>("none");
  const [visualizerBars, setVisualizerBars] = useState(Array(12).fill(0));

  const currentTrack = tracks[currentTrackIndex];

  // Atualiza o volume do áudio
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  // Atualiza o tempo atual da música
  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  // Atualiza a duração da música
  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
      setIsLoading(false);
    }
  };

  // Passa para a próxima música quando a atual termina
  const handleEnded = () => {
    if (repeatMode === "one") {
      // Repete a música atual
      if (audioRef.current) {
        audioRef.current.currentTime = 0;
        audioRef.current.play();
      }
    } else {
      // Próxima música
      skipForward();
    }
  };

  // Play/Pause
  const togglePlayPause = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  // Próxima música
  const skipForward = () => {
    let nextIndex;
    if (isShuffle) {
      nextIndex = Math.floor(Math.random() * tracks.length);
    } else {
      nextIndex = (currentTrackIndex + 1) % tracks.length;
    }
    setCurrentTrackIndex(nextIndex);
    setCurrentTime(0);
    setIsPlaying(true);
  };

  // Música anterior
  const skipBackward = () => {
    const prevIndex = currentTrackIndex === 0 ? tracks.length - 1 : currentTrackIndex - 1;
    setCurrentTrackIndex(prevIndex);
    setCurrentTime(0);
    setIsPlaying(true);
  };

  // Avança 10 segundos
  const skipForwardTime = () => {
    if (audioRef.current) {
      const newTime = Math.min(currentTime + 10, duration);
      audioRef.current.currentTime = newTime;
      setCurrentTime(newTime);
    }
  };

  // Retrocede 10 segundos
  const skipBackwardTime = () => {
    if (audioRef.current) {
      const newTime = Math.max(currentTime - 10, 0);
      audioRef.current.currentTime = newTime;
      setCurrentTime(newTime);
    }
  };

  // Muda a posição da música através da barra de progresso
  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = parseFloat(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = newTime;
      setCurrentTime(newTime);
    }
  };

  // Seleciona uma música da playlist
  const playTrack = (index: number) => {
    setCurrentTrackIndex(index);
    setCurrentTime(0);
    setIsLoading(true);
    setIsPlaying(true);
  };

  // Alterna modo de repetição
  const toggleRepeatMode = () => {
    const modes: RepeatMode[] = ["none", "all", "one"];
    const currentIndex = modes.indexOf(repeatMode);
    const nextMode = modes[(currentIndex + 1) % modes.length];
    setRepeatMode(nextMode);
  };

  // Animar visualizador
  useEffect(() => {
    if (!isPlaying) {
      setVisualizerBars(Array(12).fill(0));
      return;
    }

    const interval = setInterval(() => {
      setVisualizerBars(Array(12).fill(0).map(() => Math.random() * 100));
    }, 100);

    return () => clearInterval(interval);
  }, [isPlaying]);

  // Formata o tempo em minutos:segundos
  const formatTime = (time: number) => {
    if (isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Player Principal */}
        <div className="bg-gray-900 rounded-2xl shadow-2xl overflow-hidden border border-purple-500/30">
          
          {/* Cabeçalho */}
          <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-6 text-center">
            <h1 className="text-3xl font-bold text-white mb-2">🎵 Audio Player</h1>
            <p className="text-purple-100">Seu reprodutor de música</p>
          </div>

          {/* Faixa Atual */}
          <div className="p-8 bg-gray-800/50">
            <div className="bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl p-6 mb-6 text-center shadow-lg">
              {/* Visualizador */}
              <div className="flex items-end justify-center gap-1 h-12 mb-4">
                {visualizerBars.map((height, i) => (
                  <div
                    key={i}
                    className="w-1 bg-white/80 rounded-full transition-all duration-100"
                    style={{
                      height: `${Math.min(height, 100)}%`,
                      minHeight: isPlaying ? "4px" : "2px"
                    }}
                  />
                ))}
              </div>
              <div className="text-5xl mb-4">
                {isPlaying ? "🎵" : "🎶"}
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">{currentTrack.title}</h2>
              <p className="text-purple-100 text-lg">{currentTrack.artist}</p>
            </div>

            {/* Barra de Progresso */}
            <div className="mb-6">
              <input
                type="range"
                min="0"
                max={duration || 0}
                value={currentTime}
                onChange={handleProgressChange}
                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-purple-500"
              />
              <div className="flex justify-between mt-2 text-sm text-purple-300">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>

            {/* Controles Principais */}
            <div className="flex items-center justify-center gap-4 mb-6">
              {/* Voltar 10s */}
              <button
                onClick={skipBackwardTime}
                className="p-2 bg-blue-600 hover:bg-blue-700 rounded-full transition transform hover:scale-110"
                title="Voltar 10 segundos"
              >
                <Clock className="w-5 h-5 text-white" />
              </button>

              {/* Música Anterior */}
              <button
                onClick={skipBackward}
                className="p-3 bg-gray-700 hover:bg-gray-600 rounded-full transition transform hover:scale-110"
                title="Música anterior"
              >
                <SkipBack className="w-6 h-6 text-white" />
              </button>

              {/* Play/Pause */}
              <button
                onClick={togglePlayPause}
                disabled={isLoading}
                className="p-4 bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 rounded-full transition transform hover:scale-110 disabled:opacity-50"
              >
                {isPlaying && !isLoading ? (
                  <Pause className="w-8 h-8 text-white" />
                ) : (
                  <Play className="w-8 h-8 text-white" />
                )}
              </button>

              {/* Próxima Música */}
              <button
                onClick={skipForward}
                className="p-3 bg-gray-700 hover:bg-gray-600 rounded-full transition transform hover:scale-110"
                title="Próxima música"
              >
                <SkipForward className="w-6 h-6 text-white" />
              </button>

              {/* Avançar 10s */}
              <button
                onClick={skipForwardTime}
                className="p-2 bg-blue-600 hover:bg-blue-700 rounded-full transition transform hover:scale-110"
                title="Avançar 10 segundos"
              >
                <Clock className="w-5 h-5 text-white rotate-180" />
              </button>
            </div>

            {/* Controle de Volume */}
            <div className="bg-gray-700 rounded-lg p-4 mb-6">
              <div className="flex items-center gap-3">
                <Volume2 className="w-5 h-5 text-purple-400" />
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={volume}
                  onChange={(e) => setVolume(parseFloat(e.target.value))}
                  className="flex-1 h-2 bg-gray-600 rounded-lg appearance-none cursor-pointer accent-purple-500"
                />
                <span className="text-sm text-purple-300 w-8">{Math.round(volume * 100)}%</span>
              </div>
            </div>

            {/* Controles Secundários */}
            <div className="flex gap-3 justify-center">
              {/* Shuffle */}
              <button
                onClick={() => setIsShuffle(!isShuffle)}
                className={`flex-1 p-3 rounded-lg transition flex items-center justify-center gap-2 ${
                  isShuffle
                    ? "bg-green-600 hover:bg-green-700 text-white"
                    : "bg-gray-700 hover:bg-gray-600 text-gray-200"
                }`}
                title="Aleatório"
              >
                <Shuffle className="w-4 h-4" />
                <span className="text-xs font-semibold">ALEATÓRIO</span>
              </button>

              {/* Repeat */}
              <button
                onClick={toggleRepeatMode}
                className={`flex-1 p-3 rounded-lg transition flex items-center justify-center gap-2 ${
                  repeatMode === "none"
                    ? "bg-gray-700 hover:bg-gray-600 text-gray-200"
                    : "bg-blue-600 hover:bg-blue-700 text-white"
                }`}
                title="Modo de repetição"
              >
                {repeatMode === "one" ? (
                  <Repeat1 className="w-4 h-4" />
                ) : (
                  <Repeat className="w-4 h-4" />
                )}
                <span className="text-xs font-semibold">
                  {repeatMode === "none" ? "REPETIR" : repeatMode === "one" ? "UMA VEZ" : "TUDO"}
                </span>
              </button>
            </div>
          </div>

          {/* Elemento de Áudio Hidden */}
          <audio
            ref={audioRef}
            key={currentTrack.id}
            onTimeUpdate={handleTimeUpdate}
            onLoadedMetadata={handleLoadedMetadata}
            onEnded={handleEnded}
            src={currentTrack.url}
            autoPlay={isPlaying}
          />

          {/* Playlist */}
          <div className="bg-gray-800 p-6 max-h-72 overflow-y-auto">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Music className="w-5 h-5 text-purple-400" />
              Playlist ({tracks.length})
            </h3>
            <div className="space-y-2">
              {tracks.map((track, index) => (
                <button
                  key={track.id}
                  onClick={() => playTrack(index)}
                  className={`w-full p-4 rounded-lg text-left transition transform hover:scale-105 ${
                    currentTrackIndex === index
                      ? "bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg scale-105 border-l-4 border-yellow-400"
                      : "bg-gray-700 text-gray-200 hover:bg-gray-600"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="text-2xl">
                      {currentTrackIndex === index && isPlaying && (
                        <span className="animate-bounce">▶️</span>
                      )}
                      {currentTrackIndex === index && !isPlaying && (
                        <span>⏸️</span>
                      )}
                      {currentTrackIndex !== index && (
                        <span>{index + 1}</span>
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold">{track.title}</p>
                      <p className="text-sm opacity-75">{track.artist}</p>
                    </div>
                    {currentTrackIndex === index && (
                      <Zap className="w-4 h-4 text-yellow-400 animate-pulse" />
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className="bg-gray-900 border-t border-gray-700 p-4 text-center text-sm text-gray-400">
            <div className="flex items-center justify-center gap-2">
              {isPlaying ? (
                <>
                  <span className="animate-pulse">●</span>
                  <span>🎵 Tocando...</span>
                </>
              ) : (
                <>
                  <span>⏸️ Pausado</span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Info Box */}
        <div className="mt-8 max-w-md mx-auto bg-gray-900/50 rounded-lg p-6 border border-purple-500/30 text-white text-sm">
          <h3 className="font-bold mb-3 flex items-center gap-2">
            <Zap className="w-4 h-4 text-yellow-400" /> Funcionalidades
          </h3>
          <ul className="space-y-2 text-gray-300">
            <li>✓ <span className="text-purple-300">Play/Pause</span> - Iniciar ou pausar a música</li>
            <li>✓ <span className="text-purple-300">Avançar/Retroceder</span> - Próxima ou música anterior</li>
            <li>✓ <span className="text-purple-300">±10 segundos</span> - Avançar ou retroceder na música</li>
            <li>✓ <span className="text-purple-300">Barra de Progresso</span> - Clicar para ir para qualquer tempo</li>
            <li>✓ <span className="text-purple-300">Volume</span> - Controlar de 0% a 100%</li>
            <li>✓ <span className="text-purple-300">Aleatório</span> - Reproduzir músicas em ordem aleatória</li>
            <li>✓ <span className="text-purple-300">Repetição</span> - Repetir tudo ou uma música</li>
            <li>✓ <span className="text-purple-300">Visualizador</span> - Animação de áudio em tempo real</li>
            <li>✓ <span className="text-purple-300">Playlist Interativa</span> - Clique para selecionar músicas</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
