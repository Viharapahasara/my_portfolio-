import React, {useEffect, useRef, useState} from 'react';
import {Check, Plus, RotateCcw, Sparkles} from 'lucide-react';
import type {ProjectItem} from '../data/portfolioData';

/**
 * Interactive preview inside the Notes Sphere card:
 * Lets visitors switch between Hive Boxes (Notes vs To-Dos) and check off a task.
 */
export function NotesSpherePreview() {
  const [tab, setTab] = useState<'notes' | 'todos'>('notes');
  const [todos, setTodos] = useState([
    {id: 1, text: 'Sync Hive local box schema', done: true},
    {id: 2, text: 'Build offline search filter', done: false},
    {id: 3, text: 'Push release to GitHub', done: false},
  ]);

  const toggleTodo = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setTodos((prev) => prev.map((t) => (t.id === id ? {...t, done: !t.done} : t)));
  };

  return (
    <div className="w-full rounded-2xl bg-[#111114] border border-white/10 p-4 text-left shadow-inner">
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="text-xs font-mono text-[#FF5722]">Hive Box · Offline Storage</span>
        <div className="flex items-center gap-1 rounded-lg bg-white/5 p-0.5">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setTab('notes');
            }}
            className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap ${
              tab === 'notes' ? 'bg-[#FF5722] text-white' : 'text-zinc-400 hover:text-white'
            }`}
          >
            Notes (2)
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setTab('todos');
            }}
            className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap ${
              tab === 'todos' ? 'bg-[#FF5722] text-white' : 'text-zinc-400 hover:text-white'
            }`}
          >
            To-Dos
          </button>
        </div>
      </div>

      {tab === 'notes' ? (
        <div className="grid grid-cols-2 gap-2.5">
          <div className="rounded-xl bg-[#19191E] border border-white/8 p-3">
            <p className="text-xs font-semibold text-white mb-1">Flutter Architecture</p>
            <p className="text-[11px] text-zinc-400 leading-relaxed">
              Hive adapters persist local notes with zero network wait.
            </p>
          </div>
          <div className="rounded-xl bg-[#19191E] border border-white/8 p-3">
            <p className="text-xs font-semibold text-white mb-1">A/L Physics Revision</p>
            <p className="text-[11px] text-zinc-400 leading-relaxed">
              Mechanics & wave optics formula summary deck.
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-1.5">
          {todos.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={(e) => toggleTodo(item.id, e)}
              className="w-full flex items-center gap-2.5 rounded-lg bg-[#19191E] border border-white/8 px-3 py-2 text-left hover:border-[#FF5722]/40 transition-colors"
            >
              <span
                className={`w-4 h-4 rounded flex items-center justify-center shrink-0 border ${
                  item.done ? 'bg-[#FF5722] border-[#FF5722] text-white' : 'border-zinc-600'
                }`}
              >
                {item.done && <Check className="w-3 h-3" />}
              </span>
              <span className={`text-xs ${item.done ? 'line-through text-zinc-500' : 'text-zinc-200'}`}>
                {item.text}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/**
 * Interactive preview inside the Expenz card:
 * Displays visual spending analytics bars with period switching.
 */
export function ExpenzPreview() {
  const [period, setPeriod] = useState<'week' | 'month'>('week');
  const bars =
    period === 'week'
      ? [
          {label: 'Mon', pct: 48, amount: '1.2k'},
          {label: 'Tue', pct: 76, amount: '2.4k'},
          {label: 'Wed', pct: 35, amount: '0.9k'},
          {label: 'Thu', pct: 90, amount: '3.1k'},
          {label: 'Fri', pct: 62, amount: '1.8k'},
        ]
      : [
          {label: 'Food', pct: 68, amount: '14k'},
          {label: 'Tech', pct: 84, amount: '18k'},
          {label: 'Transit', pct: 42, amount: '8k'},
          {label: 'Books', pct: 55, amount: '11k'},
          {label: 'Save', pct: 74, amount: '16k'},
        ];

  return (
    <div className="w-full rounded-2xl bg-[#111114] border border-white/10 p-4 text-left">
      <div className="flex items-center justify-between mb-3">
        <div>
          <p className="text-[11px] font-mono text-zinc-400">Spending Analytics</p>
          <p className="text-sm font-semibold text-white tabular-nums">
            {period === 'week' ? 'LKR 9,400' : 'LKR 67,000'}
          </p>
        </div>
        <div className="flex items-center gap-1 rounded-lg bg-white/5 p-0.5">
          {(['week', 'month'] as const).map((p) => (
            <button
              key={p}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setPeriod(p);
              }}
              className={`px-2.5 py-1 text-[11px] font-medium rounded-md capitalize transition-colors whitespace-nowrap ${
                period === p ? 'bg-[#FF5722] text-white' : 'text-zinc-400 hover:text-white'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-5 gap-2 items-end h-20 pt-2">
        {bars.map((bar) => (
          <div key={bar.label} className="flex flex-col items-center gap-1 h-full justify-end">
            <div className="w-full flex-1 flex items-end">
              <div
                className="h-full w-full origin-bottom rounded-t-md bg-gradient-to-t from-[#EA580C] to-[#FB923C] transition-transform duration-250 ease-out"
                style={{transform: `scaleY(${bar.pct / 100})`}}
              />
            </div>
            <span className="text-[10px] font-mono text-zinc-400">{bar.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Interactive Google Anti-Gravity physics sandbox inspired by MacGra Advertising.
 */
interface PhysicsTile {
  id: number;
  label: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  angle: number;
  va: number;
  accent: boolean;
}

export function AntiGravitySandbox() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [gravityEnabled, setGravityEnabled] = useState(false);
  const [tiles, setTiles] = useState<PhysicsTile[]>([
    {id: 1, label: 'MacGra Studio', x: 18, y: 20, vx: 0, vy: 0, w: 132, h: 42, angle: -2, va: 0, accent: true},
    {id: 2, label: 'HTML5 / CSS3', x: 168, y: 24, vx: 0, vy: 0, w: 118, h: 42, angle: 2, va: 0, accent: false},
    {id: 3, label: 'Python Auto-Sync', x: 56, y: 80, vx: 0, vy: 0, w: 148, h: 42, angle: 1, va: 0, accent: false},
    {id: 4, label: 'Anti-Gravity JS', x: 220, y: 78, vx: 0, vy: 0, w: 134, h: 42, angle: -3, va: 0, accent: true},
  ]);

  useEffect(() => {
    if (!gravityEnabled) return;

    let rafId = 0;
    const step = () => {
      const box = containerRef.current;
      const maxW = box ? box.clientWidth : 380;
      const maxH = box ? box.clientHeight : 180;
      let anyMoving = false;

      setTiles((prev) =>
        prev.map((tile) => {
          let {x, y, vx, vy, angle, va} = tile;
          vy += 0.42; // gravity acceleration
          vx *= 0.992;
          x += vx;
          y += vy;
          angle += va;

          if (y + tile.h >= maxH - 8) {
            y = maxH - 8 - tile.h;
            vy = -Math.abs(vy) * 0.62;
            vx *= 0.92;
            va *= 0.85;
            if (Math.abs(vy) < 0.7) vy = 0;
            if (Math.abs(vx) < 0.05) vx = 0;
            if (Math.abs(va) < 0.05) va = 0;
          }
          if (x <= 8) {
            x = 8;
            vx = Math.abs(vx) * 0.75;
          } else if (x + tile.w >= maxW - 8) {
            x = maxW - 8 - tile.w;
            vx = -Math.abs(vx) * 0.75;
          }

          const onFloor = y + tile.h >= maxH - 8.5;
          if (!onFloor || vy !== 0 || Math.abs(vx) > 0.05 || Math.abs(va) > 0.05) {
            anyMoving = true;
          }

          return {...tile, x, y, vx, vy, angle, va};
        }),
      );

      if (anyMoving) {
        rafId = requestAnimationFrame(step);
      } else {
        setGravityEnabled(false);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [gravityEnabled]);

  const dropAll = () => {
    setTiles((prev) =>
      prev.map((t, i) => ({
        ...t,
        vx: (i % 2 === 0 ? 1 : -1) * (1.8 + i * 0.6),
        vy: -2.2 - i * 0.4,
        va: (i % 2 === 0 ? 1 : -1) * 1.4,
      })),
    );
    setGravityEnabled(true);
  };

  const resetAll = () => {
    setGravityEnabled(false);
    setTiles([
      {id: 1, label: 'MacGra Studio', x: 18, y: 20, vx: 0, vy: 0, w: 132, h: 42, angle: -2, va: 0, accent: true},
      {id: 2, label: 'HTML5 / CSS3', x: 168, y: 24, vx: 0, vy: 0, w: 118, h: 42, angle: 2, va: 0, accent: false},
      {id: 3, label: 'Python Auto-Sync', x: 56, y: 80, vx: 0, vy: 0, w: 148, h: 42, angle: 1, va: 0, accent: false},
      {id: 4, label: 'Anti-Gravity JS', x: 220, y: 78, vx: 0, vy: 0, w: 134, h: 42, angle: -3, va: 0, accent: true},
    ]);
  };

  const bounceTile = (id: number) => {
    setGravityEnabled(true);
    setTiles((prev) =>
      prev.map((t) =>
        t.id === id
          ? {
              ...t,
              vy: -9,
              vx: (Math.random() - 0.5) * 8,
              va: (Math.random() - 0.5) * 4,
            }
          : t,
      ),
    );
  };

  return (
    <div className="w-full rounded-2xl bg-[#111114] border border-white/10 p-4">
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="text-xs font-mono text-[#FF5722]">Interactive Physics Demo</span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={dropAll}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FF5722] text-white text-xs font-medium hover:bg-[#e64a19] transition-colors whitespace-nowrap"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Trigger Gravity
          </button>
          <button
            type="button"
            onClick={resetAll}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/8 text-zinc-300 text-xs font-medium hover:bg-white/15 transition-colors whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
      </div>

      <div
        ref={containerRef}
        className="relative w-full h-44 rounded-xl bg-[#09090B] border border-white/8 overflow-hidden select-none"
      >
        {tiles.map((tile) => (
          <button
            key={tile.id}
            type="button"
            onClick={() => bounceTile(tile.id)}
            style={{
              transform: `translate3d(${tile.x}px, ${tile.y}px, 0) rotate(${tile.angle}deg)`,
              width: `${tile.w}px`,
              height: `${tile.h}px`,
            }}
            className={`absolute top-0 left-0 rounded-xl px-3 flex items-center justify-center text-xs font-semibold border cursor-pointer transition-colors ${
              tile.accent
                ? 'bg-[#FF5722]/20 border-[#FF5722]/60 text-white hover:bg-[#FF5722]/30'
                : 'bg-[#1B1B20] border-white/15 text-zinc-200 hover:border-white/30'
            }`}
          >
            {tile.label}
          </button>
        ))}
        <span className="absolute bottom-2 right-3 text-[11px] font-mono text-zinc-500 pointer-events-none">
          Click any tile to bounce
        </span>
      </div>
    </div>
  );
}

/**
 * Interactive Python ML Pipeline preview for the ML & Data section
 */
export function MlPipelinePreview({type}: {type: ProjectItem['visualType']}) {
  const [step, setStep] = useState(0);
  const stages =
    type === 'ml-preprocess'
      ? [
          {label: 'Raw CSV', code: 'df = pd.read_csv("dataset.csv")  # 1,240 rows, 14 nulls'},
          {label: 'Impute', code: 'SimpleImputer(strategy="median").fit_transform(X)'},
          {label: 'Clean NumPy', code: 'np.isnan(X_clean).sum()  # -> 0 missing values'},
        ]
      : [
          {label: 'Encode', code: 'OneHotEncoder(drop="first").fit_transform(X_cat)'},
          {label: 'Split', code: 'train_test_split(X, y, test_size=0.2, stratify=y)'},
          {label: 'Scale', code: 'StandardScaler().fit_transform(X_train)'},
        ];

  return (
    <div className="w-full rounded-2xl bg-[#111114] border border-white/10 p-4 text-left">
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="text-xs font-mono text-[#FF5722]">Colab Notebook Stage</span>
        <div className="flex items-center gap-1">
          {stages.map((s, idx) => (
            <button
              key={s.label}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setStep(idx);
              }}
              className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap ${
                step === idx ? 'bg-[#FF5722] text-white' : 'bg-white/5 text-zinc-400 hover:text-white'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>
      <div className="rounded-xl bg-[#09090B] border border-white/8 p-3 font-mono text-xs text-zinc-200 overflow-x-auto">
        <code>{stages[step].code}</code>
      </div>
    </div>
  );
}

export function PythonSyncPreview() {
  const [indexed, setIndexed] = useState(false);

  return (
    <div className="w-full rounded-2xl bg-[#111114] border border-white/10 p-4 text-left">
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="text-xs font-mono text-[#FF5722]">Python Asset Indexer</span>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setIndexed((v) => !v);
          }}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#FF5722] text-white text-[11px] font-medium hover:bg-[#e64a19] transition-colors whitespace-nowrap"
        >
          <Plus className="w-3 h-3" />
          {indexed ? 'Synced 24 Files' : 'Run Sync Script'}
        </button>
      </div>
      <div className="rounded-xl bg-[#09090B] border border-white/8 p-3 font-mono text-xs text-zinc-300 space-y-1">
        <p>$ python sync_assets.py --target ./gallery</p>
        <p className={indexed ? 'text-emerald-400' : 'text-zinc-500'}>
          {indexed
            ? '✓ Indexed 24 images -> manifest.json updated'
            : 'Ready to scan directory & synchronize manifest.json'}
        </p>
      </div>
    </div>
  );
}

export function UiUxMobilePreview() {
  const [mode, setMode] = useState<'wireframe' | 'ui'>('ui');

  return (
    <div className="w-full rounded-2xl bg-[#111114] border border-white/10 p-4 text-left">
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="text-xs font-mono text-[#FF5722]">Mobile Screen Architecture</span>
        <div className="flex items-center gap-1 rounded-lg bg-white/5 p-0.5">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setMode('wireframe');
            }}
            className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap ${
              mode === 'wireframe' ? 'bg-[#FF5722] text-white' : 'text-zinc-400 hover:text-white'
            }`}
          >
            Wireframe
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setMode('ui');
            }}
            className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap ${
              mode === 'ui' ? 'bg-[#FF5722] text-white' : 'text-zinc-400 hover:text-white'
            }`}
          >
            Final UI
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {['Home Feed', 'Quick Add', 'Analytics'].map((screen, idx) => (
          <div
            key={screen}
            className={`rounded-xl border p-2.5 transition-colors ${
              mode === 'wireframe'
                ? 'border-dashed border-zinc-600 bg-[#0D0D10]'
                : 'border-[#FF5722]/35 bg-gradient-to-b from-[#1E1918] to-[#131317]'
            }`}
          >
            <div
              className={`h-1.5 w-10 rounded-full mb-2 ${
                mode === 'wireframe' ? 'bg-zinc-700' : 'bg-[#FF5722]'
              }`}
            />
            <div
              className={`h-8 rounded-lg mb-1.5 ${
                mode === 'wireframe'
                  ? 'border border-dashed border-zinc-700 bg-transparent'
                  : idx === 1
                    ? 'bg-[#FF5722]/25 border border-[#FF5722]/40'
                    : 'bg-white/6 border border-white/10'
              }`}
            />
            <p className="text-[10px] font-medium text-zinc-300 truncate">{screen}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function UiUxTokenPreview() {
  const [preset, setPreset] = useState<'orange' | 'amber' | 'slate'>('orange');
  const presets = {
    orange: {label: 'Burnt Orange', hex: '#F26522', ring: 'border-[#F26522]/50', pill: 'bg-[#F26522]'},
    amber: {label: 'Warm Amber', hex: '#FB923C', ring: 'border-[#FB923C]/50', pill: 'bg-[#FB923C]'},
    slate: {label: 'Obsidian', hex: '#E4E4E7', ring: 'border-white/30', pill: 'bg-zinc-200 text-[#0D0D0D]'},
  };
  const current = presets[preset];

  return (
    <div className="w-full rounded-2xl bg-[#111114] border border-white/10 p-4 text-left">
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="text-xs font-mono text-[#FF5722]">Design System Tokens</span>
        <div className="flex items-center gap-1">
          {(Object.keys(presets) as Array<'orange' | 'amber' | 'slate'>).map((key) => (
            <button
              key={key}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setPreset(key);
              }}
              className={`px-2 py-1 text-[10px] font-medium rounded-md transition-colors whitespace-nowrap ${
                preset === key ? 'bg-[#FF5722] text-white' : 'bg-white/5 text-zinc-400 hover:text-white'
              }`}
            >
              {presets[key].label}
            </button>
          ))}
        </div>
      </div>

      <div className={`rounded-xl border ${current.ring} bg-[#09090B] p-3 flex items-center justify-between gap-3`}>
        <div>
          <p className="text-xs font-semibold text-white">Glass Card · 16px Radius</p>
          <p className="text-[11px] font-mono text-zinc-400 mt-0.5">Accent {current.hex} · Blur 20px</p>
        </div>
        <span className={`rounded-full px-3 py-1 text-[11px] font-bold text-white shrink-0 ${current.pill}`}>
          Action CTA
        </span>
      </div>
    </div>
  );
}
