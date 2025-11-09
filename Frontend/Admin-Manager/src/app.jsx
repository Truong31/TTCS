import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import PageTest from "./Pages/PageTest";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<PageTest />} />
      </Routes>
    </Router>
  );
}

export default App;
