import { BrowserRouter } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { CursorProvider } from './components/cursor/CursorProvider';
import Layout from './components/layout/Layout';
import AppRoutes from './routes/AppRoutes';

export default function App() {
  return (
    <BrowserRouter>
      {/* reducedMotion="user" makes every Framer animation honour prefers-reduced-motion */}
      <MotionConfig reducedMotion="user">
        <CursorProvider>
          <Layout>
            <AppRoutes />
          </Layout>
        </CursorProvider>
      </MotionConfig>
    </BrowserRouter>
  );
}
