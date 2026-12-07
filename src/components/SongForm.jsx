import { useState } from 'react'

const initialForm = {
  title: '',
  artist: '',
  genre: '',
  duration: '',
}

function SongForm({ onAddSong }) {
  const [form, setForm] = useState(initialForm)
  const [error, setError] = useState('')

  function handleChange(event) {
    const { name, value } = event.target
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()

    if (
      !form.title.trim() ||
      !form.artist.trim() ||
      !form.genre.trim() ||
      !form.duration.trim()
    ) {
      setError('Completa todos los campos.')
      return
    }

    onAddSong({
      title: form.title.trim(),
      artist: form.artist.trim(),
      genre: form.genre.trim(),
      duration: form.duration.trim(),
    })

    setForm(initialForm)
    setError('')
  }

  return (
    <form className="song-form" onSubmit={handleSubmit}>
      <h2>Agregar cancion</h2>
      <input
        name="title"
        placeholder="Titulo"
        value={form.title}
        onChange={handleChange}
      />
      <input
        name="artist"
        placeholder="Artista"
        value={form.artist}
        onChange={handleChange}
      />
      <input
        name="genre"
        placeholder="Genero"
        value={form.genre}
        onChange={handleChange}
      />
      <input
        name="duration"
        placeholder="Duracion (ej: 3:10)"
        value={form.duration}
        onChange={handleChange}
      />
      <button type="submit" className="btn">
        Guardar
      </button>
      {error && <p className="msg error">{error}</p>}
    </form>
  )
}

export default SongForm
