import { BrowserRouter, Routes, Route } from "react-router-dom";
import FumeLanding from "./pages/FumeLanding";
import NotFound from "./pages/NotFound";

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<FumeLanding initialSection="home" />} />
      <Route path="/about" element={<FumeLanding initialSection="fume" />} />
      <Route path="/menu" element={<FumeLanding initialSection="menu" initialTab="drinks" />} />
      <Route
        path="/drinks-menu"
        element={<FumeLanding initialSection="menu" initialTab="drinks" />}
      />
      <Route path="/food-menu" element={<FumeLanding initialSection="menu" initialTab="food" />} />
      <Route path="/guest-list" element={<FumeLanding initialSection="guest-list" />} />
      <Route path="/door-policy" element={<FumeLanding initialSection="door-policy" />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  </BrowserRouter>
);

export default App;
