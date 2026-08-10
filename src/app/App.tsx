import { BrowserRouter } from 'react-router-dom';
import { AppRoutes } from '@/routes/AppRoutes';
import { WorkspaceProvider } from './workspace-context';

/**
 * Root of the prototype. The router sits outside WorkspaceProvider because the
 * workspace scope is derived from the URL.
 */
export function App() {
  return (
    <BrowserRouter>
      <WorkspaceProvider>
        <AppRoutes />
      </WorkspaceProvider>
    </BrowserRouter>
  );
}
