import { Link } from 'react-router-dom'

function PokemonCard({ pokemon, onDelete }) {
  return (
    <div className="pokemon-card">
      <h3>{pokemon.name}</h3>
      <div className="pokemon-card-buttons">
        <Link to={`/pokemon/${pokemon.name}`}>Visa detaljer</Link>
        <button className="danger" onClick={() => onDelete(pokemon.name)}>Ta bort</button>
      </div>
    </div>
  )
}

export default PokemonCard