import { Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import Journal from './components/Journal';
import Explore from './components/Explore';
import Achievements from './components/Achievements';

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/journal" element={<Journal />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/achievements" element={<Achievements />} />
      </Routes>
    </div>
  );
}

export default App;