
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import SearchContainer from './components/Search/SearchContainer';
import Result from './components/Result/Result';
import { FlightProvider } from './context/FlightContext';
import './App.css';

function App() {
  return (
    <FlightProvider>
      <Router>
        <div className="App">
          <Routes>
            <Route path="/" element={<SearchContainer />} />
            <Route path="/result" element={<Result />} />
          </Routes>
        </div>
      </Router>
    </FlightProvider>
  );
}

export default App;