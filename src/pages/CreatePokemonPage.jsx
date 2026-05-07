import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { create } from '../api/pokemonApi'
import PokemonForm from '../components/PokemonForm'

function CreatePokemonPage({ setCustomPokemon }) {
  const [success, setSuccess] = useState(false)
  const navigate = useNavigate()

  const handleCreate = (formData) => {
    const newPokemon = create(formData)
    setCustomPokemon((prev) => [...prev, newPokemon])
    setSuccess(true)

    setTimeout(() => {
      navigate('/pokemon')
    }, 1500)
  }

  return (
    <div className="page">
      <h1 style={{ textAlign: 'center' }}>Skapa ny Pokémon</h1>
      {success && <p className="form-success">Pokémon skapad! Omdirigerar...</p>}
      <PokemonForm onSubmit={handleCreate} />
    </div>
  )
}

export default CreatePokemonPage