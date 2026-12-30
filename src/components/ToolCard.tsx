import type { ElementType, MouseEvent } from 'react';
import type { ToolDefinition } from '../types/tools.ts';
import { STATUS_DESCRIPTIONS } from '../types/tools.ts';
import { useState } from 'react';
import {
  Sparkles,
  BrainCircuit,
  FileText,
  Code,
  Languages,
  Image as ImageIcon,
  Type,
  FileCode,
  CaseSensitive,
  Binary,
  Hash,
  Barcode,
  ArrowUpRight,
  Zap,
  Check,
} from 'lucide-react';

interface ToolCardProps {
  key?: string;
  tool: ToolDefinition;
  onSelect: (tool: ToolDefinition) => void;
  isActive?: boolean;
}

const ICON_MAP: Record<string, ElementType> = {
  Sparkles,
  BrainCircuit,
  FileText,
  Code,
  Languages,
  Image: ImageIcon,
  Type,
  FileCode,
  CaseSensitive,
  Binary,
  Hash,
  Barcode,
  Check,
};

export function ToolCard({ tool, onSelect, isActive }: ToolCardProps) {
  const IconComp = ICON_MAP[tool.icon] || Sparkles;
  const [ripples, setRipples] = useState<{ x: number, y: number, id: number }[]>([]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'A':
        return 'border-[#5B3B91] text-[#A78BFA] bg-[#2A1A4A]';
      case 'F':
        return 'border-[#265D46] text-[#39D98A] bg-[#163628]';
      default:
        return 'border-[#3D276A] text-[#BEB3D1] bg-[#180F2E]';
    }
  };

  const handleClick = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const newRipple = { x, y, id: Date.now() };
    setRipples(prev => [...prev, newRipple]);

    setTimeout(() => {
      setRipples(prev => prev.filter(r => r.id !== newRipple.id));
    }, 600);

    /* Call onSelect after a tiny delay for ripple effect */
    setTimeout(() => onSelect(tool), 200);
  };

  return (
    <div
      id={`tool-card-${tool.id}`}
      onClick={handleClick}
      className={`group relative p-5 rounded-2xl border transition-all duration-300 cursor-pointer flex flex-col justify-between overflow-hidden hover:-translate-y-1 active:translate-y-0 active:scale-[0.98] ${isActive ? 'border-[#7e56c9] bg-[#2A1A4A] shadow-[0_8px_30px_rgba(91,59,145,0.4)]' : 'border-[#5B3B91] bg-gradient-to-br from-[#21163D] to-[#2A1A4A] hover:border-[#7e56c9] hover:shadow-[0_8px_30px_rgba(91,59,145,0.25)]'}`}
    >
      <div className={`absolute inset-0 transition-opacity duration-300 pointer-events-none ${isActive ? 'bg-transparent' : 'bg-gradient-to-br from-[rgba(139,92,246,0.15)] to-transparent opacity-0 group-hover:opacity-100'}`}></div>

      {ripples.map(r => (
        <span
          key={r.id}
          className="ripple"
          style={{ left: r.x, top: r.y, backgroundColor: isActive ? 'rgba(255, 255, 255, 0.3)' : 'rgba(139, 92, 246, 0.15)' }}
        ></span>
      ))}

      <div className="relative z-10">
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 pointer-events-none group-hover:scale-110 group-hover:shadow-[0_0_15px_rgba(139,92,246,0.4)] ${isActive ? 'bg-[#5B3B91] border border-[#7e56c9] text-white' : 'bg-[#180F2E] border border-[#3D276A] text-[#A78BFA] group-hover:text-white group-hover:border-[#5B3B91]'}`}>
            <IconComp className="w-5 h-5" />
          </div>
          <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md border pointer-events-none ${
            isActive
              ? 'bg-white/20 border-white/30 text-white'
              : getStatusColor(tool.status)
          }`}>
            Status {tool.status}
          </span>
        </div>

        <div className="space-y-1.5 pointer-events-none">
          <div className="flex items-center gap-2">
            <h3 className={`text-sm font-bold transition-colors ${isActive ? 'text-white' : 'text-white group-hover:text-[#A78BFA]'}`}>
              {tool.name}
            </h3>
            {tool.featured && (
              <span className={`text-[9px] uppercase font-bold px-1.5 py-0.5 border rounded-md ${
                isActive
                  ? 'border-white/40 bg-white/20 text-white'
                  : 'border-[#39D98A] bg-[#39D98A]/10 text-[#1B4D3E]'
              }`}>
                Live
              </span>
            )}
          </div>
          <p className={`text-xs line-clamp-2 leading-relaxed ${isActive ? 'text-white/80' : 'text-[#D8D0E8]'}`}>
            {tool.description}
          </p>
        </div>
      </div>

      <div className={`relative z-10 mt-5 pt-4 border-t flex items-center justify-between text-xs pointer-events-none ${isActive ? 'border-[#5B3B91] text-[#D8D0E8]' : 'border-[#3D276A] text-[#BEB3D1]'}`}>
        <span className="truncate max-w-[150px] font-medium">
          {tool.currentApi}
        </span>
        <span className={`inline-flex items-center gap-1 font-bold transition-colors group-hover:translate-x-1 ${isActive ? 'text-white' : 'text-[#A78BFA] group-hover:text-white'}`}>
          <span>{tool.status === 'A' || tool.status === 'F' ? 'Launch' : 'Inspect'}</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </span>
      </div>
    </div>
  );
}
