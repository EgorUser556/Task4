import { createRoot } from 'react-dom/client';
import App from '../src/components/App';
import '@fontsource/dm-serif-text/400.css';
import '@fontsource/dm-sans/400.css';
import '@fontsource/dm-sans/500.css';
import '@fontsource/dm-sans/700.css';
import './styles/global.css';

createRoot(document.getElementById('root')).render(<App />);
