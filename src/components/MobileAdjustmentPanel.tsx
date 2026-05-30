import { useMobileAdjust } from '../context/MobileAdjustContext';
import { Sliders, RotateCcw, Copy, Check, X } from 'lucide-react';
import { useState } from 'react';

export function MobileAdjustmentPanel() {
  const { settings, updateSetting, resetToDefaults, isPanelOpen, setIsPanelOpen } = useMobileAdjust();
  const [copied, setCopied] = useState(false);
  
  // Dragging state
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  const handlePointerDown = (e: React.PointerEvent) => {
    // Prevent dragging when clicking buttons, inputs, etc.
    if ((e.target as HTMLElement).closest('input, button')) return;
    
    setIsDragging(true);
    setDragStart({
      x: e.clientX - position.x,
      y: e.clientY - position.y
    });
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging) return;
    setPosition({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y
    });
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    setIsDragging(false);
  };

  const handleCopy = () => {
    const text = `BOTTLE
S:${settings.bottleScale.toFixed(2)}
X:${settings.bottleX}
Y:${settings.bottleY}

CAP
S:${settings.capScale.toFixed(2)}
X:${settings.capX}
Y:${settings.capY}`;

    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  if (!isPanelOpen) {
    return (
      <button
        onClick={() => setIsPanelOpen(true)}
        className="fixed bottom-6 right-6 z-50 p-4 rounded-full bg-black/60 hover:bg-black/80 backdrop-blur-xl border border-white/20 shadow-2xl text-white pointer-events-auto cursor-pointer hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center"
        aria-label="Open adjustment panel"
      >
        <Sliders size={20} className="animate-pulse" />
      </button>
    );
  }

  return (
    <div
      style={{
        transform: `translate(${position.x}px, ${position.y}px)`,
        touchAction: 'none'
      }}
      className="fixed bottom-6 right-6 z-50 w-[320px] max-w-[calc(100vw-2rem)] p-5 rounded-3xl bg-black/75 backdrop-blur-2xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] text-white pointer-events-auto flex flex-col gap-4 transition-transform duration-75 font-sans"
    >
      {/* Header acting as Drag Handle */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        className={`flex items-center justify-between pb-2 border-b border-white/10 select-none ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        <div className="flex items-center gap-2">
          <Sliders size={18} className="text-violet-400" />
          <span className="font-semibold text-sm tracking-wider uppercase">Mobile View Adjust</span>
        </div>
        <button
          onClick={() => setIsPanelOpen(false)}
          className="p-1 rounded-full hover:bg-white/10 text-white/60 hover:text-white cursor-pointer transition-colors"
        >
          <X size={16} />
        </button>
      </div>

      {/* Sliders Content */}
      <div className="flex flex-col gap-4 max-h-[350px] overflow-y-auto pr-1">
        {/* Bottle Settings */}
        <div className="space-y-3">
          <h4 className="text-[11px] font-bold uppercase tracking-widest text-violet-400 border-b border-violet-500/20 pb-1">Deo Bottle</h4>
          
          {/* Bottle Scale */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs text-white/80 font-mono">
              <span>Scale (S):</span>
              <span className="text-violet-300 font-bold">{settings.bottleScale.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="2.0"
              step="0.01"
              value={settings.bottleScale}
              onChange={(e) => updateSetting('bottleScale', parseFloat(e.target.value))}
              className="w-full h-1 bg-white/15 rounded-lg appearance-none cursor-pointer accent-violet-500"
            />
          </div>

          {/* Bottle X */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs text-white/80 font-mono">
              <span>Position X:</span>
              <span className="text-violet-300 font-bold">{settings.bottleX}px</span>
            </div>
            <input
              type="range"
              min="-100"
              max="100"
              step="1"
              value={settings.bottleX}
              onChange={(e) => updateSetting('bottleX', parseInt(e.target.value))}
              className="w-full h-1 bg-white/15 rounded-lg appearance-none cursor-pointer accent-violet-500"
            />
          </div>

          {/* Bottle Y */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs text-white/80 font-mono">
              <span>Position Y:</span>
              <span className="text-violet-300 font-bold">{settings.bottleY}px</span>
            </div>
            <input
              type="range"
              min="-100"
              max="100"
              step="1"
              value={settings.bottleY}
              onChange={(e) => updateSetting('bottleY', parseInt(e.target.value))}
              className="w-full h-1 bg-white/15 rounded-lg appearance-none cursor-pointer accent-violet-500"
            />
          </div>
        </div>

        {/* Cap Settings */}
        <div className="space-y-3 pt-2">
          <h4 className="text-[11px] font-bold uppercase tracking-widest text-cyan-400 border-b border-cyan-500/20 pb-1">Deo Cap</h4>
          
          {/* Cap Scale */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs text-white/80 font-mono">
              <span>Scale (S):</span>
              <span className="text-cyan-300 font-bold">{settings.capScale.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="2.5"
              step="0.01"
              value={settings.capScale}
              onChange={(e) => updateSetting('capScale', parseFloat(e.target.value))}
              className="w-full h-1 bg-white/15 rounded-lg appearance-none cursor-pointer accent-cyan-400"
            />
          </div>

          {/* Cap X */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs text-white/80 font-mono">
              <span>Position X:</span>
              <span className="text-cyan-300 font-bold">{settings.capX}px</span>
            </div>
            <input
              type="range"
              min="-100"
              max="100"
              step="1"
              value={settings.capX}
              onChange={(e) => updateSetting('capX', parseInt(e.target.value))}
              className="w-full h-1 bg-white/15 rounded-lg appearance-none cursor-pointer accent-cyan-400"
            />
          </div>

          {/* Cap Y */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs text-white/80 font-mono">
              <span>Position Y:</span>
              <span className="text-cyan-300 font-bold">{settings.capY}px</span>
            </div>
            <input
              type="range"
              min="-100"
              max="100"
              step="1"
              value={settings.capY}
              onChange={(e) => updateSetting('capY', parseInt(e.target.value))}
              className="w-full h-1 bg-white/15 rounded-lg appearance-none cursor-pointer accent-cyan-400"
            />
          </div>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex gap-2 pt-2 border-t border-white/10 text-xs">
        <button
          onClick={resetToDefaults}
          className="flex-1 py-2 px-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors flex items-center justify-center gap-1.5 cursor-pointer font-medium"
        >
          <RotateCcw size={13} />
          Reset
        </button>
        <button
          onClick={handleCopy}
          className={`flex-1 py-2 px-3 rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer font-medium ${
            copied ? 'bg-emerald-600 text-white' : 'bg-violet-600 hover:bg-violet-700 text-white'
          }`}
        >
          {copied ? (
            <>
              <Check size={13} />
              Copied!
            </>
          ) : (
            <>
              <Copy size={13} />
              Copy Config
            </>
          )}
        </button>
      </div>
    </div>
  );
}
