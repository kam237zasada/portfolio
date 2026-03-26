import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ChatWidget from './components/ChatWidget';
import Home from './pages/Home';
import Career from './pages/Career';
import Personal from './pages/Personal';
import Contact from './pages/Contact';

function App() {
  const [chatOpen, setChatOpen] = useState(false);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar onChatOpen={() => setChatOpen(true)} />
      <main style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<Home onChatOpen={() => setChatOpen(true)} />} />
          <Route path="/career" element={<Career />} />
          <Route path="/personal" element={<Personal />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
      <ChatWidget isOpen={chatOpen} onToggle={() => setChatOpen(prev => !prev)} />
    </div>
  );
}

export default App;
