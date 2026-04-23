import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TrendingUp, TrendingDown, Tag, DollarSign, FileText, Calendar, Plus, AlertCircle } from 'lucide-react';
import type { Transaction, TransactionType, Category } from '../types';
import { INCOME_CATEGORIES, EXPENSE_CATEGORIES } from '../types';
import { todayISO } from '../utils/formatters';

interface Props {
  onAdd: (tx: Omit<Transaction, 'id'>) => void;
}

export function TransactionForm({ onAdd }: Props) {
  const [type, setType] = useState<TransactionType>('expense');
  const [category, setCategory] = useState<Category | ''>('');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(todayISO());
  const [errors, setErrors] = useState<Record<string, string>>({});

  const categories = type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  function validate() {
    const e: Record<string, string> = {};
    if (!category) e.category = 'Kategori seçiniz';
    if (!amount || Number(amount) <= 0) e.amount = "Tutar 0'dan büyük olmalıdır";
    return e;
  }

  function handleSubmit(ev: { preventDefault(): void }) {
    ev.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    onAdd({ type, category: category as Category, amount: Number(amount), description, date });
    setCategory(''); setAmount(''); setDescription(''); setDate(todayISO()); setErrors({});
  }

  function switchType(t: TransactionType) {
    setType(t); setCategory(''); setErrors({});
  }

  const isExpense = type === 'expense';

  return (
    <motion.div
      className="panel"
      initial={{ y: 16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: .25, duration: .4, ease: [.22, 1, .36, 1] }}
    >
      <div className="panel-title" style={{ marginBottom: 18 }}>
        <Plus size={16} style={{ color: 'var(--brand-light)' }} />
        İşlem Ekle
      </div>

      {/* Type Toggle */}
      <div className="type-toggle">
        <button
          type="button"
          className={`type-toggle__btn ${isExpense ? 'active--expense' : ''}`}
          onClick={() => switchType('expense')}
        >
          <TrendingDown size={14} />
          Gider
        </button>
        <button
          type="button"
          className={`type-toggle__btn ${!isExpense ? 'active--income' : ''}`}
          onClick={() => switchType('income')}
        >
          <TrendingUp size={14} />
          Gelir
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        {/* Category */}
        <div className="form-section">
          <label className="form-label">
            <Tag size={12} />
            Kategori
          </label>
          <select
            className={`field ${errors.category ? 'field--error' : ''}`}
            value={category}
            onChange={e => { setCategory(e.target.value as Category); setErrors(p => ({ ...p, category: '' })); }}
          >
            <option value="">Kategori seçin…</option>
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <AnimatePresence>
            {errors.category && (
              <motion.p
                className="form-error"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
              >
                <AlertCircle size={11} /> {errors.category}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* Amount */}
        <div className="form-section">
          <label className="form-label">
            <DollarSign size={12} />
            Tutar
          </label>
          <div className="field-prefix-wrap">
            <span className="field-prefix">₺</span>
            <input
              type="number" min="0" step="0.01"
              className={`field field--prefixed ${errors.amount ? 'field--error' : ''}`}
              placeholder="0,00"
              value={amount}
              onChange={e => { setAmount(e.target.value); setErrors(p => ({ ...p, amount: '' })); }}
            />
          </div>
          <AnimatePresence>
            {errors.amount && (
              <motion.p
                className="form-error"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
              >
                <AlertCircle size={11} /> {errors.amount}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* Description */}
        <div className="form-section">
          <label className="form-label">
            <FileText size={12} />
            Açıklama
          </label>
          <input
            type="text"
            className="field"
            placeholder="Opsiyonel not ekleyin…"
            value={description}
            onChange={e => setDescription(e.target.value)}
          />
        </div>

        {/* Date */}
        <div className="form-section">
          <label className="form-label">
            <Calendar size={12} />
            Tarih
          </label>
          <input
            type="date"
            className="field"
            value={date}
            onChange={e => setDate(e.target.value)}
          />
        </div>

        <motion.button
          type="submit"
          className={`submit-btn ${isExpense ? 'submit-btn--expense' : 'submit-btn--income'}`}
          whileTap={{ scale: .97 }}
        >
          + {isExpense ? 'Gider Ekle' : 'Gelir Ekle'}
        </motion.button>
      </form>
    </motion.div>
  );
}
