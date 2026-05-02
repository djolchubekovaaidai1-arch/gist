import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/home/Home';
import Editor from './pages/editor/Editor';
import Library from './pages/library/Library';
import MapPage from './pages/map/Map'; // Переименуем здесь для надежности
import Quiz from './pages/quiz/Quiz';
import NotFound from './pages/NotFound/NotFound';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/editor" element={<Editor />} />
        <Route path="/library" element={<Library />} />
        <Route path="/map" element={<MapPage />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;
