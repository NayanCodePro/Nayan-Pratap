import { motion } from 'motion/react';
import { cn } from '../lib/utils';

interface AvatarOrbProps {
  sentiment: string;
  isTyping: boolean;
}

const SENTIMENT_COLORS: Record<string, string> = {
  Joy: 'from-yellow-400 to-orange-500',
  Sadness: 'from-blue-400 to-indigo-600',
  Anger: 'from-red-500 to-rose-700',
  Neutral: 'from-cyan-400 to-blue-500',
  Fear: 'from-purple-500 to-indigo-900',
  Surprise: 'from-pink-400 to-rose-500',
};

export function AvatarOrb({ sentiment, isTyping }: AvatarOrbProps) {
  const colorClass = SENTIMENT_COLORS[sentiment] || SENTIMENT_COLORS.Neutral;

  return (
    <div className="relative flex items-center justify-center w-64 h-64">
      {/* Background Glow */}
      <motion.div
        animate={{
          scale: isTyping ? [1, 1.2, 1] : [1, 1.1, 1],
          opacity: isTyping ? [0.4, 0.6, 0.4] : [0.2, 0.3, 0.2],
        }}
        transition={{
          duration: isTyping ? 1.5 : 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className={cn(
          "absolute inset-0 rounded-full blur-3xl bg-gradient-to-tr",
          colorClass
        )}
      />

      {/* Core Orb */}
      <motion.div
        animate={{
          scale: isTyping ? [1, 1.05, 1] : [1, 1.02, 1],
          rotate: [0, 360],
        }}
        transition={{
          scale: { duration: 2, repeat: Infinity, ease: "easeInOut" },
          rotate: { duration: 20, repeat: Infinity, ease: "linear" },
        }}
        className={cn(
          "relative w-48 h-48 rounded-full bg-gradient-to-tr shadow-2xl flex items-center justify-center overflow-hidden border border-white/20",
          colorClass
        )}
      >
        {/* Inner Swirls */}
        <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-from)_0%,_transparent_70%)]" />
        <motion.div
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 5, repeat: Infinity }}
          className="absolute w-full h-full bg-white/10 blur-xl rounded-full"
        />
      </motion.div>

      {/* Status Ring */}
      <svg className="absolute inset-0 w-full h-full -rotate-90">
        <motion.circle
          cx="128"
          cy="128"
          r="110"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeDasharray="10 20"
          className="text-white/10"
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        />
      </svg>
    </div>
  );
}
