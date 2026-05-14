import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { MainLayout } from '../components/templates/MainLayout/MainLayout';
import { Home } from '../pages/Home/Home';
import { DatasetList } from '../pages/DatasetList/DatasetList';
import { DatasetDetail } from '../pages/DatasetDetail/DatasetDetail';

export const AppRouter = () => {
  return (
    <Router>
      <Routes>
        {/* MainLayout wraps all these child routes */}
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="datasets" element={<DatasetList />} />
          <Route path="datasets/:id" element={<DatasetDetail />} />
        </Route>
      </Routes>
    </Router>
  );
};