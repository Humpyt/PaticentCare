import React, { useState } from 'react';
import { Plus, Search, ArrowUpRight, ArrowDownRight, RefreshCcw } from 'lucide-react';
import type { Account } from '../types';
import { format } from 'date-fns';
import AddAccountModal from '../components/AddAccountModal';
import AccountTransactions from '../components/AccountTransactions';

const mockAccounts: Account[] = [
  {
    id: '1',
    name: 'Main Operating Account',
    type: 'checking',
    balance: 150000.00,
    currency: 'USD',
    lastUpdated: new Date().toISOString(),
    description: 'Primary business operating account',
    transactions: [
      {
        id: 't1',
        date: '2024-03-15',
        type: 'credit',
        amount: 5000.00,
        description: 'Patient payment - John Smith',
        category: 'Patient Payment',
        reference: 'PAY-001',
        status: 'completed'
      },
      {
        id: 't2',
        date: '2024-03-14',
        type: 'debit',
        amount: 2500.00,
        description: 'Staff salary payment',
        category: 'Payroll',
        reference: 'SAL-001',
        status: 'completed'
      }
    ]
  },
  {
    id: '2',
    name: 'Emergency Fund',
    type: 'savings',
    balance: 50000.00,
    currency: 'USD',
    lastUpdated: new Date().toISOString(),
    description: 'Emergency reserve fund',
    transactions: []
  },
  {
    id: '3',
    name: 'Investment Portfolio',
    type: 'investment',
    balance: 250000.00,
    currency: 'USD',
    lastUpdated: new Date().toISOString(),
    description: 'Long-term investment account',
    transactions: []
  },
  {
    id: '4',
    name: 'Petty Cash',
    type: 'petty-cash',
    balance: 1000.00,
    currency: 'USD',
    lastUpdated: new Date().toISOString(),
    description: 'Small expenses and daily operations',
    transactions: []
  }
];

export default function Accounts() {
  const [searchTerm, setSearchTerm] = useState('');
  const [accounts, setAccounts] = useState<Account[]>(mockAccounts);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState<Account | null>(null);

  const totalBalance = accounts.reduce((sum, account) => sum + account.balance, 0);

  const handleAddAccount = (account: Omit<Account, 'id'>) => {
    const newAccount = {
      ...account,
      id: (Math.max(...accounts.map(a => parseInt(a.id))) + 1).toString(),
    };
    setAccounts([...accounts, newAccount]);
  };

  const filteredAccounts = accounts.filter(account =>
    account.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getAccountTypeColor = (type: Account['type']) => {
    switch (type) {
      case 'checking':
        return 'bg-blue-100 text-blue-800';
      case 'savings':
        return 'bg-green-100 text-green-800';
      case 'investment':
        return 'bg-purple-100 text-purple-800';
      case 'petty-cash':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div>
      <div className="mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Accounts</h1>
            <p className="mt-2 text-sm text-gray-700">
              Manage financial accounts and transactions
            </p>
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
          >
            <Plus className="h-5 w-5 mr-2" />
            Add Account
          </button>
        </div>
        <div className="mt-4 bg-white p-4 rounded-lg shadow">
          <div className="text-lg font-medium text-gray-900">
            Total Balance: ${totalBalance.toLocaleString()}
          </div>
        </div>
      </div>

      <div className="mb-6">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            placeholder="Search accounts..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredAccounts.map((account) => (
          <div
            key={account.id}
            className="bg-white overflow-hidden shadow rounded-lg cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => setSelectedAccount(account)}
          >
            <div className="p-5">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="text-lg font-medium text-gray-900 truncate">
                    {account.name}
                  </h3>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getAccountTypeColor(account.type)}`}>
                    {account.type}
                  </span>
                </div>
                <RefreshCcw className="h-5 w-5 text-gray-400" />
              </div>
              <div className="mt-4">
                <p className="text-2xl font-semibold text-gray-900">
                  ${account.balance.toLocaleString()}
                </p>
                <p className="mt-1 text-sm text-gray-500">
                  Last updated: {format(new Date(account.lastUpdated), 'MMM d, yyyy')}
                </p>
              </div>
              <div className="mt-4">
                <div className="flex space-x-4">
                  <div className="flex items-center text-sm text-green-600">
                    <ArrowUpRight className="h-4 w-4 mr-1" />
                    <span>Income</span>
                  </div>
                  <div className="flex items-center text-sm text-red-600">
                    <ArrowDownRight className="h-4 w-4 mr-1" />
                    <span>Expenses</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <AddAccountModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={handleAddAccount}
      />

      {selectedAccount && (
        <AccountTransactions
          account={selectedAccount}
          onClose={() => setSelectedAccount(null)}
        />
      )}
    </div>
  );
}