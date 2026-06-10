import { useState } from "react";
import Navbar from "./components/Navbar/Navbar.jsx";
import Hero from "./components/Hero/Hero.jsx";
import PopularAnime from "./components/Popular/PopularAnime.jsx"
import AnimeCard from "./components/AnimeAll/AnimeAllImage.jsx";
import Footer from "./components/Footer/Footer.jsx";
const App = () => {
  const [searchTerm, setSearchTerm] = useState("");
  
  return (
    <div>
      <Navbar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <Hero />
      <PopularAnime />
      <AnimeCard searchTerm={searchTerm} />
      <Footer />

      <div className="h-[300px]"></div>
    </div>
  );
};

export default App