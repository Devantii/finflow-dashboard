import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { mockTransactions } from '../data/mockData';
import { generateId } from '../utils/helpers';

const useStore = create(
  persist(
    (set) => ({
      transactions: mockTransactions,
      role: 'Admin',
      darkMode: true,
      search: '',
      sortBy: 'date-desc',
      filterCategory: 'All',
      isModalOpen: false,
      editingTransaction: null,

      setRole: (role) => set({ role }),
      setDarkMode: (darkMode) => set({ darkMode }),
      setSearch: (search) => set({ search }),
      setSortBy: (sortBy) => set({ sortBy }),
      setFilterCategory: (filterCategory) => set({ filterCategory }),

      openModal: (transaction = null) =>
        set({ isModalOpen: true, editingTransaction: transaction }),
      closeModal: () => set({ isModalOpen: false, editingTransaction: null }),

      addTransaction: (data) => {
        const transaction = { ...data, id: generateId() };
        set((state) => ({
          transactions: [transaction, ...state.transactions],
          isModalOpen: false,
        }));
      },

      updateTransaction: (id, data) => {
        set((state) => ({
          transactions: state.transactions.map((t) =>
            t.id === id ? { ...t, ...data } : t
          ),
          isModalOpen: false,
          editingTransaction: null,
        }));
      },

      deleteTransaction: (id) => {
        set((state) => ({
          transactions: state.transactions.filter((t) => t.id !== id),
        }));
      },

      resetData: () => set({ transactions: mockTransactions }),
    }),
    {
      name: 'finflow-storage',
    }
  )
);

export default useStore;