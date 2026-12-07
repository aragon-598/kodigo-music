import SongCard from './SongCard'

function SongList({ songs, onAddToPlaylist }) {
  if (!songs.length) {
    return <p className="msg">No hay canciones disponibles.</p>
  }

  return (
    <section className="song-grid">
      {songs.map((song) => (
        <SongCard key={song.id} song={song} onAddToPlaylist={onAddToPlaylist} />
      ))}
    </section>
  )
}

export default SongList
