import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import ShowSchools from './components/ShowSchools';
import AddSchool from './components/AddSchool';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Navigate to="/schools" replace />} />
          <Route path="/schools" element={<ShowSchools />} />
          <Route path="/add-school" element={<AddSchool />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;