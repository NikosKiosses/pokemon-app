import { useState, useEffect } from 'react'
import { getAll } from '../api/pokemonApi'
import PokemonList from '../components/PokemonList'

function PokemonPage({ customPokemon, setCustomPokemon }) {
  const [pokemon, setPokemon] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchPokemon = async () => {
      try {
        const data = await getAll(20)
        setPokemon(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchPokemon()
  }, [])

  if (loading) return <p>Laddar Pokémon...</p>
  if (error) return <p>Fel: {error}</p>

  return (
    <div className="page">
      <h1>Pokédex</h1>
      <PokemonList
        pokemon={[...pokemon, ...customPokemon]}
        setPokemon={setPokemon}
        setCustomPokemon={setCustomPokemon}
        customPokemon={customPokemon}
      />
    </div>
  )
}

export default PokemonPage