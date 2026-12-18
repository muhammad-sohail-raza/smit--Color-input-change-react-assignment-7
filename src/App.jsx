import { useState } from 'react'

function App() {
  const [color, setColor] = useState("#F97316");

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">

      <div className="w-full max-w-xl bg-white p-10 rounded-xl shadow-lg border border-gray-200">

        <h1 className="text-4xl font-bold text-center mb-8">
          Color Previewer
        </h1>

        <input
          type="text"
          value={color}
          onChange={(e) => setColor(e.target.value)}
          placeholder="Enter color code"
          className="w-full border-2 border-gray-300 rounded-lg px-5 py-4 text-2xl outline-none focus:border-indigo-500 mb-7"
        />

        <div
          style={{ backgroundColor: color }}
          className="w-full h-40 rounded-md"
        ></div>

        <p className="text-center text-2xl mt-5">
          Selected color: {color}
        </p>

      </div>

    </div>
  );
}

export default App;

