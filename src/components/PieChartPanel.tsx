import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PieChart, Pie, Tooltip, ResponsiveContainer } from 'recharts';
import { BarChart3, TrendingDown, TrendingUp } from 'lucide-react';
import type { PieChartData } from '../types';
import { formatCurrency } from '../utils/formatters';

interface Props {
  expenseData: PieChartData[];
  incomeData: PieChartData[];
}

function ChartTooltip({ active, payload }: { active?: boolean; payload?: { name: string; value: number }[] }) {
  if (!active || !payload?.length) return null;
  const item = payload[0];
  return (
    <div className="chart-tooltip">
      <div className="chart-tooltip__name">{item.name}</div>
      <div className="chart-tooltip__amount">{formatCurrency(item.value)}</div>
    </div>
  );
}

export function PieChartPanel({ expenseData, incomeData }: Props) {
  const [mode, setMode] = useState<'expense' | 'income'>('expense');
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const data = mode === 'expense' ? expenseData : incomeData;
  const total = data.reduce((s, d) => s + d.value, 0);
  const mappedData = data.map(d => ({ ...d, fill: d.color }));

  return (
    <motion.div
      className="panel pie-panel"
      initial={{ y: 16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: .4, duration: .4, ease: [.22, 1, .36, 1] }}
    >
      <div className="pie-header">
        <div className="panel-title">
          <BarChart3 size={16} style={{ color: 'var(--brand-light)' }} />
          {mode === 'expense' ? 'Gider Dağılımı' : 'Gelir Dağılımı'}
        </div>
        <div className="type-toggle type-toggle--sm" style={{ width: 'auto', minWidth: 140 }}>
          <button
            type="button"
            className={`type-toggle__btn ${mode === 'expense' ? 'active--expense' : ''}`}
            onClick={() => { setMode('expense'); setHoveredIdx(null); }}
          >
            <TrendingDown size={12} /> Gider
          </button>
          <button
            type="button"
            className={`type-toggle__btn ${mode === 'income' ? 'active--income' : ''}`}
            onClick={() => { setMode('income'); setHoveredIdx(null); }}
          >
            <TrendingUp size={12} /> Gelir
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {data.length === 0 ? (
          <motion.div
            key="empty"
            className="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="empty__icon"><BarChart3 size={22} /></div>
            <div className="empty__title">Henüz {mode === 'expense' ? 'gider' : 'gelir'} yok</div>
            <div className="empty__sub">İşlem ekledikçe grafik<br />otomatik güncellenecek.</div>
          </motion.div>
        ) : (
          <motion.div
            key={mode}
            initial={{ opacity: 0, scale: .97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: .97 }}
            transition={{ duration: .25 }}
          >
            <div className="pie-chart-wrap">
              <ResponsiveContainer width="100%" height={240}>
                <PieChart>
                  <Pie
                    data={mappedData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={72}
                    outerRadius={108}
                    isAnimationActive
                    animationDuration={600}
                    animationEasing="ease-out"
                    paddingAngle={2}
                  />
                  <Tooltip content={<ChartTooltip />} />
                </PieChart>
              </ResponsiveContainer>

              <div className="pie-center-stat">
                <div className="pie-center-stat__value">
                  {hoveredIdx !== null
                    ? formatCurrency(data[hoveredIdx]?.value ?? total)
                    : formatCurrency(total)}
                </div>
                <div className="pie-center-stat__label">
                  {hoveredIdx !== null
                    ? data[hoveredIdx]?.name
                    : (mode === 'expense' ? 'Toplam Gider' : 'Toplam Gelir')}
                </div>
              </div>
            </div>

            <div className="pie-legend-list">
              {mappedData.map((item, idx) => (
                <motion.div
                  key={item.name}
                  className="pie-legend-item"
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * .04 }}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  style={{ opacity: hoveredIdx === null || hoveredIdx === idx ? 1 : .45 }}
                >
                  <span className="pie-legend-dot" style={{ backgroundColor: item.color }} />
                  <span className="pie-legend-name">{item.name}</span>
                  <span className="pie-legend-amount">{formatCurrency(item.value)}</span>
                  <span className="pie-legend-pct">
                    {total > 0 ? `${((item.value / total) * 100).toFixed(1)}%` : ''}
                  </span>
                </motion.div>
              ))}
            </div>

            <div className="pie-total-row">
              <span className="pie-total-label">Toplam</span>
              <span className="pie-total-value">{formatCurrency(total)}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
