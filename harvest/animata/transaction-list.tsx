// SOURCE: Animata
// COMPONENT: Transaction List
// ORIGIN: https://animata.design/docs/list/transaction-list
// LICENSE: MIT
// STATUS: raw harvest — not yet adapted to black.ui system

import { ArrowRight, CreditCard, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import type React from "react";
import { useState } from "react";

interface Transaction {
  id: string;
  name: string;
  type: string;
  amount: number;
  date: string;
  time: string;
  icon: React.ReactNode;
  paymentMethod: string;
  cardLastFour: string;
  cardType?: string;
}

const spring = {
  type: "spring" as const,
  stiffness: 350,
  damping: 30,
};

export default function TransactionList({ transactions }: { transactions: Transaction[] }) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = transactions.find((t) => t.id === selectedId) ?? null;

  return (
    <div className="mx-auto max-w-md font-sans">
      <motion.div
        layout
        className="w-[300px] overflow-hidden rounded-3xl bg-white shadow-lg"
        transition={spring}
      >
        <AnimatePresence mode="popLayout">
          {!selected ? (
            <motion.div
              key="list"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <h2 className="pl-6 pt-4 text-lg font-semibold text-gray-400">Transactions</h2>
              <div className="space-y-0.5 p-2">
                {transactions.map((transaction) => (
                  <motion.button
                    key={transaction.id}
                    layoutId={`card-${transaction.id}`}
                    className="flex w-full cursor-pointer items-center justify-between rounded-2xl p-2 transition-colors hover:bg-gray-50"
                    onClick={() => setSelectedId(transaction.id)}
                    transition={spring}
                  >
                    <div className="flex items-center gap-3">
                      <motion.div
                        layoutId={`icon-${transaction.id}`}
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-black"
                        transition={spring}
                      >
                        {transaction.icon}
                      </motion.div>
                      <div className="text-left">
                        <motion.p
                          layoutId={`name-${transaction.id}`}
                          className="text-sm font-medium text-gray-800"
                          transition={spring}
                        >
                          {transaction.name}
                        </motion.p>
                        <motion.p
                          layoutId={`type-${transaction.id}`}
                          className="text-xs text-gray-400"
                          transition={spring}
                        >
                          {transaction.type}
                        </motion.p>
                      </div>
                    </div>
                    <motion.p
                      layoutId={`amount-${transaction.id}`}
                      className="text-sm font-semibold text-gray-500"
                      transition={spring}
                    >
                      ${Math.abs(transaction.amount).toFixed(2)}
                    </motion.p>
                  </motion.button>
                ))}
              </div>
              <div className="px-3 pb-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gray-100 py-2.5 text-sm font-medium text-gray-600"
                  transition={spring}
                >
                  All Transactions
                  <ArrowRight className="h-4 w-4" />
                </motion.button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="details"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="p-4"
            >
              <div className="mb-4 flex items-center justify-between">
                <motion.div layoutId={`card-${selected.id}`} className="flex items-center gap-3" transition={spring}>
                  <motion.div layoutId={`icon-${selected.id}`} className="flex h-12 w-12 items-center justify-center rounded-2xl bg-black" transition={spring}>
                    {selected.icon}
                  </motion.div>
                </motion.div>
                <motion.button
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.15 }}
                  onClick={() => setSelectedId(null)}
                  className="flex h-7 w-7 items-center justify-center rounded-full bg-gray-200 text-gray-500 transition-colors hover:bg-gray-300"
                >
                  <X className="h-4 w-4" />
                </motion.button>
              </div>
              <div className="flex items-start justify-between border-b border-dashed border-gray-200 pb-4">
                <div className="space-y-0.5">
                  <motion.p layoutId={`name-${selected.id}`} className="font-medium text-gray-800" transition={spring}>
                    {selected.name}
                  </motion.p>
                  <motion.p layoutId={`type-${selected.id}`} className="text-sm text-gray-400" transition={spring}>
                    {selected.type}
                  </motion.p>
                </div>
                <motion.p layoutId={`amount-${selected.id}`} className="text-lg font-bold text-gray-700" transition={spring}>
                  ${Math.abs(selected.amount).toFixed(2)}
                </motion.p>
              </div>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.25 }}
                className="space-y-4"
              >
                <div className="mt-4 space-y-1.5 text-sm text-gray-400">
                  <p>#{selected.id}</p>
                  <p>{selected.date}</p>
                  <p>{selected.time}</p>
                </div>
                <div className="border-t border-dashed border-gray-200 pt-4 text-sm text-gray-400">
                  <p className="font-medium text-gray-500">Paid Via {selected.paymentMethod}</p>
                  <div className="mt-2 flex items-center gap-2">
                    <CreditCard className="h-5 w-5" />
                    <p>XXXX {selected.cardLastFour}</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
