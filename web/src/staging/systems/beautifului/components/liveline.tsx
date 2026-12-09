import { useState, type CSSProperties } from 'react';
export type LivelinePoint = { time: number; value: number };
export type LivelineSeries = { id: string; label?: string; data: LivelinePoint[]; value: number; color: string };
type Props = { data: LivelinePoint[]; value: number; series?: LivelineSeries[]; color?: string; grid?: boolean; lineWidth?: number; formatValue?: (value: number) => string; padding?: { top: number; right: number; bottom: number; left: number }; theme?: string; scrub?: boolean; fill?: boolean; pulse?: boolean; momentum?: boolean; paused?: boolean; window?: number; cursor?: CSSProperties['cursor'] };
export function Liveline({ data, value, series, color = 'var(--stg-bu-accent)', grid, lineWidth = 2.25, formatValue = String, cursor = 'crosshair' }: Props) {
  const [index, setIndex] = useState<number | null>(null);
  const lines = series ?? [{ id: '主指标', data, value, color }];
  const all = lines.flatMap(line => line.data.map(p => p.value));
  const low = Math.min(...all), high = Math.max(...all);
  const y = (v: number) => 138 - ((v - low) / (high - low || 1)) * 100;
  return <svg viewBox="0 0 500 166" width="100%" height="100%" role="img" aria-label="可拖动擦洗的业务趋势图" style={{ touchAction: 'none', cursor }} onPointerDown={event => { event.currentTarget.setPointerCapture(event.pointerId); const r = event.currentTarget.getBoundingClientRect(); setIndex(Math.round(Math.max(0, Math.min(1, (event.clientX - r.left) / r.width)) * Math.max(0, lines[0].data.length - 1))); }} onPointerMove={event => { const r = event.currentTarget.getBoundingClientRect(); setIndex(Math.round(Math.max(0, Math.min(1, (event.clientX - r.left) / r.width)) * Math.max(0, lines[0].data.length - 1))); }} onPointerLeave={() => setIndex(null)} onPointerCancel={() => setIndex(null)}>
    {grid && [38, 88, 138].map(v => <line key={v} x1="0" x2="500" y1={v} y2={v} stroke="var(--stg-bu-line)" strokeDasharray="3 4" />)}
    {lines.map(line => <polyline key={line.id} points={line.data.map((p, i) => `${i / Math.max(1, line.data.length - 1) * 500},${y(p.value)}`).join(' ')} fill="none" stroke={line.color} strokeWidth={lineWidth} strokeLinejoin="round" />)}
    {index !== null && lines[0].data[index] && <g><line x1={index / Math.max(1, lines[0].data.length - 1) * 500} x2={index / Math.max(1, lines[0].data.length - 1) * 500} y1="22" y2="148" stroke="var(--stg-bu-ink-3)" strokeDasharray="2 3" /><text x="12" y="16" fill="var(--stg-bu-ink)" fontSize="11">{formatValue(lines[0].data[index].value)}</text></g>}
  </svg>;
}
