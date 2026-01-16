import { Route, Routes } from 'react-router-dom';

import { MainPage } from '@/pages/MainPage/MainPage';
import { AppRoutes } from '@/constants/paths';

const App = () => {
  return (
    <Routes>
      <Route path={AppRoutes.MAIN} element={<MainPage />} />
    </Routes>
  );
};

export default App;
