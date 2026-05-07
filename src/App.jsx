import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useState } from 'react'
import Nav from './components/Nav'
import Home from './pages/Home'
import PokemonPage from './pages/PokemonPage'
import PokemonDetailsPage from './pages/PokemonDetailsPage'
import CreatePokemonPage from './pages/CreatePokemonPage'

function App() {
  const [customPokemon, setCustomPokemon] = useState([])

  return (
    <BrowserRouter>
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/pokemon" element={<PokemonPage customPokemon={customPokemon} setCustomPokemon={setCustomPokemon} />} />
        <Route path="/pokemon/:id" element={<PokemonDetailsPage customPokemon={customPokemon} />} />
        <Route path="/create" element={<CreatePokemonPage setCustomPokemon={setCustomPokemon} />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App