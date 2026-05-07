import PokemonCard from './PokemonCard'

function PokemonList({ pokemon, setPokemon, customPokemon, setCustomPokemon }) {
  const handleDelete = (name) => {
    const isCustom = customPokemon.some((p) => p.name === name)
    if (isCustom) {
      setCustomPokemon(customPokemon.filter((p) => p.name !== name))
    } else {
      setPokemon(pokemon.filter((p) => p.name !== name))
    }
  }

  return (
    <div className="pokemon-grid">
      {pokemon.map((p) => (
        <PokemonCard key={p.name} pokemon={p} onDelete={handleDelete} />
      ))}
    </div>
  )
}

export default PokemonList