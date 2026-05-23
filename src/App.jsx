import {BrowserRouter,Routes,Route} from "react-router-dom";
import Home from "./pages/Home";
import Animes from "./pages/Animes";
import SearchResults from "./pages/SearchResults";
import Manga from "./pages/Manga";

function App() {
  

  return (
    <>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/animes" element={<Animes/>}/>
        <Route path="/manga" element={<Manga/>}/>
        <Route path="/searchresults" element={<SearchResults/>}/>

      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
