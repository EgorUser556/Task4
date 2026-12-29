import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Header from '../Header';
import MainPage from '../../pages/MainPage';

export default function App() {
  return (
    <BrowserRouter>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<MainPage />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
