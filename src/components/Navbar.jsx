// import "../styles/Navbar.css";

// const Navbar = () => {
//   return (
//     <header className="navbar">
//       {/* Logo */}
//       <div className="navbar-logo">EaseMyTools</div>

//       {/* Center Menu */}
//       <nav className="navbar-menu">
//         <div className="dropdown">
//           <button className="dropbtn">PDF ▾</button>
//           <div className="dropdown-content">
//             <a href="#merge">Merge PDF</a>
//             <a href="#split">Split PDF</a>
//             <a href="#compress">Compress PDF</a>
//           </div>
//         </div>

//         <div className="dropdown">
//           <button className="dropbtn">Image ▾</button>
//           <div className="dropdown-content">
//             <a href="#removebg">Remove BG</a>
//             <a href="#resize">Resize</a>
//             <a href="#convert">Convert</a>
//           </div>
//         </div>

//         <div className="dropdown">
//           <button className="dropbtn">Video ▾</button>
//           <div className="dropdown-content">
//             <a href="#compress">Compress Video</a>
//             <a href="#mute">Mute Video</a>
//             <a href="#convert">Convert Video</a>
//           </div>
//         </div>

//         <div className="dropdown">
//           <button className="dropbtn">File ▾</button>
//           <div className="dropdown-content">
//             <a href="#excel">Split Excel</a>
//             <a href="#word">Word to PDF</a>
//             <a href="#ppt">PPT to PDF</a>
//           </div>
//         </div>
//       </nav>

//       {/* Right side */}
//       <div className="navbar-actions">
//         <input type="text" placeholder="Search..." className="search-input" />
//         <button className="signin-btn">Sign In</button>
//       </div>
//     </header>
//   );
// };

// export default Navbar;



// import "../styles/Navbar.css";
// import { useTheme } from "../contexts/ThemeContext"; // context import

// const Navbar = () => {
//   const { darkMode, toggleTheme } = useTheme(); // hook se dark mode access

//   return (
//     <header className={`navbar ${darkMode ? "dark" : ""}`}>
//       {/* Logo */}
//       <div className="navbar-logo">EaseMyTools</div>

//       {/* Center Menu */}
//       <nav className="navbar-menu">
//         <div className="dropdown">
//           <button className="dropbtn">PDF ▾</button>
//           <div className="dropdown-content">
//             <a href="#merge">Merge PDF</a>
//             <a href="#split">Split PDF</a>
//             <a href="#compress">Compress PDF</a>
//           </div>
//         </div>

//         <div className="dropdown">
//           <button className="dropbtn">Image ▾</button>
//           <div className="dropdown-content">
//             <a href="#removebg">Remove BG</a>
//             <a href="#resize">Resize</a>
//             <a href="#convert">Convert</a>
//           </div>
//         </div>

//         <div className="dropdown">
//           <button className="dropbtn">Video ▾</button>
//           <div className="dropdown-content">
//             <a href="#compress">Compress Video</a>
//             <a href="#mute">Mute Video</a>
//             <a href="#convert">Convert Video</a>
//           </div>
//         </div>

//         <div className="dropdown">
//           <button className="dropbtn">File ▾</button>
//           <div className="dropdown-content">
//             <a href="#excel">Split Excel</a>
//             <a href="#word">Word to PDF</a>
//             <a href="#ppt">PPT to PDF</a>
//           </div>
//         </div>
//       </nav>

//       {/* Right side */}
//       <div className="navbar-actions">
//         <input type="text" placeholder="Search..." className="search-input" />
//         <button className="signin-btn">Sign In</button>

//         {/* Dark mode toggle */}
//         <button className="theme-toggle" onClick={toggleTheme}>
//           {darkMode ? "🌙 Dark" : "☀️ Light"}
//         </button>
//       </div>
//     </header>
//   );
// };

// export default Navbar;




import "../styles/Navbar.css";
import { useTheme } from "../contexts/ThemeContext";

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className={`navbar ${theme}`}>
      {/* Logo */}
      <div className="navbar-logo">EaseMyTools</div>

      {/* Center Menu */}
      <nav className="navbar-menu">
        <div className="dropdown">
          <button className="dropbtn">PDF ▾</button>
          <div className="dropdown-content">
            <a href="#merge">Merge PDF</a>
            <a href="#split">Split PDF</a>
            <a href="#compress">Compress PDF</a>
          </div>
        </div>

        <div className="dropdown">
          <button className="dropbtn">Image ▾</button>
          <div className="dropdown-content">
            <a href="#removebg">Remove BG</a>
            <a href="#resize">Resize</a>
            <a href="#convert">Convert</a>
          </div>
        </div>

        <div className="dropdown">
          <button className="dropbtn">Video ▾</button>
          <div className="dropdown-content">
            <a href="#compress">Compress Video</a>
            <a href="#mute">Mute Video</a>
            <a href="#convert">Convert Video</a>
          </div>
        </div>

        <div className="dropdown">
          <button className="dropbtn">File ▾</button>
          <div className="dropdown-content">
            <a href="#excel">Split Excel</a>
            <a href="#word">Word to PDF</a>
            <a href="#ppt">PPT to PDF</a>
          </div>
        </div>
      </nav>

      {/* Right side */}
      <div className="navbar-actions">
        <input type="text" placeholder="Search..." className="search-input" />
        <button className="signin-btn">Sign In</button>
        <button onClick={toggleTheme} className="theme-toggle">
          {theme === "light" ? "🌙 Dark" : "☀️ Light"}
        </button>
      </div>
    </header>
  );
};

export default Navbar;


