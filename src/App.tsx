import { Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Catalog from "./pages/Catalog";
import MovieDetail from "./pages/MovieDetail";
import Favorites from "./pages/Favorites";
import Notes from "./pages/Notes";

import "./App.css";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navbar />}>
        <Route index element={<Home />} />
        <Route path="katalog" element={<Catalog />} />
        <Route path="film/:id" element={<MovieDetail />} />
        <Route path="favorit" element={<Favorites />} />
        <Route path="catatan" element={<Notes />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}

export default App;