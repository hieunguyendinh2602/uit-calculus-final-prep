import React, { useMemo, useState } from 'react';
import { ArrowLeftRight, Compass, Layers } from 'lucide-react';
import { MathBlock } from './MathText';

interface PresetRegion {
  id: string;
  label: string;
  source: string;
  xDomain: [number, number];
  yDomain: [number, number];
  xBounds: [number, number];
  yBounds: [number, number];
  oxFormula: string;
  oyFormula: string;
  oxNote: string;
  oyNote: string;
  yLowerAtX: (x: number) => number;
  yUpperAtX: (x: number) => number;
  xLowerAtY: (y: number) => number;
  xUpperAtY: (y: number) => number;
  formatXSlice: (x: number) => string;
  formatYSlice: (y: number) => string;
  keyPoints: { x: number; y: number; label: string }[];
  polygonPoints: (steps: number) => [number, number][];
}

const PRESETS: PresetRegion[] = [
  {
    id: 'parabola-line',
    label: 'Parabol & Đường thẳng (VD 5.4)',
    source: 'ch5.pdf — Ví dụ 5.4',
    xDomain: [-0.3, 2.5],
    yDomain: [-0.4, 4.5],
    xBounds: [0, 2],
    yBounds: [0, 4],
    oxFormula: '\\int_{0}^{2} dx \\int_{x^2}^{2x} f(x,y)\\,dy',
    oyFormula: '\\int_{0}^{4} dy \\int_{y/2}^{\\sqrt{y}} f(x,y)\\,dx',
    oxNote: 'Dải đứng cắt y = x² (dưới) lên y = 2x (trên).',
    oyNote: 'Dải ngang cắt x = y/2 (trái) sang x = √y (phải).',
    yLowerAtX: (x) => x * x,
    yUpperAtX: (x) => 2 * x,
    xLowerAtY: (y) => y / 2,
    xUpperAtY: (y) => Math.sqrt(y),
    formatXSlice: (x) => `x = ${x.toFixed(2)}: ${(x * x).toFixed(2)} ≤ y ≤ ${(2 * x).toFixed(2)}`,
    formatYSlice: (y) => `y = ${y.toFixed(2)}: ${(y / 2).toFixed(2)} ≤ x ≤ ${Math.sqrt(y).toFixed(2)}`,
    keyPoints: [
      { x: 0, y: 0, label: 'O(0,0)' },
      { x: 2, y: 4, label: 'B(2,4)' },
    ],
    polygonPoints: (steps) => {
      const pts: [number, number][] = [];
      for (let i = 0; i <= steps; i++) {
        const x = (2 * i) / steps;
        pts.push([x, x * x]);
      }
      for (let i = steps; i >= 0; i--) {
        const x = (2 * i) / steps;
        pts.push([x, 2 * x]);
      }
      return pts;
    },
  },
  {
    id: 'ex55',
    label: 'Ghép 2 miền (VD 5.5)',
    source: 'ch5.pdf — Ví dụ 5.5',
    xDomain: [-0.3, 2.3],
    yDomain: [-0.25, 1.3],
    xBounds: [0, 2],
    yBounds: [0, 1],
    oxFormula: '\\int_0^1 dx\\int_0^{x^2} f\\,dy + \\int_1^2 dx\\int_0^{2-x} f\\,dy',
    oyFormula: '\\int_0^1 dy \\int_{\\sqrt{y}}^{2-y} f(x,y)\\,dx',
    oxNote: 'Phải chia 2 miền tại x = 1 vì biên trên đổi từ y = x² sang y = 2 - x.',
    oyNote: 'Chỉ còn 1 tích phân duy nhất! Biên trái luôn là √y, biên phải là 2 - y.',
    yLowerAtX: () => 0,
    yUpperAtX: (x) => (x <= 1 ? x * x : 2 - x),
    xLowerAtY: (y) => Math.sqrt(y),
    xUpperAtY: (y) => 2 - y,
    formatXSlice: (x) =>
      `x = ${x.toFixed(2)}: 0 ≤ y ≤ ${(x <= 1 ? x * x : 2 - x).toFixed(2)} (${x <= 1 ? 'nhánh x²' : 'nhánh 2-x'})`,
    formatYSlice: (y) => `y = ${y.toFixed(2)}: ${Math.sqrt(y).toFixed(2)} ≤ x ≤ ${(2 - y).toFixed(2)}`,
    keyPoints: [
      { x: 0, y: 0, label: 'O(0,0)' },
      { x: 1, y: 1, label: 'A(1,1)' },
      { x: 2, y: 0, label: 'B(2,0)' },
    ],
    polygonPoints: (steps) => {
      const pts: [number, number][] = [[0, 0], [2, 0]];
      for (let i = 0; i <= steps; i++) {
        const x = 2 - i / steps;
        pts.push([x, 2 - x]);
      }
      for (let i = steps; i >= 0; i--) {
        const x = i / steps;
        pts.push([x, x * x]);
      }
      return pts;
    },
  },
  {
    id: 'uit-23-24',
    label: 'Đề UIT HK1 23-24 (Câu 1)',
    source: 'Đề UIT HK1 2023-2024',
    xDomain: [-0.4, 3.4],
    yDomain: [-0.35, 2.4],
    xBounds: [0, 3],
    yBounds: [0, 2],
    oxFormula: '\\int_0^1 dx\\int_0^{2x^2} f\\,dy + \\int_1^3 dx\\int_0^{3-x} f\\,dy',
    oyFormula: '\\int_0^2 dy \\int_{\\sqrt{y/2}}^{3-y} f(x;y)\\,dx',
    oxNote: 'Tách tại x = 1 (nối khít tại điểm (1,2)).',
    oyNote: 'Gộp gọn thành 1 tích phân với y ∈ [0,2], √(y/2) ≤ x ≤ 3-y.',
    yLowerAtX: () => 0,
    yUpperAtX: (x) => (x <= 1 ? 2 * x * x : 3 - x),
    xLowerAtY: (y) => Math.sqrt(y / 2),
    xUpperAtY: (y) => 3 - y,
    formatXSlice: (x) =>
      `x = ${x.toFixed(2)}: 0 ≤ y ≤ ${(x <= 1 ? 2 * x * x : 3 - x).toFixed(2)}`,
    formatYSlice: (y) => `y = ${y.toFixed(2)}: ${Math.sqrt(y / 2).toFixed(2)} ≤ x ≤ ${(3 - y).toFixed(2)}`,
    keyPoints: [
      { x: 0, y: 0, label: 'O(0,0)' },
      { x: 1, y: 2, label: 'I(1,2)' },
      { x: 3, y: 0, label: 'B(3,0)' },
    ],
    polygonPoints: (steps) => {
      const pts: [number, number][] = [[0, 0], [3, 0]];
      for (let i = 0; i <= steps; i++) {
        const x = 3 - (2 * i) / steps;
        pts.push([x, 3 - x]);
      }
      for (let i = steps; i >= 0; i--) {
        const x = i / steps;
        pts.push([x, 2 * x * x]);
      }
      return pts;
    },
  },
  {
    id: 'uit-22-23',
    label: 'Đề UIT HK1 22-23 (Đường tròn lệch)',
    source: 'Đề UIT HK1 2022-2023',
    xDomain: [-0.2, 2.3],
    yDomain: [-0.2, 1.3],
    xBounds: [1, 2],
    yBounds: [0, 1],
    oxFormula: '\\int_1^2 dx \\int_{1-\\sqrt{2x-x^2}}^{x/2} f(x;y)\\,dy',
    oyFormula: '\\int_0^{1/2} dy \\int_1^{1+\\sqrt{2y-y^2}} f\\,dx + \\int_{1/2}^1 dy \\int_{2y}^{1+\\sqrt{2y-y^2}} f\\,dx',
    oxNote: 'Chiếu theo Ox cực gọn (1 tích phân!): dưới là cung tròn y = 1 - √(2x-x²), trên là y = x/2.',
    oyNote: 'Đề bài cho chiếu theo Oy (tách tại y = 1/2): nửa dưới bắt đầu từ x = 1, nửa trên từ x = 2y.',
    yLowerAtX: (x) => 1 - Math.sqrt(Math.max(0, 2 * x - x * x)),
    yUpperAtX: (x) => x / 2,
    xLowerAtY: (y) => (y <= 0.5 ? 1 : 2 * y),
    xUpperAtY: (y) => 1 + Math.sqrt(Math.max(0, 2 * y - y * y)),
    formatXSlice: (x) =>
      `x = ${x.toFixed(2)}: ${(1 - Math.sqrt(Math.max(0, 2 * x - x * x))).toFixed(2)} ≤ y ≤ ${(x / 2).toFixed(2)}`,
    formatYSlice: (y) =>
      `y = ${y.toFixed(2)}: ${(y <= 0.5 ? 1 : 2 * y).toFixed(2)} ≤ x ≤ ${(1 + Math.sqrt(Math.max(0, 2 * y - y * y))).toFixed(2)}`,
    keyPoints: [
      { x: 1, y: 0, label: 'A(1,0)' },
      { x: 1, y: 0.5, label: 'B(1, 0.5)' },
      { x: 2, y: 1, label: 'C(2,1)' },
    ],
    polygonPoints: (steps) => {
      const pts: [number, number][] = [];
      for (let i = 0; i <= steps; i++) {
        const x = 1 + i / steps;
        pts.push([x, 1 - Math.sqrt(Math.max(0, 2 * x - x * x))]);
      }
      pts.push([2, 1]);
      pts.push([1, 0.5]);
      return pts;
    },
  },
];

export const RegionVisualizer: React.FC = () => {
  const [presetId, setPresetId] = useState<string>(PRESETS[0].id);
  const [mode, setMode] = useState<'ox' | 'oy'>('ox');
  const [ratio, setRatio] = useState<number>(0.48);

  const preset = useMemo(
    () => PRESETS.find((p) => p.id === presetId) ?? PRESETS[0],
    [presetId],
  );

  const W = 440;
  const H = 280;
  const PAD = 34;

  const toPxX = (x: number) => {
    const [xMin, xMax] = preset.xDomain;
    return PAD + ((x - xMin) / (xMax - xMin)) * (W - 2 * PAD);
  };
  const toPxY = (y: number) => {
    const [yMin, yMax] = preset.yDomain;
    return H - PAD - ((y - yMin) / (yMax - yMin)) * (H - 2 * PAD);
  };

  const polyPath = useMemo(() => {
    const pts = preset.polygonPoints(48);
    return pts
      .map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${toPxX(x).toFixed(1)} ${toPxY(y).toFixed(1)}`)
      .join(' ') + ' Z';
  }, [preset]);

  const curX = preset.xBounds[0] + ratio * (preset.xBounds[1] - preset.xBounds[0]);
  const curY = preset.yBounds[0] + ratio * (preset.yBounds[1] - preset.yBounds[0]);

  const sliceInfo = useMemo(() => {
    if (mode === 'ox') {
      const y1 = preset.yLowerAtX(curX);
      const y2 = preset.yUpperAtX(curX);
      return {
        x1: toPxX(curX),
        y1: toPxY(y1),
        x2: toPxX(curX),
        y2: toPxY(y2),
        label: preset.formatXSlice(curX),
      };
    } else {
      const x1 = preset.xLowerAtY(curY);
      const x2 = preset.xUpperAtY(curY);
      return {
        x1: toPxX(x1),
        y1: toPxY(curY),
        x2: toPxX(x2),
        y2: toPxY(curY),
        label: preset.formatYSlice(curY),
      };
    }
  }, [mode, curX, curY, preset]);

  const axisOriginX = toPxX(0);
  const axisOriginY = toPxY(0);

  return (
    <section
      aria-label="Công cụ trực quan đổi thứ tự tích phân"
      className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4 sm:p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-3">
        <div className="flex items-center gap-2">
          <Layers className="h-5 w-5 text-[var(--accent)]" />
          <div>
            <h3 className="text-base font-semibold text-[var(--ink-primary)]">
              Minh họa Tương tác: Bật/tắt lớp chiếu Ox ⇄ Oy
            </h3>
            <p className="text-xs text-[var(--ink-muted)]">
              Chọn miền mẫu đề UIT, bấm đổi hướng chiếu và kéo thanh trượt để thấy biên thay đổi
            </p>
          </div>
        </div>
        <div className="inline-flex rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1">
          <button
            type="button"
            onClick={() => setMode('ox')}
            className={`min-h-[38px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              mode === 'ox'
                ? 'bg-[var(--accent)] text-white'
                : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            }`}
          >
            Chiếu theo Ox (dy dx · dải đứng)
          </button>
          <button
            type="button"
            onClick={() => setMode('oy')}
            className={`min-h-[38px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              mode === 'oy'
                ? 'bg-[var(--accent)] text-white'
                : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            }`}
          >
            Chiếu theo Oy (dx dy · dải ngang)
          </button>
        </div>
      </div>

      {/* Preset chips */}
      <div className="mt-3 flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => {
              setPresetId(p.id);
              setRatio(0.48);
            }}
            className={`min-h-[36px] rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
              preset.id === p.id
                ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)]'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* SVG Canvas */}
        <div className="lg:col-span-7 flex flex-col rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="w-full h-auto max-h-[300px]"
            role="img"
            aria-label={`Đồ thị miền lấy tích phân ${preset.label}`}
          >
            {/* Axes */}
            <line
              x1={PAD / 2}
              y1={axisOriginY}
              x2={W - PAD / 2}
              y2={axisOriginY}
              stroke="currentColor"
              className="text-[var(--ink-muted)]"
              strokeWidth="1.2"
            />
            <line
              x1={axisOriginX}
              y1={H - PAD / 2}
              x2={axisOriginX}
              y2={PAD / 2}
              stroke="currentColor"
              className="text-[var(--ink-muted)]"
              strokeWidth="1.2"
            />
            <text x={W - PAD / 2 - 4} y={axisOriginY - 6} fontSize="11" fill="currentColor" className="text-[var(--ink-muted)] font-mono">
              x
            </text>
            <text x={axisOriginX + 6} y={PAD / 2 + 8} fontSize="11" fill="currentColor" className="text-[var(--ink-muted)] font-mono">
              y
            </text>

            {/* Shaded Region R */}
            <path
              d={polyPath}
              fill="rgba(29, 78, 216, 0.16)"
              stroke="#1d4ed8"
              strokeWidth="2"
            />

            {/* Projection Strip */}
            <line
              x1={sliceInfo.x1}
              y1={sliceInfo.y1}
              x2={sliceInfo.x2}
              y2={sliceInfo.y2}
              stroke={mode === 'ox' ? '#047857' : '#be123c'}
              strokeWidth="4"
              strokeLinecap="round"
            />
            <circle cx={sliceInfo.x1} cy={sliceInfo.y1} r="4.5" fill={mode === 'ox' ? '#047857' : '#be123c'} />
            <circle cx={sliceInfo.x2} cy={sliceInfo.y2} r="4.5" fill={mode === 'ox' ? '#047857' : '#be123c'} />

            {/* Key intersection points */}
            {preset.keyPoints.map((pt) => (
              <g key={pt.label}>
                <circle
                  cx={toPxX(pt.x)}
                  cy={toPxY(pt.y)}
                  r="3.5"
                  fill="var(--ink-primary)"
                />
                <text
                  x={toPxX(pt.x) + 6}
                  y={toPxY(pt.y) - 6}
                  fontSize="11"
                  fontWeight="600"
                  fill="currentColor"
                  className="text-[var(--ink-primary)] font-mono"
                >
                  {pt.label}
                </text>
              </g>
            ))}
          </svg>

          {/* Slider */}
          <div className="mt-2 flex flex-col gap-1.5 border-t border-[var(--border-hairline)] pt-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-[var(--ink-secondary)]">
                Kéo dải quét ({mode === 'ox' ? 'dọc theo Ox' : 'ngang theo Oy'}):
              </span>
              <span className="font-mono font-medium text-[var(--ink-primary)]">{sliceInfo.label}</span>
            </div>
            <input
              type="range"
              min={0.04}
              max={0.96}
              step={0.01}
              value={ratio}
              onChange={(e) => setRatio(parseFloat(e.target.value))}
              aria-label="Kéo vị trí dải chiếu trên miền tích phân"
              className="w-full accent-[var(--accent)] cursor-pointer"
            />
          </div>
        </div>

        {/* Formula comparison panel */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-3">
          <div
            className={`rounded-lg border p-3.5 transition-colors ${
              mode === 'ox'
                ? 'border-[var(--emerald)] bg-[var(--emerald-soft)]'
                : 'border-[var(--border-hairline)] bg-[var(--bg-surface)]'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[var(--ink-primary)]">
                Thứ tự dy dx (Chiếu lên Ox)
              </span>
              {mode === 'ox' && (
                <span className="rounded bg-[var(--emerald)] px-2 py-0.5 text-[11px] font-medium text-white">
                  Đang xem
                </span>
              )}
            </div>
            <MathBlock tex={preset.oxFormula} display />
            <p className="text-xs text-[var(--ink-secondary)]">{preset.oxNote}</p>
          </div>

          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => setMode((m) => (m === 'ox' ? 'oy' : 'ox'))}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 py-1 text-xs font-medium text-[var(--accent)] hover:bg-[var(--accent-soft)]"
            >
              <ArrowLeftRight className="h-3.5 w-3.5" />
              Đảo hướng chiếu nhanh
            </button>
          </div>

          <div
            className={`rounded-lg border p-3.5 transition-colors ${
              mode === 'oy'
                ? 'border-[var(--rose)] bg-[var(--rose-soft)]'
                : 'border-[var(--border-hairline)] bg-[var(--bg-surface)]'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[var(--ink-primary)]">
                Thứ tự dx dy (Chiếu lên Oy)
              </span>
              {mode === 'oy' && (
                <span className="rounded bg-[var(--rose)] px-2 py-0.5 text-[11px] font-medium text-white">
                  Đang xem
                </span>
              )}
            </div>
            <MathBlock tex={preset.oyFormula} display />
            <p className="text-xs text-[var(--ink-secondary)]">{preset.oyNote}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export const Coord3DDiagram: React.FC = () => {
  return (
    <section
      aria-label="Sơ đồ phân biệt Tọa độ Trụ và Tọa độ Cầu"
      className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4 sm:p-5"
    >
      <div className="flex items-center gap-2 border-b border-[var(--border-hairline)] pb-3">
        <Compass className="h-5 w-5 text-[var(--accent)]" />
        <div>
          <h3 className="text-base font-semibold text-[var(--ink-primary)]">
            So sánh trực quan: Tọa độ Trụ (r, φ, z) vs Tọa độ Cầu (ρ, θ, φ)
          </h3>
          <p className="text-xs text-[var(--ink-muted)]">
            Theo đúng quy ước ký hiệu của TS. Phùng Minh Đức (ch5.pdf tr. 47–51)
          </p>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
        {/* Cylindrical SVG */}
        <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-semibold text-[var(--ink-primary)]">Tọa độ Trụ</span>
            <span className="font-mono text-xs font-semibold text-[var(--accent)]">|J| = r</span>
          </div>
          <svg viewBox="0 0 280 180" className="w-full h-auto max-h-[190px]" role="img" aria-label="Hệ tọa độ trụ">
            {/* Axes */}
            <line x1="120" y1="120" x2="120" y2="18" stroke="currentColor" className="text-[var(--ink-muted)]" strokeWidth="1.3" />
            <line x1="120" y1="120" x2="245" y2="120" stroke="currentColor" className="text-[var(--ink-muted)]" strokeWidth="1.3" />
            <line x1="120" y1="120" x2="55" y2="165" stroke="currentColor" className="text-[var(--ink-muted)]" strokeWidth="1.3" />
            <text x="125" y="24" fontSize="11" fill="currentColor" className="font-mono text-[var(--ink-muted)]">z</text>
            <text x="242" y="114" fontSize="11" fill="currentColor" className="font-mono text-[var(--ink-muted)]">y</text>
            <text x="46" y="168" fontSize="11" fill="currentColor" className="font-mono text-[var(--ink-muted)]">x</text>

            {/* Projection P' */}
            <line x1="120" y1="120" x2="185" y2="145" stroke="#1d4ed8" strokeWidth="2" />
            <line x1="185" y1="145" x2="185" y2="62" stroke="#047857" strokeWidth="2" strokeDasharray="4 3" />
            <circle cx="185" cy="145" r="3.5" fill="#1d4ed8" />
            <circle cx="185" cy="62" r="4.5" fill="#047857" />

            {/* Angle phi */}
            <path d="M 98 135 A 28 28 0 0 0 144 130" fill="none" stroke="#b45309" strokeWidth="1.8" />
            <text x="115" y="148" fontSize="11" fill="#b45309" className="font-mono font-semibold">φ</text>
            <text x="148" y="128" fontSize="11" fill="#1d4ed8" className="font-mono font-semibold">r</text>
            <text x="192" y="106" fontSize="11" fill="#047857" className="font-mono font-semibold">z</text>
            <text x="192" y="60" fontSize="11" fill="currentColor" className="font-mono text-[var(--ink-primary)]">P(x,y,z)</text>
            <text x="192" y="152" fontSize="11" fill="currentColor" className="font-mono text-[var(--ink-muted)]">P&apos;(x,y,0)</text>
          </svg>
          <p className="mt-2 text-xs text-[var(--ink-secondary)]">
            Chiếu thẳng xuống $Oxy$ được bán kính $r$ và góc $\\phi$. Chiều cao giữ nguyên là $z$.
          </p>
        </div>

        {/* Spherical SVG */}
        <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-semibold text-[var(--ink-primary)]">Tọa độ Cầu</span>
            <span className="font-mono text-xs font-semibold text-[var(--accent)]">|J| = ρ² sin θ</span>
          </div>
          <svg viewBox="0 0 280 180" className="w-full h-auto max-h-[190px]" role="img" aria-label="Hệ tọa độ cầu">
            {/* Axes */}
            <line x1="120" y1="120" x2="120" y2="18" stroke="currentColor" className="text-[var(--ink-muted)]" strokeWidth="1.3" />
            <line x1="120" y1="120" x2="245" y2="120" stroke="currentColor" className="text-[var(--ink-muted)]" strokeWidth="1.3" />
            <line x1="120" y1="120" x2="55" y2="165" stroke="currentColor" className="text-[var(--ink-muted)]" strokeWidth="1.3" />
            <text x="125" y="24" fontSize="11" fill="currentColor" className="font-mono text-[var(--ink-muted)]">z</text>
            <text x="242" y="114" fontSize="11" fill="currentColor" className="font-mono text-[var(--ink-muted)]">y</text>
            <text x="46" y="168" fontSize="11" fill="currentColor" className="font-mono text-[var(--ink-muted)]">x</text>

            {/* OP vector */}
            <line x1="120" y1="120" x2="185" y2="62" stroke="#be123c" strokeWidth="2.2" />
            <line x1="120" y1="120" x2="185" y2="145" stroke="#1d4ed8" strokeWidth="1.4" strokeDasharray="3 3" />
            <line x1="185" y1="145" x2="185" y2="62" stroke="currentColor" className="text-[var(--ink-muted)]" strokeWidth="1.2" strokeDasharray="3 3" />
            <circle cx="185" cy="62" r="4.5" fill="#be123c" />

            {/* Angle theta from Oz+ */}
            <path d="M 120 75 A 45 45 0 0 1 153 91" fill="none" stroke="#be123c" strokeWidth="1.8" />
            <text x="135" y="72" fontSize="11" fill="#be123c" className="font-mono font-semibold">θ</text>

            {/* Angle phi */}
            <path d="M 98 135 A 28 28 0 0 0 144 130" fill="none" stroke="#b45309" strokeWidth="1.8" />
            <text x="115" y="148" fontSize="11" fill="#b45309" className="font-mono font-semibold">φ</text>

            <text x="155" y="84" fontSize="11" fill="#be123c" className="font-mono font-semibold">ρ</text>
            <text x="192" y="60" fontSize="11" fill="currentColor" className="font-mono text-[var(--ink-primary)]">P(x,y,z)</text>
          </svg>
          <p className="mt-2 text-xs text-[var(--ink-secondary)]">
            <strong className="text-[var(--rose)]">θ ∈ [0, π]</strong> đo từ trục <strong>Oz⁺</strong> đi xuống;{' '}
            <strong className="text-[var(--amber)]">φ ∈ [0, 2π]</strong> quay trên mặt Oxy; ρ = |OP|.
          </p>
        </div>
      </div>
    </section>
  );
};
