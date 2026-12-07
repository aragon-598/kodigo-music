function Playlist({ playlist, onRemoveSong }) {
  return (
    <section className="panel">
      <h2>Mi Playlist</h2>
      {!playlist.length ? (
        <p className="msg">Todavia no agregas canciones a tu playlist.</p>
      ) : (
        <div className="song-grid">
          {playlist.map((song) => (
            <article key={song.id} className="song-card">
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
              <button
                className="btn danger"
                type="button"
                onClick={() => onRemoveSong(song.id)}
              >
                Quitar
              </button>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

export default Playlist
