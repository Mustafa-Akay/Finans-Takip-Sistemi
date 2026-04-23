import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, Receipt } from 'lucide-react';
import type { Transaction } from '../types';
import { CATEGORY_COLORS } from '../types';
import { formatCurrency, formatDate } from '../utils/formatters';

interface Props {
  transactions: Transaction[];
  onDelete: (id: string) => void;
}

const CATEGORY_EMOJI: Record<string, string> = {
  'Kira': '🏠', 'Market': '🛒', 'Faturalar': '⚡', 'Ulaşım': '🚌',
  'Sağlık': '💊', 'Eğlence': '🎮', 'Yemek': '🍽️', 'Giyim': '👕',
  'Eğitim': '📚', 'Diğer Gider': '📦',
  'Maaş': '💼', 'Freelance': '💻', 'Yatırım': '📈', 'Diğer Gelir': '✨',
};

export function TransactionList({ transactions, onDelete }: Props) {
  const sorted = [...transactions].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <motion.div
      className="panel"
      initial={{ y: 16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: .35, duration: .4, ease: [.22, 1, .36, 1] }}
    >
      <div className="panel-title" style={{ marginBottom: sorted.length > 0 ? 16 : 0 }}>
        <Receipt size={16} style={{ color: 'var(--brand-light)' }} />
        İşlemler
        {sorted.length > 0 && (
          <span className="panel-title__count">{sorted.length}</span>
        )}
      </div>

      {sorted.length === 0 ? (
        <div className="empty">
          <div className="empty__icon">
            <Receipt size={22} />
          </div>
          <div className="empty__title">Henüz işlem yok</div>
          <div className="empty__sub">Yukarıdaki formdan gelir veya<br />gider kaydı ekleyebilirsiniz.</div>
        </div>
      ) : (
        <div className="tx-scroll">
          <AnimatePresence initial={false}>
            {sorted.map(tx => (
              <motion.div
                key={tx.id}
                className="tx-item"
                layout
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 16, height: 0, paddingTop: 0, paddingBottom: 0 }}
                transition={{ duration: .25, ease: [.22, 1, .36, 1] }}
              >
                <div
                  className="tx-item__icon"
                  style={{
                    background: `${CATEGORY_COLORS[tx.category] || '#94A3B8'}18`,
                  }}
                >
                  {CATEGORY_EMOJI[tx.category] || '📌'}
                </div>

                <div className="tx-item__body">
                  <div className="tx-item__top">
                    <span className="tx-item__cat">{tx.category}</span>
                    <span className={`tx-item__amount mono ${tx.type === 'income' ? 'tx-item__amount--income' : 'tx-item__amount--expense'}`}>
                      {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
                    </span>
                  </div>
                  <div className="tx-item__bot">
                    <span className="tx-item__desc">{tx.description || '—'}</span>
                    <span className="tx-item__date">{formatDate(tx.date)}</span>
                  </div>
                </div>

                <button
                  className="tx-delete"
                  onClick={() => {
                    if (window.confirm(`"${tx.description || tx.category}" silinsin mi?`)) {
                      onDelete(tx.id);
                    }
                  }}
                  title="Sil"
                >
                  <Trash2 size={13} />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </motion.div>
  );
}
