import { useState, useEffect } from "react";

function App() {
  const [time, setTime] = useState(0);
  const [run, setRun] = useState(false);

  useEffect(() => {
    const timer = run && setInterval(() => setTime((t) => t + 1), 1000);
    return () => clearInterval(timer);
  }, [run]);

  return (
    <div className="h-screen flex flex-col items-center justify-center bg-gray-100">
      <h1 className="text-3xl font-semibold mb-6">⏱️ {time}s</h1>
      <div className="flex gap-4">
        <button
          onClick={() => setRun(true)}
          className="px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
        >
          Start
        </button>
        <button
          onClick={() => setRun(false)}
          className="px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
        >
          Pause
        </button>
      </div>
    </div>
  );
}

export default App;
