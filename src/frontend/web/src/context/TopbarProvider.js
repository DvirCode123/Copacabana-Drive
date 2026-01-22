import React from 'react';
import { TopbarProvider } from './TopbarContext';

const TopbarProviderWrapper = ({ children, onSearch }) => {
  return (
    <TopbarProvider onSearch={onSearch}>
      {children}
    </TopbarProvider>
  );
};

export default TopbarProviderWrapper;
