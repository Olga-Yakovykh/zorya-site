import { createContext, useContext, useState, ReactNode } from 'react';

interface DonateModalContextType {
  isOpen: boolean;
  openDonate: () => void;
  closeDonate: () => void;
}

const DonateModalContext = createContext<DonateModalContextType>({
  isOpen: false,
  openDonate: () => {},
  closeDonate: () => {},
});

export const DonateModalProvider = ({ children }: { children: ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <DonateModalContext.Provider value={{ isOpen, openDonate: () => setIsOpen(true), closeDonate: () => setIsOpen(false) }}>
      {children}
    </DonateModalContext.Provider>
  );
};

export const useDonateModal = () => useContext(DonateModalContext);
