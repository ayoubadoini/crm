import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './contexts/LanguageContext';
import { Navbar } from './components/Navbar';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Modules } from './pages/Modules';
import { Assistance } from './pages/Assistance';
import { Learning } from './pages/Learning';

export default function App() {
  return (
    <LanguageProvider>
      <Router>
        <div className="min-h-screen bg-white">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/modules" element={<Modules />} />
            <Route path="/assistance" element={<Assistance />} />
            <Route path="/learning" element={<Learning />} />
          </Routes>
        </div>
      </Router>
    </LanguageProvider>
  );
}
