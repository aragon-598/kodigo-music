function SongCard({ song, onAddToPlaylist }) {
  return (
    <article className="song-card">
      <h3>{song.title}</h3>
      <p>
        <strong>Artista:</strong> {song.artist}
      </p>
      <p>
        <strong>Genero:</strong> {song.genre}
      </p>
      <p>
        <strong>Duracion:</strong> {song.duration}
      </p>
      {onAddToPlaylist && (
        <button type="button" className="btn" onClick={() => onAddToPlaylist(song)}>
          Agregar a playlist
        </button>
      )}
    </article>
  )
}

export default SongCard
