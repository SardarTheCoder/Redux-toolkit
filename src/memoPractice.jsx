import React, { useMemo, useState } from 'react';

export default function MemoPractice() {
  const [add, setA] = useState(0); 

  const increment = () => {
    setA(prev => prev + 1); 

  };
  const multiple = useMemo(() => add * 2, [add]);

console.log(add,'-------------------------------------------------------------')
console.log(multiple,'--------------------------------------------------------')
  return (
    <div className='text-center '>
      <h1 className='text-2xl'>Memo theme </h1>

      <button className="bg-black text-white px-4 py-2 rounded" onClick={increment}>
        Increment
      </button>

      <div className="bg-red-600 text-6xl font-bold">{add}</div>
      <div className="bg-red-600 text-6xl font-bold">{multiple}</div>

    </div>
  );
}
