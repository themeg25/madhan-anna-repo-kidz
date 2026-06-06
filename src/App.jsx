import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";

import AnimalGame from "./games/AnimalGame";
import BikeGame from "./games/BikeGame";
import MathGame from "./games/MathGame";
import MemoryGame from "./games/MemoryGame";
import ColorGame from "./games/ColorGame";
import BrainIQGame from "./games/BrainIQGame";
import NumberSequenceGame from "./games/NumberSequenceGame";
import WordBuilderGame from "./games/WordBuilderGame";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Default */}
        <Route
          path="/"
          element={<Navigate to="/login" />}
        />

        {/* Auth */}
        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        {/* Main Pages */}
        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/profile"
          element={<Profile />}
        />

        {/* Games */}
        <Route
          path="/animalgame"
          element={<AnimalGame />}
        />

        <Route
          path="/bikegame"
          element={<BikeGame />}
        />

        <Route
          path="/mathgame"
          element={<MathGame />}
        />

        <Route
          path="/memorygame"
          element={<MemoryGame />}
        />

        <Route
          path="/colorgame"
          element={<ColorGame />}
        />

        <Route
          path="/brainiqgame"
          element={<BrainIQGame />}
        />

        <Route
          path="/numbersequencegame"
          element={<NumberSequenceGame />}
        />

        <Route
          path="/wordbuildergame"
          element={<WordBuilderGame />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;