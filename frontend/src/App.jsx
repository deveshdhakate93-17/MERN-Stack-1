import './index.css';
import { ToastProvider } from './components/Toast';
import Dashboard from './components/Dashboard';

function App() {
  return (
    <ToastProvider>
      <Dashboard />
    </ToastProvider>
  );
}

export default App;
