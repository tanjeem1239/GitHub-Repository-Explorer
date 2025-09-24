
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ResultsPage from './pages/ResultsPage';
import RepoDetailPage from './pages/RepoDetailPage';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<ResultsPage />} />
        <Route path="/repo/:owner/:name" element={<RepoDetailPage />} />
      </Routes>
    </Router>
  );
}

export default App;
