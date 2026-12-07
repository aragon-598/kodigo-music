import SongForm from '../components/SongForm'
import SongList from '../components/SongList'

function Library({ songs, onAddSong, onAddToPlaylist }) {
  return (
    <section className="panel">
      <SongForm onAddSong={onAddSong} />
      <h2>Biblioteca</h2>
      <SongList songs={songs} onAddToPlaylist={onAddToPlaylist} />
    </section>
  )
}

export default Library
