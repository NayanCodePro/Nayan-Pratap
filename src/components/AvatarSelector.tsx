import { motion } from 'motion/react';
import { AVATARS } from '../constants';
import { AvatarId } from '../types';
import { cn } from '../lib/utils';
import * as Icons from 'lucide-react';

interface AvatarSelectorProps {
  selectedId: AvatarId;
  onSelect: (id: AvatarId) => void;
}

export function AvatarSelector({ selectedId, onSelect }: AvatarSelectorProps) {
  return (
    <div className="flex flex-col gap-4 p-6 bg-black/40 backdrop-blur-xl border-r border-white/10 w-full max-w-xs h-full">
      <div className="flex items-center gap-2 mb-4">
        <Icons.UserCircle className="w-5 h-5 text-cyan-400" />
        <h2 className="text-sm font-mono uppercase tracking-widest text-white/80">Persona Engine</h2>
      </div>

      <div className="flex-1 overflow-y-auto space-y-3 pr-2 scrollbar-hide">
        {AVATARS.map((avatar) => {
          const Icon = (Icons as any)[avatar.icon] || Icons.Bot;
          const isSelected = selectedId === avatar.id;

          return (
            <motion.button
              key={avatar.id}
              whileHover={{ x: 5 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelect(avatar.id)}
              className={cn(
                "w-full flex items-start gap-3 p-3 rounded-xl border transition-all text-left group",
                isSelected
                  ? "bg-cyan-500/20 border-cyan-500/50 text-cyan-50"
                  : "bg-white/5 border-white/10 text-white/60 hover:bg-white/10 hover:border-white/20"
              )}
            >
              <div className={cn(
                "w-10 h-10 rounded-lg flex items-center justify-center shrink-0 border transition-colors",
                isSelected ? "bg-cyan-500/30 border-cyan-500/40" : "bg-white/5 border-white/10 group-hover:border-white/30"
              )}>
                <Icon className={cn("w-5 h-5", isSelected ? "text-cyan-400" : "text-white/40")} />
              </div>
              <div className="flex flex-col">
                <span className={cn("text-sm font-medium", isSelected ? "text-white" : "text-white/80")}>
                  {avatar.name}
                </span>
                <span className="text-[10px] opacity-60 line-clamp-2 mt-0.5 leading-tight">
                  {avatar.description}
                </span>
              </div>
            </motion.button>
          );
        })}
      </div>

      <div className="mt-auto pt-4 border-t border-white/10">
        <div className="p-3 bg-cyan-500/10 rounded-xl border border-cyan-500/20">
          <div className="flex items-center gap-2 mb-1">
            <Icons.Globe className="w-3 h-3 text-cyan-400" />
            <span className="text-[10px] font-mono uppercase text-cyan-400">Multilingual Fluidity</span>
          </div>
          <p className="text-[10px] text-white/50 leading-tight">
            Seamlessly transition between Hindi, Bhojpuri, English, Japanese, and Urdu.
          </p>
        </div>
      </div>
    </div>
  );
}
