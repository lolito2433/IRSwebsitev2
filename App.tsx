
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Expertises } from './pages/Expertises';
import { Recrutement } from './pages/Recrutement';
import { Methodologies } from './pages/Methodologies';
import { References } from './pages/References';
import { Participate } from './pages/Participate';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { Legal } from './pages/Legal';
import { LanguageProvider } from './context/LanguageContext';

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/expertises" element={<Expertises />} />
            <Route path="/recrutement" element={<Recrutement />} />
            <Route path="/methodologies" element={<Methodologies />} />
            <Route path="/references" element={<References />} />
            <Route path="/participer" element={<Participate />} />
            <Route path="/a-propos" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/legal" element={<Legal />} />
          </Routes>
        </Layout>
      </Router>
    </LanguageProvider>
  );
};

export default App;
