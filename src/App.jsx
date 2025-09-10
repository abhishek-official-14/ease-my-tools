import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import Header from "./components/Header";
import Navbar from "./components/Navbar";
import ToolsPage from "./components/ToolsPage";
import { ThemeProvider, useTheme } from "./contexts/ThemeContext";
import { useEffect } from "react";

function App() {
  const { theme } = useTheme();

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);
  return (
    <>
      
        <Router>
          <Navbar></Navbar>
          <Header></Header>
          <Routes>
            <Route path="/" element={<ToolsPage />} />
            {/* <Route path="/pdf" element={<PDFPage />} />
          <Route path="/image" element={<ImagePage />} />
          <Route path="/video" element={<VideoPage />} />
          <Route path="/ai" element={<AIPage />} />
          <Route path="/file" element={<FilePage />} /> */}
          </Routes>
        </Router>
    
    </>
  );
}

export default App;
