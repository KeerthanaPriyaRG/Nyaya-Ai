import { BrowserRouter, Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import SilentFailures from "./pages/SilentFailures";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50 text-slate-900 antialiased selection:bg-blue-100 selection:text-blue-900 flex flex-col">

        {/* Fixed Left Sidebar */}
        <Sidebar />

        {/* Main Application Container */}
        <div className="pl-64 flex-1 flex flex-col min-w-0 transition-all duration-300">

          {/* Top Navbar */}
          <Navbar />

          {/* Dashboard Route */}
          <main className="flex-1 w-full min-w-0">
            <Routes>
              <Route
                path="/"
                element={<Dashboard />}
              />
              <Route
                path="/silent-failures"
                element={<SilentFailures />}
              />
            </Routes>
          </main>

        </div>

      </div>
    </BrowserRouter>
  );
}

export default App;