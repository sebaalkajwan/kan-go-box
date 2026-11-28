import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter } from 'react-router-dom';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      retry: 1,
    },
  },
});

export default function AppProviders({ children }) {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <div
          dir="rtl"
          className="min-h-screen bg-[#FFFFFF] text-[#000000] font-[Cairo]"
        >
          {children}
        </div>
      </BrowserRouter>
    </QueryClientProvider>
  );
}