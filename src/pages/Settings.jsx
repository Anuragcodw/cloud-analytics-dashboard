import { useState } from "react";

export default function Settings() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div
      className={`min-h-screen p-10 font-roboto ${
        darkMode ? "bg-black text-white" : "bg-gray-100 text-black"
      }`}
    >
      <h1 className="text-4xl font-bold mb-6">Settings</h1>

      <div className="bg-white p-6 rounded-xl shadow-md w-[400px] text-black">
        
        <div className="flex items-center justify-between mb-4">
          <span className="font-medium">Dark Mode</span>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="bg-red-500 text-white px-4 py-1 rounded"
          >
            {darkMode ? "ON" : "OFF"}
          </button>
        </div>

        <div className="flex items-center justify-between mb-4">
          <span className="font-medium">Notifications</span>
          <button className="bg-gray-300 px-4 py-1 rounded">
            Enabled
          </button>
        </div>

        <div className="flex items-center justify-between">
          <span className="font-medium">Account Status</span>
          <span className="text-green-500 font-semibold">Active</span>
        </div>

      </div>
    </div>
  );
}