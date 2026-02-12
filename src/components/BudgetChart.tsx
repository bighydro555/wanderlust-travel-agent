import { motion } from 'framer-motion';
import type { BudgetItem } from '../data/trips';

interface BudgetChartProps {
  items: BudgetItem[];
}

export default function BudgetChart({ items }: BudgetChartProps) {
  const total = items.reduce((sum, item) => sum + item.amount, 0);

  return (
    <div className="bg-white rounded-2xl shadow-apple p-6">
      <h3 className="text-lg font-semibold text-apple-text mb-1">Budget Breakdown</h3>
      <p className="text-3xl font-bold text-apple-text mb-6">
        ${total.toLocaleString()}
        <span className="text-sm font-normal text-apple-secondary ml-2">total estimated</span>
      </p>

      {/* Visual bar */}
      <div className="flex h-3 rounded-full overflow-hidden mb-6 bg-gray-100">
        {items.map((item, i) => (
          <motion.div
            key={item.category}
            initial={{ width: 0 }}
            animate={{ width: `${(item.amount / total) * 100}%` }}
            transition={{ duration: 0.8, delay: i * 0.1, ease: 'easeOut' }}
            style={{ backgroundColor: item.color }}
            className="h-full first:rounded-l-full last:rounded-r-full"
          />
        ))}
      </div>

      {/* Item rows */}
      <div className="space-y-3">
        {items.map((item, i) => (
          <motion.div
            key={item.category}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.3 + i * 0.05 }}
            className="flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-sm text-apple-secondary">{item.category}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm font-semibold text-apple-text">
                ${item.amount.toLocaleString()}
              </span>
              <span className="text-xs text-apple-secondary w-10 text-right">
                {Math.round((item.amount / total) * 100)}%
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
