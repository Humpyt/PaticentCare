import React from 'react';
import { X, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import type { Account, Transaction } from '../types';
import { format } from 'date-fns';

interface AccountTransactionsProps {
  account: Account;
  onClose: () => void;
}

export default function AccountTransactions({ account, onClose }: AccountTransactionsProps) {
  const getStatusColor = (status: Transaction['status']) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'failed':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full mx-4 max-h-[90vh] flex flex-col">
        <div className="flex justify-between items-center p-6 border-b">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">{account.name}</h2>
            <p className="mt-1 text-sm text-gray-500">Transaction History</p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-500">
            <X className="h-6 w-6" />
          </button>
        </div>
        <div className="p-6 overflow-y-auto flex-1">
          <div className="mb-6">
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="text-lg font-medium text-gray-900">
                Current Balance: ${account.balance.toLocaleString()}
              </div>
              <div className="text-sm text-gray-500">
                Last updated: {format(new Date(account.lastUpdated), 'MMM d, yyyy')}
              </div>
            </div>
          </div>

          <div className="flow-root">
            <ul className="-mb-8">
              {account.transactions.map((transaction, transactionIdx) => (
                <li key={transaction.id}>
                  <div className="relative pb-8">
                    {transactionIdx !== account.transactions.length - 1 ? (
                      <span
                        className="absolute top-4 left-4 -ml-px h-full w-0.5 bg-gray-200"
                        aria-hidden="true"
                      />
                    ) : null}
                    <div className="relative flex space-x-3">
                      <div>
                        <span className={`h-8 w-8 rounded-full flex items-center justify-center ring-8 ring-white ${
                          transaction.type === 'credit' ? 'bg-green-500' : 'bg-red-500'
                        }`}>
                          {transaction.type === 'credit' ? (
                            <ArrowUpRight className="h-5 w-5 text-white" />
                          ) : (
                            <ArrowDownRight className="h-5 w-5 text-white" />
                          )}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-center mb-1">
                          <div>
                            <span className="text-sm font-medium text-gray-900">
                              {transaction.description}
                            </span>
                          </div>
                          <div className="text-right">
                            <span className={`text-sm font-medium ${
                              transaction.type === 'credit' ? 'text-green-600' : 'text-red-600'
                            }`}>
                              {transaction.type === 'credit' ? '+' : '-'}${transaction.amount.toLocaleString()}
                            </span>
                          </div>
                        </div>
                        <div className="flex justify-between items-center">
                          <div className="text-sm text-gray-500">
                            {format(new Date(transaction.date), 'MMM d, yyyy')}
                            {transaction.reference && (
                              <span className="ml-2 text-gray-400">Ref: {transaction.reference}</span>
                            )}
                          </div>
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(transaction.status)}`}>
                            {transaction.status}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}