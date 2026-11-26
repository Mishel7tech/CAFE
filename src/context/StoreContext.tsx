import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { MenuItem } from '../types/cafe';
import { CAFE_STORES } from '../data/stores';

interface StoreContextValue {
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  quickViewItem: MenuItem | null;
  setQuickViewItem: (item: MenuItem | null) => void;
  selectedStoreSlug: string;
  setSelectedStoreSlug: (slug: string) => void;
  toast: string | null;
  showToast: (msg: string) => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [selectedStoreSlug, setSelectedStoreSlug] = useState<string>(CAFE_STORES[0].slug);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [quickViewItem, setQuickViewItem] = useState<MenuItem | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 3000);
    return () => window.clearTimeout(t);
  }, [toast]);

  return (
    <StoreContext.Provider
      value={{
        isSearchOpen,
        setIsSearchOpen,
        quickViewItem,
        setQuickViewItem,
        selectedStoreSlug,
        setSelectedStoreSlug,
        toast,
        showToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
