import { useState } from 'react'

function PokemonForm({ onSubmit, initialData }) {
  const [name, setName] = useState(initialData?.name || '')
  const [height, setHeight] = useState(initialData?.height || '')
  const [weight, setWeight] = useState(initialData?.weight || '')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!name.trim()) {
      setError('Namn är obligatoriskt')
      return
    }
    if (!height || isNaN(height)) {
      setError('Höjd måste vara ett nummer')
      return
    }
    if (!weight || isNaN(weight)) {
      setError('Vikt måste vara ett nummer')
      return
    }

    setError('')
    onSubmit({ name, height: Number(height), weight: Number(weight) })
  }

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit}>
        {error && <p className="form-error">{error}</p>}

        <div className="form-group">
          <label>Namn:</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Höjd:</label>
          <input
            type="number"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Vikt:</label>
          <input
            type="number"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
          />
        </div>

        <button type="submit">
          {initialData ? 'Uppdatera' : 'Skapa Pokémon'}
        </button>
      </form>
    </div>
  )
}

export default PokemonForm