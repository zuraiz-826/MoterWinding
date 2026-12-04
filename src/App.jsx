import { BrowserRouter } from 'react-router-dom';
import ScrollManager from './components/ScrollManager/ScrollManager';
import AppRoutes from './AppRoutes';

const App = () => {
  return (
    <BrowserRouter>
      <ScrollManager />
      <AppRoutes />
    </BrowserRouter>
  );
};

export default App;
