import React, { ReactNode } from 'react';
import Header from '../organisms/Header';
import Footer from '../organisms/Footer';
import FixedActionButtons from '../atoms/FixedActionButtons';

interface MainLayoutProps {
  children: ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen relative">
      <Header />
      <main>
        {children}
      </main>
      <Footer />
      <FixedActionButtons className="fixed-action-buttons" />
    </div>
  );
};

export default MainLayout;
