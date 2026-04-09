import { useState, useEffect, useRef, useCallback } from 'react';
import { songs, moodLabels } from './data/songs';
import MoodFilter from './components/MoodFilter';
import SearchBox from './components/SearchBox';
import ArtistBanner from './components/ArtistBanner';
import MusicCard from './components/MusicCard';
import PlayerBar from './components/PlayerBar';
import './App.css';

const DURATION = 210;

export default function App() {
  const [mood, setMood]         = useState('all');
  const [query, setQuery]       = useState('');
  const [artist, setArtist]     = useState(null);
  const [likedSet, setLikedSet] = useState(new Set());

  const [currentSong, setCurrentSong] = useState(null);
  const [queue, setQueue]             = useState([]);
  const [queueIdx, setQueueIdx]       = useState(0);
  const [isPlaying, setIsPlaying]     = useState(false);
  const [progress, setProgress]       = useState(0);

  const intervalRef = useRef(null);
  const queueRef    = useRef(queue);
  const idxRef      = useRef(queueIdx);
  useEffect(() => { queueRef.current = queue; },    [queue]);
  useEffect(() => { idxRef.current   = queueIdx; }, [queueIdx]);

  // ── 필터링 ──
  const filtered = (() => {
    let list = [...songs];
    if (mood === 'liked')    list = list.filter(s => likedSet.has(s.id));
    else if (mood !== 'all') list = list.filter(s => s.mood === mood);
    if (artist) list = list.filter(s => s.artist === artist);
    if (query)  list = list.filter(s =>
      s.title.toLowerCase().includes(query.toLowerCase()) ||
      s.artist.toLowerCase().includes(query.toLowerCase())
    );
    return list;
  })();

  // ── 타이머 ──
  const advanceNext = useCallback(() => {
    const q   = queueRef.current;
    const idx = idxRef.current;
    if (!q.length) return;
    const next = (idx + 1) % q.length;
    setQueueIdx(next);
    setCurrentSong(q[next]);
    setProgress(0);
  }, []);

  useEffect(() => {
    clearInterval(intervalRef.current);
    if (!isPlaying) return;
    intervalRef.current = setInterval(() => {
      setProgress(p => {
        if (p + 1 >= DURATION) { advanceNext(); return 0; }
        return p + 1;
      });
    }, 1000);
    return () => clearInterval(intervalRef.current);
  }, [isPlaying, advanceNext]);

  // ── 재생 ──
  function playSong(song, list) {
    const idx = list.findIndex(s => s.id === song.id);
    setCurrentSong(song);
    setQueue(list);
    setQueueIdx(idx);
    setProgress(0);
    setIsPlaying(true);
  }

  function handlePrev() {
    const prev = (queueIdx - 1 + queue.length) % queue.length;
    setQueueIdx(prev);
    setCurrentSong(queue[prev]);
    setProgress(0);
  }

  function handleNext() {
    const next = (queueIdx + 1) % queue.length;
    setQueueIdx(next);
    setCurrentSong(queue[next]);
    setProgress(0);
  }

  // ── 좋아요 ──
  function toggleLike(id) {
    setLikedSet(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  // ── 아티스트 ──
  function showArtist(name) {
    setArtist(name);
    setMood('all');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const resultTitle = artist
    ? `${artist}의 노래`
    : (moodLabels[mood]?.title ?? '추천');

  return (
    <>
      <div className="bg-orb o1" />
      <div className="bg-orb o2" />
      <div className="bg-orb o3" />

      <header className="app-header">
        <h1>🎵 뮤직 바이브</h1>
        <p>지금 기분에 딱 맞는 음악을 찾아보세요</p>
      </header>

      <MoodFilter
        currentMood={mood}
        onChange={m => { setMood(m); setArtist(null); }}
      />

      <SearchBox value={query} onChange={setQuery} />

      {artist && <ArtistBanner artist={artist} onClose={() => setArtist(null)} />}

      <section className="results-section">
        <div className="results-header">
          <h2>{resultTitle}</h2>
          <span className="tag">{filtered.length}곡</span>
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state">
            <span>🎵</span>
            <p>검색 결과가 없어요</p>
          </div>
        ) : (
          <div className="cards-grid">
            {filtered.map((song, i) => (
              <MusicCard
                key={song.id}
                song={song}
                index={i}
                liked={likedSet.has(song.id)}
                onPlay={s => playSong(s, filtered)}
                onLike={toggleLike}
                onArtistClick={showArtist}
              />
            ))}
          </div>
        )}
      </section>

      <PlayerBar
        song={currentSong}
        isPlaying={isPlaying}
        progress={progress}
        duration={DURATION}
        onTogglePlay={() => setIsPlaying(p => !p)}
        onPrev={handlePrev}
        onNext={handleNext}
        onSeek={setProgress}
      />
    </>
  );
}
