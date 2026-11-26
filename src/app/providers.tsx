import type { ReactNode } from 'react';
import { Toaster } from 'sonner';
import { ThemeProvider } from '@/shared/components/providers/ThemeProvider';

interface ProvidersProps {
  readonly children: ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  return (
    <ThemeProvider>
      {children}
      <Toaster richColors position="top-right" closeButton theme="system" />
    </ThemeProvider>
  );
}