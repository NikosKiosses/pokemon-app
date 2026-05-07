import { Link } from 'react-router-dom'

function Home() {
  return (
    <div className="home">
      <h1>Välkommen till Pokédex! 🎮</h1>
      <p>Din egen Pokémon-databas byggd med React och PokeAPI.</p>
      <div className="home-buttons">
        <Link to="/pokemon">
          <button>Utforska Pokédex</button>
        </Link>
        <Link to="/create">
          <button>Skapa ny Pokémon</button>
        </Link>
      </div>
    </div>
  )
}

export default Home