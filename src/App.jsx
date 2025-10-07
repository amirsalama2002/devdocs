import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import LaravelDocs from "./pages/LaravelDocs";
import ReactDocs from "./pages/ReactDocs";
import HtmlDocs from "./pages/HtmlDocs";
function App() {
  return (
    <Router className="route">
      <Navbar />
      <div className="pt-16"> {/* مسافة علشان Navbar ثابت */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/laravel" element={<LaravelDocs />} />
          <Route path="/react" element={<ReactDocs />} />
          <Route path="/html" element={<HtmlDocs/>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
