import Navbar from "./components/NavBar";
import BackgroundEffect from "./components/BackgroundEffect";
// import Hero from "./components/Hero";
// import About from "./components/About";
// import Projects from "./components/Projects";

import "./NavBar.css";


function App() {
  return (
    <>
      <Navbar />
      <BackgroundEffect />
      <div id="top"></div>

      {/* <Hero />
      <About />
      <Projects /> */}
    </>
  );
}

export default App;
// import Navbar from "./components/NavBar.jsx";

// export default function App() {
//   return (
//     <>
//       <Navbar />
//       <main style={{ padding: "2rem" }}>
//         <h1>It works ✅</h1>
//       </main>
//     </>
//   );
// }
