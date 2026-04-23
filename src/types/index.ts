export type TransactionType = 'income' | 'expense';

export type Category =
  | 'Maaş'
  | 'Freelance'
  | 'Yatırım'
  | 'Diğer Gelir'
  | 'Kira'
  | 'Market'
  | 'Faturalar'
  | 'Ulaşım'
  | 'Sağlık'
  | 'Eğlence'
  | 'Yemek'
  | 'Giyim'
  | 'Eğitim'
  | 'Diğer Gider';

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  category: Category;
  description: string;
  date: string;
}

export interface PieChartData {
  name: string;
  value: number;
  color: string;
}

export const INCOME_CATEGORIES: Category[] = ['Maaş', 'Freelance', 'Yatırım', 'Diğer Gelir'];
export const EXPENSE_CATEGORIES: Category[] = [
  'Kira', 'Market', 'Faturalar', 'Ulaşım', 'Sağlık',
  'Eğlence', 'Yemek', 'Giyim', 'Eğitim', 'Diğer Gider',
];

export const CATEGORY_COLORS: Record<string, string> = {
  'Kira': '#FF6B6B',
  'Market': '#FFD93D',
  'Faturalar': '#6BCB77',
  'Ulaşım': '#4D96FF',
  'Sağlık': '#FF922B',
  'Eğlence': '#CC5DE8',
  'Yemek': '#20C997',
  'Giyim': '#F06595',
  'Eğitim': '#74C0FC',
  'Diğer Gider': '#A9E34B',
  'Maaş': '#10B981',
  'Freelance': '#6366F1',
  'Yatırım': '#F59E0B',
  'Diğer Gelir': '#34D399',
};
