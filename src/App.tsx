import { useTransactions } from './hooks/useTransactions';
import { Header } from './components/Header';
import { SummaryCards } from './components/SummaryCards';
import { TransactionForm } from './components/TransactionForm';
import { TransactionList } from './components/TransactionList';
import { PieChartPanel } from './components/PieChartPanel';
import './index.css';

function App() {
  const {
    transactions,
    addTransaction,
    deleteTransaction,
    totalIncome,
    totalExpense,
    balance,
    expensePieData,
    incomePieData,
  } = useTransactions();

  return (
    <div className="app-root">
      <Header />
      <main className="app-main">
        <SummaryCards
          totalIncome={totalIncome}
          totalExpense={totalExpense}
          balance={balance}
        />
        <div className="content-grid">
          <div className="content-left">
            <TransactionForm onAdd={addTransaction} />
            <TransactionList transactions={transactions} onDelete={deleteTransaction} />
          </div>
          <div className="content-right">
            <PieChartPanel expenseData={expensePieData} incomeData={incomePieData} />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
