import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import FlashcardPage from "./pages/FlashcardPage";
import ManagePage from "./pages/ManagePage";

export default function App() {
  const userId = "user_1"; // demo user, keyin login bilan almashtirish mumkin

  return (
    <Router>
      <Routes>
        <Route path="/" element={<FlashcardPage userId={userId} />} />
        <Route path="/manage" element={<ManagePage userId={userId} />} />
      </Routes>
    </Router>
  );
}
