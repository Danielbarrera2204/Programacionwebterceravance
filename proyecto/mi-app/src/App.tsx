import { Routes, Route, Link } from "react-router-dom";
import Dashboard from "./pages/Dashboard.tsx";
import Timer from "./pages/Timer.tsx";

function App() {
  return (
    <div>
      <nav>
        <Link to="/">Dashboard</Link> | <Link to="/timer">Timer</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/timer" element={<Timer />} />
      </Routes>
    </div>
  );
}

export default App;
