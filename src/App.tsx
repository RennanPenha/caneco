import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Creator from './pages/Creator';
import Checkout from './pages/Checkout';
import Play from './pages/Play';
import { BackgroundAtmosphere } from './components/common/BackgroundAtmosphere';
import './styles/global.css';

function App() {
  return (
    <Router>
      <BackgroundAtmosphere />
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create" element={<Creator />} />
        <Route path="/order/:id" element={<Checkout />} />
        <Route path="/play/:token" element={<Play />} />
      </Routes>
    </Router>
  );
}

export default App;
