import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Header from '../Header';
import MainPage from '../../pages/MainPage';
import LocationPage from '../../pages/LocationPage';

export default function App() {
  return (
    <BrowserRouter>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<MainPage />} />
          <Route path="/locations" element={<LocationPage />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
