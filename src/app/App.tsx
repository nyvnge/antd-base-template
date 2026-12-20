import { BrowserRouter } from 'react-router-dom';
import { TopProgressBar } from '@/shared/components/feedback/TopProgressBar';
import { Providers } from './providers';
import { AppRouter } from './router/AppRouter';

export function App() {
  return (
    <BrowserRouter>
      <Providers>
        <TopProgressBar />
        <AppRouter />
      </Providers>
    </BrowserRouter>
  );
}