import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    axios.get("http://localhost:8000/")
      .then(res => setMessage(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div className="flex h-screen items-center justify-center bg-gray-900">
      <div className="p-8 rounded-2xl shadow-lg bg-gray-800">
        <h1 className="text-3xl font-bold text-white">MERN + Tailwind 🚀</h1>
        <p className="text-lg text-green-400 mt-4">{message}</p>
      </div>
    </div>
  );
}

export default App;
