import { HelmetProvider } from 'react-helmet-async';
import AppRoutes from './routes/AppRoutes';
import ZohoChatbot from './components/ZohoChatbot';

export default function App() {
  return (
    <HelmetProvider>
      <AppRoutes />
      <ZohoChatbot />
    </HelmetProvider>
  );
}
