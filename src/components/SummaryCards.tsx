import {
  useRef,
  useEffect,
  type CSSProperties,
} from 'react';
import {
  motion,
  useSpring,
  useInView,
  useMotionValue,
  useTransform,
  animate,
} from 'framer-motion';
import { ArrowUpRight, ArrowDownRight, Wallet } from 'lucide-react';

/* ─── Types ───────────────────────────────────────────────── */
interface Props {
  totalIncome: number;
  totalExpense: number;
  balance: number;
}

/* ─── Currency formatter ──────────────────────────────────── */
const fmt = (v: number) =>
  new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(v);

/* ─── Animated counter ────────────────────────────────────── */
function AnimatedCounter({
  target,
  color,
  style,
}: {
  target: number;
  color: string;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: false, margin: '0px 0px -40px 0px' });
  const raw = useMotionValue(0);
  const spring = useSpring(raw, { stiffness: 60, damping: 18, mass: 1 });

  // format the spring value live
  const displayed = useTransform(spring, (v) => fmt(v));

  useEffect(() => {
    if (inView) {
      raw.set(0);
      const ctrl = animate(raw, target, {
        duration: 1.4,
        ease: [0.16, 1, 0.3, 1],
      });
      return () => ctrl.stop();
    }
  }, [inView, target, raw]);

  return (
    <motion.span
      ref={ref}
      style={{
        fontFamily: '"JetBrains Mono", "Fira Mono", monospace',
        fontSize: 28,
        fontWeight: 700,
        letterSpacing: '-0.02em',
        color,
        display: 'block',
        lineHeight: 1.1,
        ...style,
      }}
    >
      {displayed}
    </motion.span>
  );
}

/* ─── Orbiting glow halo ──────────────────────────────────── */
function OrbitingHalo({ color }: { color: string }) {
  return (
    <motion.div
      animate={{
        x: [60, 0, -60, 0, 60],
        y: [0, -40, 0, 40, 0],
      }}
      transition={{
        duration: 6,
        ease: 'linear' as const,
        repeat: Infinity,
        repeatType: 'loop' as const,
      }}
      style={{
        position: 'absolute',
        width: 120,
        height: 120,
        borderRadius: '50%',
        background: color,
        filter: 'blur(48px)',
        opacity: 0.28,
        pointerEvents: 'none',
        top: '50%',
        left: '50%',
        marginTop: -60,
        marginLeft: -60,
        zIndex: 0,
      }}
    />
  );
}

/* ─── Rotating inner ray ──────────────────────────────────── */
function RotatingRay() {
  return (
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 12, ease: 'linear', repeat: Infinity }}
      style={{
        position: 'absolute',
        width: 220,
        height: 220,
        borderRadius: '50%',
        background:
          'conic-gradient(from 0deg, transparent 0%, rgba(255,255,255,0.06) 20%, transparent 40%)',
        filter: 'blur(8px)',
        top: '50%',
        left: '50%',
        marginTop: -110,
        marginLeft: -110,
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
  );
}

/* ─── Card definition ─────────────────────────────────────── */
interface CardDef {
  key: string;
  label: string;
  badge: string;
  icon: React.ReactNode;
  color1: string;
  color2: string;
  iconBg: string;
  badgeBg: string;
  badgeColor: string;
  glow: string;
  getValue: (p: Props) => number;
  footer: string;
  footerPrefix?: string;
}

const cardDefs: CardDef[] = [
  {
    key: 'income',
    label: 'Toplam Gelir',
    badge: 'Gelir',
    icon: <ArrowUpRight size={22} />,
    color1: '#10b981',
    color2: '#059669',
    iconBg: 'rgba(16,185,129,0.18)',
    badgeBg: 'rgba(16,185,129,0.15)',
    badgeColor: '#10b981',
    glow: 'rgba(16,185,129,0.6)',
    getValue: (p) => p.totalIncome,
    footer: 'Toplam kazanç',
    footerPrefix: '+',
  },
  {
    key: 'expense',
    label: 'Toplam Gider',
    badge: 'Gider',
    icon: <ArrowDownRight size={22} />,
    color1: '#f43f5e',
    color2: '#e11d48',
    iconBg: 'rgba(244,63,94,0.18)',
    badgeBg: 'rgba(244,63,94,0.15)',
    badgeColor: '#f43f5e',
    glow: 'rgba(244,63,94,0.6)',
    getValue: (p) => p.totalExpense,
    footer: 'Toplam harcama',
    footerPrefix: '-',
  },
  {
    key: 'balance',
    label: 'Net Bakiye',
    badge: 'Bakiye',
    icon: <Wallet size={22} />,
    color1: '#f59e0b',
    color2: '#6366f1',
    iconBg: 'rgba(99,102,241,0.18)',
    badgeBg: 'rgba(99,102,241,0.15)',
    badgeColor: '#a5b4fc',
    glow: 'rgba(99,102,241,0.6)',
    getValue: (p) => p.balance,
    footer: 'Gelir - Gider',
  },
];

/* ─── Single card ─────────────────────────────────────────── */
function StatCard({
  def,
  value,
  index,
}: {
  def: CardDef;
  value: number;
  index: number;
}) {
  const amountColor =
    def.key === 'balance'
      ? value >= 0
        ? '#10b981'
        : '#f43f5e'
      : def.color1;

  const glowColor =
    def.key === 'balance'
      ? value >= 0
        ? 'rgba(16,185,129,0.55)'
        : 'rgba(244,63,94,0.55)'
      : def.glow;

  const haloColor =
    def.key === 'balance'
      ? value >= 0
        ? '#10b981'
        : '#f43f5e'
      : def.color1;

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: index * 0.1,
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{
        y: -4,
        transition: { duration: 0.22, ease: 'easeOut' },
      }}
      style={{
        position: 'relative',
        borderRadius: 20,
        background: `linear-gradient(135deg, ${def.color1}, ${def.color2})`,
        padding: 1,
        flex: '1 1 260px',
        minWidth: 240,
        maxWidth: 380,
        cursor: 'default',
      }}
    >
      {/* Hover glow via CSS is tricky inline — use motion whileHover box-shadow */}
      <motion.div
        whileHover={{
          boxShadow: `0 20px 60px -12px ${glowColor}, 0 0 0 1px rgba(255,255,255,0.04)`,
        }}
        initial={{
          boxShadow: `0 8px 32px -8px ${glowColor.replace('0.55', '0.25')}, 0 0 0 1px rgba(255,255,255,0.02)`,
        }}
        transition={{ duration: 0.25 }}
        style={{
          borderRadius: 19,
          background: '#1a2235',
          padding: '28px 28px 24px',
          overflow: 'hidden',
          position: 'relative',
          height: '100%',
          boxSizing: 'border-box',
        }}
      >
        {/* Orbiting halo */}
        <OrbitingHalo color={haloColor} />

        {/* Rotating ray */}
        <RotatingRay />

        {/* Subtle top-left shimmer */}
        <div
          style={{
            position: 'absolute',
            top: -40,
            left: -40,
            width: 120,
            height: 120,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${def.color1}22 0%, transparent 70%)`,
            pointerEvents: 'none',
            zIndex: 0,
          }}
        />

        {/* Content sits above all decorative layers */}
        <div style={{ position: 'relative', zIndex: 1 }}>
          {/* Top row: icon + badge */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 20,
            }}
          >
            {/* Icon pill */}
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                background: def.iconBg,
                border: `1px solid ${def.color1}33`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: def.color1,
                flexShrink: 0,
              }}
            >
              {def.icon}
            </div>

            {/* Badge */}
            <span
              style={{
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase' as const,
                color: def.badgeColor,
                background: def.badgeBg,
                border: `1px solid ${def.color1}33`,
                borderRadius: 100,
                padding: '4px 12px',
              }}
            >
              {def.badge}
            </span>
          </div>

          {/* Label */}
          <p
            style={{
              margin: '0 0 8px',
              fontSize: 12,
              fontWeight: 500,
              letterSpacing: '0.06em',
              textTransform: 'uppercase' as const,
              color: 'rgba(148,163,184,0.7)',
            }}
          >
            {def.label}
          </p>

          {/* Animated amount */}
          <AnimatedCounter
            target={value}
            color={amountColor}
            style={{ marginBottom: 20 }}
          />

          {/* Divider */}
          <div
            style={{
              height: 1,
              background: `linear-gradient(90deg, ${def.color1}44, transparent)`,
              marginBottom: 16,
              borderRadius: 1,
            }}
          />

          {/* Footer */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <div
              style={{
                width: 6,
                height: 6,
                borderRadius: '50%',
                background: amountColor,
                flexShrink: 0,
                boxShadow: `0 0 6px 2px ${amountColor}88`,
              }}
            />
            <span
              style={{
                fontSize: 12,
                color: 'rgba(148,163,184,0.6)',
                fontWeight: 500,
              }}
            >
              {def.footer}
            </span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ─── Public export ───────────────────────────────────────── */
export function SummaryCards({ totalIncome, totalExpense, balance }: Props) {
  const props: Props = { totalIncome, totalExpense, balance };

  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: 20,
        width: '100%',
      }}
    >
      {cardDefs.map((def, i) => (
        <StatCard key={def.key} def={def} value={def.getValue(props)} index={i} />
      ))}
    </div>
  );
}
