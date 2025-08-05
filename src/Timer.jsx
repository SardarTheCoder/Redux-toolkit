import React, { useState, useEffect, useRef } from 'react';
import { FaPlay, FaPause, FaStop } from 'react-icons/fa';

export default function Timer() {
  const [count, setCount] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (isActive) {
      intervalRef.current = setInterval(() => {
        setCount(prevCount => prevCount + 1);
      }, 1000);
    } else if (!isActive && intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [isActive]);

  const handleStart = () => {
    setIsActive(true);
  };

  const handlePause = () => {
    setIsActive(false);
  };

  const handleClear = () => {
    setIsActive(false);
    setCount(0);
  };

  return (
    <div className="text-center p-4 bg-white rounded-lg shadow-lg shadow-gray-500">
      <h2 className="text-2xl font-bold mb-4">Timer</h2>
      <p className="text-6xl font-mono mb-6">{count}</p>
      <div className="flex justify-center gap-4">
        <button
          onClick={handleStart}
          className="bg-green-500 text-white p-4 rounded-full flex items-center justify-center hover:bg-green-600 transition"
        >
          <FaPlay size={40} />
        </button>
        <button
          onClick={handlePause}
          className="bg-yellow-500 text-white p-4 rounded-full flex items-center justify-center hover:bg-yellow-600 transition"
        >
          <FaPause size={40} />
        </button>
        <button
          onClick={handleClear}
          className="bg-red-500 text-white p-4 rounded-full flex items-center justify-center hover:bg-red-600 transition"
        >
          <FaStop size={40} />
        </button>
      </div>
    </div>
  );
} 