import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import './App.css';
import "./index.css";

// Import your components
import UserList from "./UserList";
import MemoPractice from "./memoPractice";
import Timer from "./Timer";
import Navbar from "./Navbar";
import SelectedCities from "./SelectedCities";
import Counter from "./Counter";
import ToDo from "./ToDo";
import './styles/globals.css';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        <Navbar />
        <div className="container mx-auto p-4">
          <Routes>
            <Route path="/" element={<UserList />} />
            <Route path="/memo" element={<MemoPractice />} />
            <Route path="/timer" element={<Timer />} />
            <Route path="/cities" element={<SelectedCities />} />
            <Route path="/counter" element={<Counter />} />
            <Route path="/toDo" element={<ToDo />} />

          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
