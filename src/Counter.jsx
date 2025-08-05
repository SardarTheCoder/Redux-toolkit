import React, { useState } from 'react';

const Counter = () => {
  const [count, setCount] = useState(0);

  const handleAdd = () => setCount(count + 1);
  const handleSubtract = () => setCount(count - 1);
  const handleReset = () => setCount(0);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 px-4">
      {/* Count Display */}
      <div className="text-6xl font-bold mb-8 bg-white px-10 py-6 rounded-lg shadow-lg text-blue-600">
        {count}
      </div>

      {/* Button Group */}
      <div className="flex gap-4">
        <button
          onClick={handleAdd}
          className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-md transition"
        >
          Add
        </button>
        <button onClick={handleReset}className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded-md transition"> Reset </button>

        <button
          onClick={handleSubtract}
          className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-md transition"
        >
          Subtract
        </button>

      </div>
    </div>
  );
};

export default Counter;
