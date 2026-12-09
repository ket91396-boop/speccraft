import { useEffect, useRef, useState } from 'react';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';
import './TimeVideo.css';
export function RelativeTimeDemo() {
  const [seconds, setSeconds] = useState(125), [open, setOpen] = useState(false), [clock, setClock] = useState(true), [copied, setCopied] = useState('');
  useEffect(() => { if (!clock) return; const timer = setInterval(() => setSeconds(v => v + 1), 1000); return () => clearInterval(timer); }, [clock]);
  const relative = seconds < 60 ? `${seconds}s ago` : seconds < 3600 ? `${Math.floor(seconds / 60)}m ago` : `${Math.floor(seconds / 3600)}h ago`;
  const event = new Date(Date.now() - seconds * 1000);
  return <section className="stg-geist-native"><h3>Relative Time Card</h3><p>Last deployed <span className="stg-geist-relative-anchor"><button aria-expanded={open} onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)} onFocus={() => setOpen(true)} onBlur={() => setOpen(false)} onClick={() => setOpen(!open)}>{relative}</button>{open && <div className="stg-geist-time-card" role="tooltip"><small>DEPLOYMENT TIME</small><strong>{event.toLocaleString('zh-CN', { timeZone: 'Asia/Shanghai' })}</strong><dl><dt>UTC</dt><dd>{event.toISOString()}</dd><dt>Elapsed</dt><dd>{seconds}s</dd></dl></div>}</span></p><div className="stg-geist-native-actions"><button aria-pressed={clock} onClick={() => setClock(!clock)}>{clock ? 'Pause clock' : 'Resume clock'}</button><button onClick={() => setSeconds(0)}>Reset elapsed</button><button onClick={async () => { try { await navigator.clipboard.writeText(event.toISOString()); setCopied('Timestamp copied'); } catch { setCopied('Copy failed'); } }}>Copy ISO time</button></div><p role="status">{copied}</p></section>;
}
export function VideoDemo() {
  const canvas = useRef<HTMLCanvasElement>(null), video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false), [muted, setMuted] = useState(true), [status, setStatus] = useState('画布渲染流运行正常。');
  useEffect(() => {
    const element = canvas.current, player = video.current;
    const ctx = element?.getContext('2d');
    if (!element || !ctx || !player) return;
    if (typeof element.captureStream !== 'function') { setStatus('当前浏览器不支持 Canvas captureStream，可查看静态帧。'); return; }
    let frame = 0;
    const draw = (now: number) => {
      const phase = now / 1800;
      ctx.fillStyle = '#0a0a0a'; ctx.fillRect(0, 0, 640, 360);
      ctx.strokeStyle = '#222'; ctx.lineWidth = 1;
      for (let x = 0; x < 640; x += 40) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 360); ctx.stroke(); }
      for (let y = 0; y < 360; y += 40) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(640, y); ctx.stroke(); }
      ctx.fillStyle = '#ededed'; ctx.font = '24px monospace'; ctx.fillText('CUSTOMER INSIGHTS', 40, 64);
      ctx.font = '11px monospace'; ctx.fillStyle = '#888'; ctx.fillText('LOCAL CANVAS VIDEO / LIVE PREVIEW', 40, 88);
      ctx.beginPath(); ctx.moveTo(40, 280);
      for (let x = 0; x < 560; x++) ctx.lineTo(40 + x, 230 - Math.sin(x / 70 + phase) * 35 - x / 9);
      ctx.strokeStyle = '#ededed'; ctx.lineWidth = 2; ctx.stroke();
      frame = requestAnimationFrame(draw);
    };
    draw(performance.now());
    const stream = element.captureStream(24); player.srcObject = stream;
    return () => { cancelAnimationFrame(frame); stream.getTracks().forEach(track => track.stop()); player.srcObject = null; };
  }, []);
  const toggle = async () => { const player = video.current; if (!player) return; if (playing) { player.pause(); setPlaying(false); } else { try { await player.play(); setPlaying(true); } catch { setStatus('播放被浏览器阻止，请再次点击播放。'); } } };
  return <section className="stg-geist-native"><h3>Video</h3><canvas ref={canvas} width="640" height="360" hidden /><div className="stg-geist-video-frame"><video ref={video} muted={muted} playsInline onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} aria-label="客户洞察本地趋势视频" /><button className="stg-geist-video-play" aria-label={playing ? 'Pause video' : 'Play video'} onClick={toggle}>{playing ? <Pause size={26} /> : <Play size={26} />}</button><footer><button aria-label={playing ? 'Pause video' : 'Play video'} onClick={toggle}>{playing ? <Pause size={14} /> : <Play size={14} />}</button><code>LIVE / LOCAL</code><button aria-label={muted ? 'Unmute' : 'Mute'} onClick={() => setMuted(!muted)}>{muted ? <VolumeX size={14} /> : <Volume2 size={14} />}</button></footer></div><p role="status">{status}</p></section>;
}
