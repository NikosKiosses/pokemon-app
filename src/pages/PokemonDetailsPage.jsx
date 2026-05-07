import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getById, update } from '../api/pokemonApi'
import PokemonDetails from '../components/PokemonDetails'
import PokemonForm from '../components/PokemonForm'

function PokemonDetailsPage({ customPokemon }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const [apiPokemon, setApiPokemon] = useState(null)
  const [error, setError] = useState(null)
  const [isEditing, setIsEditing] = useState(false)

  const customMatch = customPokemon?.find((p) => p.name === id || p.id === Number(id))
  const pokemon = customMatch || apiPokemon

  const loading = !customMatch && !apiPokemon && !error

  useEffect(() => {
    if (customMatch) return

    const fetchPokemon = async () => {
      try {
        const data = await getById(id)
        setApiPokemon(data)
      } catch (err) {
        setError(err.message)
      }
    }

    fetchPokemon()
  }, [id, customMatch])

  const handleUpdate = (formData) => {
    const updated = update(pokemon.id, formData)
    setApiPokemon({ ...pokemon, ...updated })
    setIsEditing(false)
  }

  if (loading) return <p>Laddar...</p>
  if (error) return <p>Fel: {error}</p>

  return (
    <div className="page">
      <a className="back-link" onClick={() => navigate(-1)}>← Tillbaka</a>

      {isEditing ? (
        <div>
          <h1>Redigera {pokemon.name}</h1>
          <PokemonForm onSubmit={handleUpdate} initialData={pokemon} />
          <div style={{ textAlign: 'center', marginTop: '1rem' }}>
            <button className="secondary" onClick={() => setIsEditing(false)}>Avbryt</button>
          </div>
        </div>
      ) : (
        <div>
          <PokemonDetails pokemon={pokemon} />
          <div style={{ textAlign: 'center', marginTop: '1rem' }}>
            <button onClick={() => setIsEditing(true)}>Redigera</button>
          </div>
        </div>
      )}
    </div>
  )
}

export default PokemonDetailsPage