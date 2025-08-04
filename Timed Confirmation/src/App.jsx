import { useState } from 'react'
import './App.css'
import { Routes, Route } from "react-router-dom";
import HomePage from "./components/HomePage"
import Data from "./components/Data";



function App() {
  const [count, setCount] = useState(0)

  return (
    <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/data" element={<Data />} />
    </Routes>
  );
}

export default App
