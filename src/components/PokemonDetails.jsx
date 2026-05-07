function PokemonDetails({ pokemon }) {
  return (
    <div className="pokemon-details">
      <h1>{pokemon.name}</h1>

      {pokemon.sprites?.front_default && (
        <img src={pokemon.sprites.front_default} alt={pokemon.name} />
      )}

      <p>Höjd: {pokemon.height}</p>
      <p>Vikt: {pokemon.weight}</p>

      {pokemon.base_experience && (
        <p>Bas-erfarenhet: {pokemon.base_experience}</p>
      )}

      {pokemon.types && (
        <>
          <h3>Typer:</h3>
          <ul>
            {pokemon.types.map((t) => (
              <li key={t.type.name}>{t.type.name}</li>
            ))}
          </ul>
        </>
      )}

      {pokemon.abilities && (
        <>
          <h3>Förmågor:</h3>
          <ul>
            {pokemon.abilities.map((a) => (
              <li key={a.ability.name}>{a.ability.name}</li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}

export default PokemonDetails