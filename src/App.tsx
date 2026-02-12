import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Explore from './pages/Explore';
import TripDetail from './pages/TripDetail';
import Planner from './pages/Planner';

export default function App() {
  return (
    <div className="min-h-screen bg-apple-bg">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/trip/:id" element={<TripDetail />} />
        <Route path="/planner" element={<Planner />} />
      </Routes>
    </div>
  );
}
