import { useState, useEffect, useMemo } from 'react';
import type { Transaction, PieChartData } from '../types';
import { CATEGORY_COLORS } from '../types';

const STORAGE_KEY = 'finans_transactions';

export function useTransactions() {
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  }, [transactions]);

  function addTransaction(tx: Omit<Transaction, 'id'>) {
    const newTx: Transaction = {
      ...tx,
      id: Date.now().toString(36) + Math.random().toString(36).slice(2),
    };
    setTransactions(prev => [newTx, ...prev]);
  }

  function deleteTransaction(id: string) {
    setTransactions(prev => prev.filter(tx => tx.id !== id));
  }

  const totalIncome = useMemo(
    () => transactions.filter(tx => tx.type === 'income').reduce((sum, tx) => sum + tx.amount, 0),
    [transactions]
  );

  const totalExpense = useMemo(
    () => transactions.filter(tx => tx.type === 'expense').reduce((sum, tx) => sum + tx.amount, 0),
    [transactions]
  );

  const balance = totalIncome - totalExpense;

  const expensePieData = useMemo<PieChartData[]>(() => {
    const map: Record<string, number> = {};
    transactions
      .filter(tx => tx.type === 'expense')
      .forEach(tx => {
        map[tx.category] = (map[tx.category] || 0) + tx.amount;
      });
    return Object.entries(map).map(([name, value]) => ({
      name,
      value,
      color: CATEGORY_COLORS[name] || '#94A3B8',
    }));
  }, [transactions]);

  const incomePieData = useMemo<PieChartData[]>(() => {
    const map: Record<string, number> = {};
    transactions
      .filter(tx => tx.type === 'income')
      .forEach(tx => {
        map[tx.category] = (map[tx.category] || 0) + tx.amount;
      });
    return Object.entries(map).map(([name, value]) => ({
      name,
      value,
      color: CATEGORY_COLORS[name] || '#94A3B8',
    }));
  }, [transactions]);

  return {
    transactions,
    addTransaction,
    deleteTransaction,
    totalIncome,
    totalExpense,
    balance,
    expensePieData,
    incomePieData,
  };
}
