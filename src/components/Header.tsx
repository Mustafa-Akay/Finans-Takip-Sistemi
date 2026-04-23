'use client';

import { motion } from 'framer-motion';
import { TrendingUp, Shield, Zap } from 'lucide-react';

// ─── Keyframe injection (pulsing dot + shimmer) ───────────────────────────────
const STYLE_ID = 'finansal-takip-header-kf';
const KEYFRAMES = `
@keyframes ft-pulse-ring {
  0%   { transform: scale(1);   opacity: 0.8; }
  70%  { transform: scale(2.2); opacity: 0;   }
  100% { transform: scale(2.2); opacity: 0;   }
}
@keyframes ft-pulse-dot {
  0%, 100% { opacity: 1; }
  50%       { opacity: 0.55; }
}
@keyframes ft-shimmer {
  0%   { background-position: -400% center; }
  100% { background-position:  400% center; }
}
@keyframes ft-float-icon {
  0%, 100% { transform: translateY(0px);  }
  50%       { transform: translateY(-3px); }
}
@keyframes ft-glow-breathe {
  0%, 100% { box-shadow: 0 0 18px 4px rgba(99,102,241,0.45), 0 0 0 1px rgba(99,102,241,0.25); }
  50%       { box-shadow: 0 0 28px 8px rgba(139,92,246,0.60), 0 0 0 1px rgba(139,92,246,0.35); }
}
`;

if (typeof document !== 'undefined' && !document.getElementById(STYLE_ID)) {
  const el = document.createElement('style');
  el.id = STYLE_ID;
  el.textContent = KEYFRAMES;
  document.head.appendChild(el);
}

// ─── Stagger variants ─────────────────────────────────────────────────────────
const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.09, delayChildren: 0.05 },
  },
};

const itemVariants = {
  hidden:  { y: -20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: 'spring' as const, stiffness: 260, damping: 22 },
  },
};

// ─── Turkish date helper ──────────────────────────────────────────────────────
function turkishDate(): string {
  return new Intl.DateTimeFormat('tr-TR', {
    weekday: 'long',
    day:     'numeric',
    month:   'long',
    year:    'numeric',
  }).format(new Date());
}

// ─── Pulsing live dot ─────────────────────────────────────────────────────────
function LiveDot() {
  return (
    <span
      style={{
        position:    'relative',
        display:     'inline-flex',
        width:        10,
        height:       10,
        flexShrink:   0,
      }}
    >
      {/* ring */}
      <span
        style={{
          position:        'absolute',
          inset:           0,
          borderRadius:    '50%',
          backgroundColor: '#22c55e',
          animation:       'ft-pulse-ring 1.6s ease-out infinite',
        }}
      />
      {/* solid core */}
      <span
        style={{
          position:        'relative',
          display:         'block',
          width:           10,
          height:          10,
          borderRadius:    '50%',
          backgroundColor: '#4ade80',
          animation:       'ft-pulse-dot 1.6s ease-in-out infinite',
        }}
      />
    </span>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export function Header() {
  const dateStr = turkishDate();

  // ── Outer wrapper: sticky positioning ──────────────────────────────────────
  const stickyWrap: React.CSSProperties = {
    position:  'sticky',
    top:        0,
    zIndex:     100,
    padding:   '12px 16px 0',
    pointerEvents: 'none',
  };

  // ── The floating glass card ─────────────────────────────────────────────────
  const glassCard: React.CSSProperties = {
    pointerEvents:   'auto',
    position:        'relative',
    borderRadius:    '18px',
    background:      'rgba(3,7,18,0.80)',
    backdropFilter:  'blur(24px) saturate(180%)',
    WebkitBackdropFilter: 'blur(24px) saturate(180%)',
    border:          '1px solid rgba(99,102,241,0.18)',
    boxShadow: [
      '0 8px 32px rgba(0,0,0,0.55)',
      '0 2px 8px  rgba(0,0,0,0.40)',
      'inset 0 1px 0 rgba(255,255,255,0.06)',
    ].join(', '),
    overflow:        'hidden',
  };

  // ── Shimmer line across the top border ─────────────────────────────────────
  const shimmerLine: React.CSSProperties = {
    position:        'absolute',
    top:              0,
    left:             0,
    right:            0,
    height:           1,
    background:      'linear-gradient(90deg, transparent 0%, rgba(99,102,241,0.0) 10%, rgba(139,92,246,0.9) 35%, rgba(168,85,247,1) 50%, rgba(139,92,246,0.9) 65%, rgba(99,102,241,0.0) 90%, transparent 100%)',
    backgroundSize:  '400% 100%',
    animation:       'ft-shimmer 3.5s linear infinite',
    borderRadius:    '18px 18px 0 0',
  };

  // ── Inner flex row ──────────────────────────────────────────────────────────
  const innerRow: React.CSSProperties = {
    display:        'flex',
    alignItems:     'center',
    justifyContent: 'space-between',
    padding:        '14px 20px',
    gap:             12,
  };

  // ── Left section ────────────────────────────────────────────────────────────
  const leftSection: React.CSSProperties = {
    display:    'flex',
    alignItems: 'center',
    gap:         14,
    minWidth:    0,
  };

  // ── Logo box ────────────────────────────────────────────────────────────────
  const logoBox: React.CSSProperties = {
    width:           44,
    height:          44,
    borderRadius:    12,
    background:      'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
    display:         'flex',
    alignItems:      'center',
    justifyContent:  'center',
    fontSize:         22,
    fontWeight:       800,
    color:           '#ffffff',
    flexShrink:       0,
    animation:       'ft-glow-breathe 3s ease-in-out infinite',
    letterSpacing:   '-0.5px',
    userSelect:      'none',
  };

  // ── Title block ─────────────────────────────────────────────────────────────
  const titleBlock: React.CSSProperties = {
    display:  'flex',
    flexDirection: 'column',
    gap:       2,
    minWidth:  0,
  };

  const titleText: React.CSSProperties = {
    fontSize:    18,
    fontWeight:   700,
    color:       '#f1f5f9',
    letterSpacing: '-0.3px',
    lineHeight:   1.2,
    whiteSpace:  'nowrap',
    background:  'linear-gradient(135deg, #e2e8f0 30%, #a5b4fc 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor:  'transparent',
    backgroundClip: 'text',
  };

  const subText: React.CSSProperties = {
    fontSize:   11.5,
    fontWeight:  500,
    color:      'rgba(148,163,184,0.85)',
    letterSpacing: '0.1px',
    whiteSpace: 'nowrap',
  };

  // ── Icon badges row (Shield, Zap) ───────────────────────────────────────────
  const badgesRow: React.CSSProperties = {
    display:    'flex',
    alignItems: 'center',
    gap:         6,
    marginLeft:  4,
  };

  const iconBadge = (color: string): React.CSSProperties => ({
    display:         'flex',
    alignItems:      'center',
    justifyContent:  'center',
    width:            24,
    height:           24,
    borderRadius:     6,
    background:      `rgba(${color}, 0.12)`,
    border:          `1px solid rgba(${color}, 0.20)`,
    color:           `rgba(${color}, 1)`,
    flexShrink:       0,
    animation:       'ft-float-icon 3.5s ease-in-out infinite',
  });

  // ── Right section ───────────────────────────────────────────────────────────
  const rightSection: React.CSSProperties = {
    display:    'flex',
    alignItems: 'center',
    gap:         10,
    flexShrink:  0,
  };

  const dateStyle: React.CSSProperties = {
    fontSize:     11.5,
    fontWeight:    500,
    color:        'rgba(148,163,184,0.80)',
    letterSpacing: '0.05px',
    textAlign:    'right',
    lineHeight:    1.3,
    display:      'flex',
    alignItems:   'center',
    gap:           5,
  };

  const divider: React.CSSProperties = {
    width:           1,
    height:          22,
    background:     'rgba(99,102,241,0.22)',
    borderRadius:    1,
    flexShrink:      0,
  };

  // ── "Canlı" live badge ──────────────────────────────────────────────────────
  const canliPill: React.CSSProperties = {
    display:         'flex',
    alignItems:      'center',
    gap:              6,
    padding:         '5px 11px',
    borderRadius:    '999px',
    background:      'rgba(34,197,94,0.10)',
    border:          '1px solid rgba(34,197,94,0.25)',
    backdropFilter:  'blur(8px)',
    flexShrink:       0,
  };

  const canliText: React.CSSProperties = {
    fontSize:   11.5,
    fontWeight:  600,
    color:      '#4ade80',
    letterSpacing: '0.3px',
  };

  // ── TrendingUp button ───────────────────────────────────────────────────────
  const trendingBox: React.CSSProperties = {
    display:         'flex',
    alignItems:      'center',
    justifyContent:  'center',
    width:            34,
    height:           34,
    borderRadius:    '10px',
    background:      'rgba(99,102,241,0.12)',
    border:          '1px solid rgba(99,102,241,0.22)',
    color:           '#a5b4fc',
    flexShrink:       0,
    cursor:          'default',
  };

  return (
    <div style={stickyWrap} role="banner">
      <motion.div
        style={glassCard}
        initial={{ y: -28, opacity: 0, scale: 0.97 }}
        animate={{ y: 0,   opacity: 1, scale: 1    }}
        transition={{ type: 'spring', stiffness: 240, damping: 24, delay: 0.04 }}
      >
        {/* Top shimmer line */}
        <div style={shimmerLine} aria-hidden />

        {/* Main row */}
        <motion.div
          style={innerRow}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* ── LEFT ── */}
          <div style={leftSection}>
            {/* Logo box */}
            <motion.div
              style={logoBox}
              variants={itemVariants}
              whileHover={{ scale: 1.08, rotate: -4 }}
              transition={{ type: 'spring', stiffness: 400, damping: 18 }}
              aria-label="Finansal Takip logosu"
            >
              ₺
            </motion.div>

            {/* Title + subtitle */}
            <motion.div style={titleBlock} variants={itemVariants}>
              <span style={titleText}>Finansal Takip</span>
              <span style={subText}>Kişisel bütçe yönetimi</span>
            </motion.div>

            {/* Shield + Zap mini badges */}
            <motion.div style={badgesRow} variants={itemVariants}>
              <motion.div
                style={{ ...iconBadge('99,102,241'), animationDelay: '0s' }}
                whileHover={{ scale: 1.15 }}
                title="Güvenli"
              >
                <Shield size={13} strokeWidth={2} />
              </motion.div>
              <motion.div
                style={{ ...iconBadge('234,179,8'), animationDelay: '1.2s' }}
                whileHover={{ scale: 1.15 }}
                title="Hızlı"
              >
                <Zap size={13} strokeWidth={2} />
              </motion.div>
            </motion.div>
          </div>

          {/* ── RIGHT ── */}
          <div style={rightSection}>
            {/* Turkish date */}
            <motion.div style={dateStyle} variants={itemVariants}>
              <span>{dateStr}</span>
            </motion.div>

            <div style={divider} aria-hidden />

            {/* Canlı badge */}
            <motion.div
              style={canliPill}
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
            >
              <LiveDot />
              <span style={canliText}>Canlı</span>
            </motion.div>

            <div style={divider} aria-hidden />

            {/* TrendingUp icon box */}
            <motion.div
              style={trendingBox}
              variants={itemVariants}
              whileHover={{ scale: 1.08, color: '#818cf8' }}
              transition={{ type: 'spring', stiffness: 380, damping: 18 }}
              title="Trend Analizi"
            >
              <TrendingUp size={16} strokeWidth={2.2} />
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
